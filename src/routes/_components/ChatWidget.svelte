<script>
  import { tick } from "svelte";

  const API_URL = import.meta.env.VITE_CHAT_API_URL;
  const UNAVAILABLE =
    "Chat isn't available right now. Please connect with Lia on LinkedIn (linkedin.com/in/liamaggiorotto) or email liamaggiorotto@gmail.com.";

  const suggestions = [
    "What is Lia best at?",
    "How has she used AI?",
    "Show me her projects",
    "How can I reach her?",
  ];

  let open = $state(false);
  let input = $state("");
  let loading = $state(false);
  let messages = $state([]);
  let listEl = $state();
  let inputEl = $state();

  async function scrollDown() {
    await tick();
    listEl?.scrollTo({ top: listEl.scrollHeight, behavior: "smooth" });
  }

  async function toggle(next) {
    open = next;
    if (next) {
      await tick();
      inputEl?.focus();
    }
  }

  async function send(text) {
    const q = text.trim();
    if (!q || loading) return;
    input = "";
    messages.push({ role: "user", content: q });
    messages.push({ role: "assistant", content: "" });
    const replyIndex = messages.length - 1;
    loading = true;
    scrollDown();

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messages.slice(0, replyIndex) }),
      });

      if (!res.ok || !res.body) {
        console.error("Chat request failed with status", res.status);
        messages[replyIndex].content =
          res.status === 429
            ? "Lots of questions at once. Give it a minute and try again."
            : UNAVAILABLE;
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        messages[replyIndex].content += decoder.decode(value, { stream: true });
        scrollDown();
      }
    } catch {
      messages[replyIndex].content = UNAVAILABLE;
    } finally {
      loading = false;
    }
  }

  function onWindowKeydown(e) {
    if (e.key === "Escape" && open) toggle(false);
  }
</script>

<svelte:window onkeydown={onWindowKeydown} />

{#if API_URL}
  <div class="chat">
    {#if open}
      <div class="panel" role="dialog" aria-label="Ask about Lia">
        <header>
          <div class="avatar" aria-hidden="true">LM</div>
          <div class="title">
            <strong>Ask about Lia</strong>
            <span>I know her CV and projects</span>
          </div>
          <button class="close" onclick={() => toggle(false)} aria-label="Close chat">×</button>
        </header>

        <div class="messages" bind:this={listEl} aria-live="polite">
          <div class="bubble bot">
            Hi! I'm Lia's guide. Ask me about her experience, skills, or projects.
          </div>

          {#each messages as m}
            {#if m.content || m.role === "user"}
              <div class="bubble {m.role === 'user' ? 'me' : 'bot'}">{m.content}</div>
            {:else}
              <div class="bubble bot typing" aria-label="Typing"><i></i><i></i><i></i></div>
            {/if}
          {/each}

          {#if messages.length === 0}
            <div class="chips">
              {#each suggestions as s}
                <button onclick={() => send(s)}>{s}</button>
              {/each}
            </div>
          {/if}
        </div>

        <form
          onsubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <input
            bind:this={inputEl}
            bind:value={input}
            maxlength="500"
            placeholder="Ask about her work..."
            aria-label="Your question"
          />
          <button type="submit" disabled={loading || !input.trim()}>Ask</button>
        </form>

        <p class="note">
          AI answers can be wrong. For anything important,
          <a href="mailto:liamaggiorotto@gmail.com">email Lia</a> or find her on
          <a href="https://www.linkedin.com/in/liamaggiorotto" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
        </p>
      </div>
    {:else}
      <button class="launcher" onclick={() => toggle(true)} aria-label="Open chat about Lia">
        Ask about Lia
      </button>
    {/if}
  </div>
{/if}

<style>
  .chat {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 110;
    color: var(--color-espresso-martini);
    font-family: var(--font-fira);
  }

  .launcher {
    background: var(--color-espresso-martini);
    color: var(--color-whipped-cream);
    border: 0;
    border-radius: 999px;
    padding: 0.75rem 1.25rem;
    font-family: var(--font-fira);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    box-shadow: 0 6px 20px rgb(22 21 19 / 0.25);
    transition: background-color 0.3s ease-in-out;
  }
  .launcher:hover {
    background: var(--color-mocha-latte);
  }

  .panel {
    width: min(380px, calc(100vw - 2rem));
    height: min(560px, calc(100vh - 2rem));
    display: flex;
    flex-direction: column;
    background: var(--color-whipped-cream);
    border: 1.5px solid var(--color-espresso-martini);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgb(22 21 19 / 0.3);
    overflow: hidden;
  }

  header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1rem;
    border-bottom: 1px solid var(--color-coconut-flour);
  }
  .avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--color-creme-brulee);
    color: var(--color-whipped-cream);
    display: grid;
    place-items: center;
    font-family: var(--font-fraunces);
    font-size: 14px;
    letter-spacing: 0.04em;
  }
  .title {
    display: flex;
    flex-direction: column;
    flex: 1;
    line-height: 1.3;
  }
  .title strong {
    font-family: var(--font-fraunces);
    font-size: 17px;
    font-weight: 600;
  }
  .title span {
    font-size: 11px;
    opacity: 0.7;
  }
  .close {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--color-coconut-flour);
    background: transparent;
    color: var(--color-espresso-martini);
    font-size: 1.2rem;
    cursor: pointer;
  }
  .close:hover {
    background: var(--color-coconut-flour);
  }

  .messages {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }
  .bubble {
    max-width: 88%;
    padding: 0.65rem 0.9rem;
    border-radius: 14px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-size: 13px;
  }
  .bot {
    background: var(--color-coconut-flour);
    align-self: flex-start;
  }
  .me {
    background: var(--color-espresso-martini);
    color: var(--color-whipped-cream);
    align-self: flex-end;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.25rem;
  }
  .chips button {
    background: var(--color-whipped-cream);
    color: var(--color-espresso-martini);
    border: 1px solid var(--color-espresso-martini);
    border-radius: 999px;
    padding: 0.4rem 0.8rem;
    font-family: var(--font-fira);
    font-size: 12px;
    cursor: pointer;
  }
  .chips button:hover {
    background: var(--color-coconut-flour);
  }

  form {
    display: flex;
    gap: 0.5rem;
    padding: 0.75rem 1rem 0.4rem;
    border-top: 1px solid var(--color-coconut-flour);
  }
  form input {
    flex: 1;
    min-width: 0;
    border: 1.5px solid var(--color-espresso-martini);
    border-radius: 999px;
    padding: 0.6rem 0.9rem;
    background: var(--color-whipped-cream);
    color: var(--color-espresso-martini);
    font-family: var(--font-fira);
    font-size: 13px;
  }
  form input:focus-visible {
    outline: 2px solid var(--color-creme-brulee);
    outline-offset: 2px;
  }
  form button {
    background: var(--color-espresso-martini);
    color: var(--color-whipped-cream);
    border: 0;
    border-radius: 999px;
    padding: 0 1.2rem;
    font-family: var(--font-fira);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.3s ease-in-out;
  }
  form button:hover:not(:disabled) {
    background: var(--color-mocha-latte);
  }
  form button:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .note {
    padding: 0.2rem 1rem 0.8rem;
    font-size: 10.5px;
    line-height: 1.4;
    opacity: 0.75;
  }
  .note a {
    text-decoration: underline;
  }

  .typing {
    display: flex;
    gap: 4px;
  }
  .typing i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-espresso-martini);
    opacity: 0.4;
    animation: blink 1s infinite;
  }
  .typing i:nth-child(2) {
    animation-delay: 0.15s;
  }
  .typing i:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes blink {
    50% {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .typing i {
      animation: none;
    }
  }
</style>
