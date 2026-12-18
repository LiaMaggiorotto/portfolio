import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "./prompt.js";

const MODEL = "claude-haiku-5-5";
const MAX_MESSAGES = 16;
const MAX_CHARS = 500;
const MAX_BODY_BYTES = 40_000;
const UNAVAILABLE =
  "Chat isn't available right now. Please connect with Lia on LinkedIn (linkedin.com/in/liamaggiorotto) or email liamaggiorotto@gmail.com.";

function corsFor(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!allowed.includes(origin)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

const reply = (status, text, headers = {}) =>
  new Response(JSON.stringify({ error: text }), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });

// One data point per chat. Counts, timing, tokens and country only, never message text.
function track(env, request, outcome, startedAt, extra = {}) {
  env.CHAT_ANALYTICS?.writeDataPoint({
    indexes: ["chat"],
    blobs: [outcome, request.headers.get("CF-IPCountry") ?? "unknown", extra.stopReason ?? ""],
    doubles: [Date.now() - startedAt, extra.messageCount ?? 0, extra.inputTokens ?? 0, extra.outputTokens ?? 0],
  });
}

export default {
  async fetch(request, env) {
    const cors = corsFor(request.headers.get("Origin") ?? "", env);
    if (!cors) return new Response("Forbidden", { status: 403 });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply(405, "Method not allowed", cors);
    if (!env.ANTHROPIC_API_KEY) return reply(500, "Not configured", cors);

    // Per-IP rate limit (Cloudflare rate limiting binding, see wrangler.toml).
    if (env.CHAT_LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
      const { success } = await env.CHAT_LIMITER.limit({ key: ip });
      if (!success) return reply(429, "Too many requests", cors);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return reply(413, "Too large", cors);

    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return reply(400, "Bad request", cors);
    }

    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter(
        (m) =>
          m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
      )
      .slice(-MAX_MESSAGES)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

    // Trimming to the last N messages can leave an assistant message first,
    // which the API rejects. Drop leading assistant turns so history starts with the user.
    while (messages.length && messages[0].role !== "user") messages.shift();

    if (messages.length === 0 || messages[0].role !== "user") {
      return reply(400, "Bad request", cors);
    }

    const startedAt = Date.now();
    // An aborted stream also rejects finalMessage(), so only the first outcome is recorded.
    let tracked = false;
    const trackOnce = (outcome, at, extra) => {
      if (tracked) return;
      tracked = true;
      track(env, request, outcome, at, extra);
    };
    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: 1500,
      // Haiku 5.5 thinks by default and thinking counts toward max_tokens.
      // Answers come from a fixed knowledge base, so thinking is off.
      thinking: { type: "disabled" },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral", ttl: "1h" } }],
      messages,
    });

    const enc = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        stream.on("text", (t) => controller.enqueue(enc.encode(t)));
        stream.on("error", (e) => console.error("stream error:", e?.status, e?.message));
        try {
          const final = await stream.finalMessage();
          console.log("chat done:", final.stop_reason, JSON.stringify(final.usage));
          trackOnce("ok", startedAt, {
            stopReason: final.stop_reason,
            messageCount: messages.length,
            inputTokens: final.usage?.input_tokens,
            outputTokens: final.usage?.output_tokens,
          });
        } catch (err) {
          console.error("Anthropic request failed:", err?.status, err?.message);
          trackOnce("error", startedAt, { messageCount: messages.length });
          controller.enqueue(enc.encode("\n\n" + UNAVAILABLE));
        }
        controller.close();
      },
      cancel() {
        console.warn("client closed the stream early");
        trackOnce("aborted", startedAt, { messageCount: messages.length });
        stream.abort();
      },
    });

    return new Response(readable, {
      headers: {
        ...cors,
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  },
};
