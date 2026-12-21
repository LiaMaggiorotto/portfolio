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
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

const reply = (status, text, headers = {}) =>
  new Response(JSON.stringify({ error: text }), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });

// Matches the model's leading metadata line, e.g. "[[meta: tech-stack | yes]]".
const META_LINE = /^\s*\[\[meta:\s*([a-z0-9-]{1,32})\s*\|\s*(yes|no)\s*\]\]\s*/i;

const META_REMINDER =
  "(Internal reminder: begin your reply with the [[meta: category | answered]] line for this latest question. Choose the category fresh and do not copy a value from earlier turns.)";

// One data point per chat. Counts, timing, tokens and country only, never message text.
function track(env, request, outcome, startedAt, extra = {}) {
  env.CHAT_ANALYTICS?.writeDataPoint({
    indexes: ["chat"],
    blobs: [
      outcome,
      request.headers.get("CF-IPCountry") ?? "unknown",
      extra.stopReason ?? "",
      extra.category ?? "missing-meta",
      extra.answered ?? "missing-meta",
    ],
    doubles: [Date.now() - startedAt, extra.messageCount ?? 0, extra.inputTokens ?? 0, extra.outputTokens ?? 0],
  });
}

// ---- Private stats endpoint for the /insights page ----
// Queries Analytics Engine server-side so the read token never reaches the browser.
// Protected by a shared key (DASHBOARD_KEY). Needs three secrets, see README notes:
// DASHBOARD_KEY, CF_ACCOUNT_ID, CF_ANALYTICS_TOKEN.
const textEncoder = new TextEncoder();

function safeEqual(a, b) {
  const ea = textEncoder.encode(a);
  const eb = textEncoder.encode(b);
  if (ea.byteLength !== eb.byteLength) return false;
  return crypto.subtle.timingSafeEqual(ea, eb);
}

async function queryAE(env, sql) {
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/analytics_engine/sql`,
    { method: "POST", headers: { Authorization: `Bearer ${env.CF_ANALYTICS_TOKEN}` }, body: sql },
  );
  if (!res.ok) throw new Error(`Analytics Engine query failed: ${res.status}`);
  const json = await res.json();
  return json.data ?? [];
}

async function handleStats(request, env, cors) {
  if (request.method !== "GET") return reply(405, "Method not allowed", cors);
  if (!env.DASHBOARD_KEY || !env.CF_ACCOUNT_ID || !env.CF_ANALYTICS_TOKEN) {
    return reply(500, "Not configured", cors);
  }

  // Same per-IP limiter as chat, so the key cannot be guessed quickly.
  if (env.CHAT_LIMITER) {
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const { success } = await env.CHAT_LIMITER.limit({ key: ip });
    if (!success) return reply(429, "Too many requests", cors);
  }

  const supplied = (request.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!safeEqual(supplied, env.DASHBOARD_KEY)) return reply(401, "Unauthorized", cors);

  const requested = Number.parseInt(new URL(request.url).searchParams.get("days") ?? "30", 10);
  const days = Math.min(Math.max(Number.isFinite(requested) ? requested : 30, 1), 90);
  const since = `timestamp > NOW() - INTERVAL '${days}' DAY`;

  const queries = {
    byCategory: `SELECT blob4 AS category, blob5 AS answered, count() AS chats FROM chat_events WHERE ${since} GROUP BY category, answered ORDER BY chats DESC`,
    outcomes: `SELECT blob1 AS outcome, count() AS chats, avg(double1) AS avg_ms FROM chat_events WHERE ${since} GROUP BY outcome ORDER BY chats DESC`,
    daily: `SELECT toStartOfInterval(timestamp, INTERVAL '1' DAY) AS day, count() AS chats FROM chat_events WHERE ${since} GROUP BY day ORDER BY day`,
  };

  // One failed query should not blank the whole dashboard.
  const entries = await Promise.all(
    Object.entries(queries).map(async ([name, sql]) => {
      try {
        return [name, { rows: await queryAE(env, sql) }];
      } catch (err) {
        console.error("stats query failed:", name, err?.message);
        return [name, { error: true }];
      }
    }),
  );

  return new Response(
    JSON.stringify({ days, generatedAt: new Date().toISOString(), ...Object.fromEntries(entries) }),
    { headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } },
  );
}

export default {
  async fetch(request, env) {
    const cors = corsFor(request.headers.get("Origin") ?? "", env);
    if (!cors) return new Response("Forbidden", { status: 403 });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (new URL(request.url).pathname === "/stats") return handleStats(request, env, cors);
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

    // History reaches us without the metadata line (it is stripped before the client sees it),
    // so on later turns the model copies that pattern and skips the line. Show the pattern on
    // earlier assistant turns and remind the model on the latest user turn.
    const apiMessages = messages.map((m, i) => {
      if (m.role === "assistant") return { role: "assistant", content: `[[meta: prior | yes]]\n${m.content}` };
      if (i === messages.length - 1) {
        return { role: "user", content: [{ type: "text", text: m.content }, { type: "text", text: META_REMINDER }] };
      }
      return m;
    });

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
      messages: apiMessages,
    });

    const enc = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        // The model opens each reply with a metadata line, [[meta: category | answered]].
        // Hold the first chunks until it is complete, record it, and forward only the answer.
        let head = "";
        let headDone = false;
        let meta = null;
        let trimLeading = false; // swallow the blank line(s) that follow the metadata line
        const releaseHead = () => {
          if (headDone) return;
          headDone = true;
          const m = head.match(META_LINE);
          // "prior" is the placeholder shown on earlier turns and "unknown" is a placeholder the model
          // should not use, so neither is a real category. Both fall through to the missing-meta default.
          if (m && !["prior", "unknown"].includes(m[1].toLowerCase())) {
            meta = { category: m[1].toLowerCase(), answered: m[2].toLowerCase() };
          }
          const rest = head.replace(META_LINE, "");
          if (rest) controller.enqueue(enc.encode(rest));
          trimLeading = !rest;
        };
        const metaExtra = () => ({ category: meta?.category, answered: meta?.answered });

        stream.on("text", (t) => {
          if (headDone) {
            if (trimLeading) {
              t = t.replace(/^\s+/, "");
              if (!t) return;
              trimLeading = false;
            }
            return controller.enqueue(enc.encode(t));
          }
          head += t;
          // If the line never shows up, release after 80 chars so the answer is not held back.
          if (head.includes("]]") || head.length > 80) releaseHead();
        });
        stream.on("error", (e) => console.error("stream error:", e?.status, e?.message));
        try {
          const final = await stream.finalMessage();
          releaseHead(); // very short replies may end before the check above fires
          console.log("chat done:", final.stop_reason, JSON.stringify(final.usage), JSON.stringify(meta));
          trackOnce("ok", startedAt, {
            stopReason: final.stop_reason,
            messageCount: messages.length,
            inputTokens: final.usage?.input_tokens,
            outputTokens: final.usage?.output_tokens,
            ...metaExtra(),
          });
        } catch (err) {
          console.error("Anthropic request failed:", err?.status, err?.message);
          releaseHead();
          trackOnce("error", startedAt, { messageCount: messages.length, ...metaExtra() });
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
