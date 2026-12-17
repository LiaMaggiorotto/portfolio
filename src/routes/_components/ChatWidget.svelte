<script>
  import { tick } from "svelte";

  const API_URL = import.meta.env.VITE_CHAT_API_URL;
  const UNAVAILABLE =
    "Oops! Chat isn't available right now. Please connect with Lia on LinkedIn (linkedin.com/in/liamaggiorotto) or email liamaggiorotto@gmail.com.";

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
      <div class="panel" role="dialog" aria-label="Get to know Lia">
        <header>
          <div class="avatar" aria-hidden="true">
            <svg
              width="30"
              height="30"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="10" y="3" width="28" height="20" rx="9" />
              <path d="M10 9.5H8.5a3.5 3.5 0 0 0 0 7H10" />
              <path d="M38 9.5h1.5a3.5 3.5 0 0 1 0 7H38" />
              <path d="M16.5 15q2.5-3.5 5 0" />
              <path d="M26.5 15q2.5-3.5 5 0" />
              <rect x="12" y="26" width="24" height="15" rx="7.5" />
              <path d="M12 30H8.5v5" />
              <circle cx="8.5" cy="37.5" r="2.5" />
              <path d="M36 30h3.5v5" />
              <circle cx="39.5" cy="37.5" r="2.5" />
              <path d="M21 41v.5a3 3 0 0 0 6 0V41" />
              <path
                transform="translate(24 33.6) scale(1.2) translate(-24 -31.3)"
                d="M24 35.5c-3.5-2.4-5-4-5-5.8a2.6 2.6 0 0 1 5-1.1 2.6 2.6 0 0 1 5 1.1c0 1.8-1.5 3.4-5 5.8z"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </div>
          <div class="title">
            <strong>Get to know Lia</strong>
            <span>Projects, technical decisions, and the thinking behind them</span>
          </div>
          <button class="close" onclick={() => toggle(false)} aria-label="Close chat">×</button>
        </header>

        <div class="messages" bind:this={listEl} aria-live="polite">
          <div class="bubble bot">
            Hi! Consider me your guide to all things Lia. I can help you get a better sense of how she works as an engineer. Ask me anything!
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
        <svg
          class="launcher-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
        Get to know Lia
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
    /* Plays once when the page loads. It lives on the wrapper so it does not
       replay each time the panel closes and the launcher comes back. */
    animation: chat-in 0.6s ease-out 1.2s both;
  }
  @keyframes chat-in {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .launcher {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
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
  .launcher-icon {
    flex-shrink: 0;
    opacity: 0.85;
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
    flex-shrink: 0;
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
    text-wrap: balance;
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

  /* iOS zooms the page when a focused input is under 16px. On touch screens the
     form is set at 16px and scaled to 13px (16 * 0.8125). A transform does not
     change layout size, so the width is divided by the scale to fill the panel. */
  @media (pointer: coarse) {
    form {
      width: calc(100% / 0.8125);
      transform: scale(0.8125);
      transform-origin: left top;
      margin-bottom: -0.7rem; /* gives back the space the scale-down leaves below */
    }
    form input,
    form button {
      font-size: 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .chat,
    .typing i {
      animation: none;
    }
  }
</style>
