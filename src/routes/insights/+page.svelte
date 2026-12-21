<script>
  import { onMount } from "svelte";

  const API_URL = import.meta.env.VITE_CHAT_API_URL;
  const STORAGE_KEY = "insights-key";
  const statsUrl = API_URL ? new URL("/stats", API_URL).href : "";

  let key = $state("");
  let days = $state(30);
  let data = $state(null);
  let loading = $state(false);
  let error = $state("");

  const num = (v) => Number(v) || 0;

  async function load() {
    const supplied = key.trim();
    if (!supplied) {
      error = "Enter your dashboard key.";
      return;
    }
    if (!statsUrl) {
      error = "No chat API URL is configured for this build.";
      return;
    }
    loading = true;
    error = "";
    try {
      const res = await fetch(`${statsUrl}?days=${days}`, {
        headers: { Authorization: `Bearer ${supplied}` },
      });
      if (res.status === 401) {
        data = null;
        error = "That key was not accepted.";
        try {
          sessionStorage.removeItem(STORAGE_KEY);
        } catch {}
        return;
      }
      if (res.status === 429) {
        error = "Too many attempts. Wait a minute and try again.";
        return;
      }
      if (res.status === 403) {
        error = "This site is not allowed to call the stats endpoint (check ALLOWED_ORIGINS on the worker).";
        return;
      }
      if (res.status === 404 || res.status === 405) {
        error = "The deployed worker has no stats route yet. Redeploy it with npx wrangler deploy.";
        return;
      }
      if (res.status === 500) {
        error = "The worker is missing a secret (DASHBOARD_KEY, CF_ACCOUNT_ID or CF_ANALYTICS_TOKEN).";
        return;
      }
      if (!res.ok) {
        error = `Could not load stats (HTTP ${res.status}).`;
        return;
      }
      data = await res.json();
      try {
        sessionStorage.setItem(STORAGE_KEY, supplied);
      } catch {}
    } catch {
      error = "Could not reach the stats endpoint.";
    } finally {
      loading = false;
    }
  }

  function signOut() {
    data = null;
    key = "";
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
  }

  onMount(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        key = saved;
        load();
      }
    } catch {}
  });

  // Group the (category, answered) rows into one row per category.
  const categories = $derived.by(() => {
    const map = new Map();
    for (const r of data?.byCategory?.rows ?? []) {
      // Older rows were recorded as "unknown"; fold them into the current fallback name.
      const name = !r.category || r.category === "unknown" ? "missing-meta" : r.category;
      const entry = map.get(name) ?? { name, answered: 0, notAnswered: 0, unknown: 0, total: 0 };
      const n = num(r.chats);
      if (r.answered === "yes") entry.answered += n;
      else if (r.answered === "no") entry.notAnswered += n;
      else entry.unknown += n;
      entry.total += n;
      map.set(name, entry);
    }
    return [...map.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  });

  const maxCategory = $derived(Math.max(1, ...categories.map((c) => c.total)));
  const totalChats = $derived(categories.reduce((sum, c) => sum + c.total, 0));
  const totalAnswered = $derived(categories.reduce((sum, c) => sum + c.answered, 0));
  const totalNotAnswered = $derived(categories.reduce((sum, c) => sum + c.notAnswered, 0));
  const answeredRate = $derived(
    totalAnswered + totalNotAnswered
      ? Math.round((totalAnswered / (totalAnswered + totalNotAnswered)) * 100)
      : null,
  );
  const gaps = $derived(categories.filter((c) => c.notAnswered > 0));
  const proposed = $derived(categories.filter((c) => c.name.startsWith("new-")));

  const outcomes = $derived(
    (data?.outcomes?.rows ?? []).map((r) => ({
      outcome: r.outcome,
      chats: num(r.chats),
      avgMs: Math.round(num(r.avg_ms)),
    })),
  );
  const errorCount = $derived(outcomes.filter((o) => o.outcome === "error").reduce((s, o) => s + o.chats, 0));

  const daily = $derived(
    (data?.daily?.rows ?? []).map((r) => ({ day: String(r.day).slice(0, 10), chats: num(r.chats) })),
  );
  const maxDaily = $derived(Math.max(1, ...daily.map((d) => d.chats)));
  const busiestDay = $derived(daily.reduce((best, d) => (!best || d.chats > best.chats ? d : best), null));
</script>

<svelte:head>
  <title>Chat insights</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<header
  class="sticky top-0 z-[100] flex items-center px-[2rem] py-[1.25rem] bg-whipped-cream border-b border-coconut-flour"
>
  <a
    href="/"
    class="text-[11px] uppercase tracking-[0.3em] text-espresso-martini hover:text-mocha-latte transition-colors duration-200"
  >
    ← Home
  </a>
</header>

<main id="main-content" class="w-full flex flex-col items-center py-[3rem] px-[1.5rem] md:px-[4rem] bg-whipped-cream">
  <div class="w-full max-w-4xl">
    <h1 class="font-[fraunces] text-[1.6rem] md:text-4xl text-espresso-martini leading-tight">Chat insights</h1>
    <p class="text-[14px] mt-[12px] text-mocha-latte">
      Private view of what visitors ask the chat. Counts only, no message text is stored. Days are in UTC.
    </p>

    <form
      class="controls"
      onsubmit={(e) => {
        e.preventDefault();
        load();
      }}
    >
      <label class="field">
        <span>Dashboard key</span>
        <input type="password" bind:value={key} autocomplete="off" spellcheck="false" />
      </label>
      <label class="field">
        <span>Range</span>
        <select bind:value={days} onchange={() => data && load()}>
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </label>
      <button type="submit" class="btn" disabled={loading}>{data ? "Refresh" : "Load"}</button>
      {#if data}
        <button type="button" class="btn secondary" onclick={signOut}>Sign out</button>
      {/if}
    </form>

    <div aria-live="polite" class="status">
      {#if loading}Loading…{/if}
    </div>
    {#if error}
      <p role="alert" class="error">{error}</p>
    {/if}

    {#if data}
      <section aria-labelledby="summary-h" class="block">
        <h2 id="summary-h">Summary, last {data.days} days</h2>
        <dl class="stats">
          <div>
            <dt>Chats</dt>
            <dd>{totalChats}</dd>
          </div>
          <div>
            <dt>Answered rate</dt>
            <dd>{answeredRate === null ? "n/a" : `${answeredRate}%`}</dd>
          </div>
          <div>
            <dt>Errors</dt>
            <dd>{errorCount}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="cat-h" class="block">
        <h2 id="cat-h">Questions by category</h2>
        {#if data.byCategory?.error}
          <p class="error">This section could not be loaded.</p>
        {:else if categories.length === 0}
          <p>No chats in this range.</p>
        {:else}
          <p class="legend">
            <span class="swatch answered"></span> Answered
            <span class="swatch notAnswered"></span> Not answered
            <span class="swatch unknown"></span> Not classified
          </p>
          <div class="table-wrap">
            <table>
              <caption class="sr-only">Chats per category, split by whether the bot could answer</caption>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col" class="n">Answered</th>
                  <th scope="col" class="n">Not answered</th>
                  <th scope="col" class="n">Not classified</th>
                  <th scope="col" class="n">Total</th>
                  <th scope="col"><span class="sr-only">Chart</span></th>
                </tr>
              </thead>
              <tbody>
                {#each categories as c}
                  <tr>
                    <th scope="row">{c.name}</th>
                    <td class="n">{c.answered}</td>
                    <td class="n">{c.notAnswered}</td>
                    <td class="n">{c.unknown}</td>
                    <td class="n">{c.total}</td>
                    <td class="chart-cell" aria-hidden="true">
                      <div class="bar">
                        <span class="seg answered" style="width:{(c.answered / maxCategory) * 100}%"></span>
                        <span class="seg notAnswered" style="width:{(c.notAnswered / maxCategory) * 100}%"></span>
                        <span class="seg unknown" style="width:{(c.unknown / maxCategory) * 100}%"></span>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      </section>

      <section aria-labelledby="gaps-h" class="block">
        <h2 id="gaps-h">What to act on</h2>
        <h3>Gaps in the knowledge base</h3>
        {#if gaps.length === 0}
          <p>No unanswered questions in this range.</p>
        {:else}
          <ul>
            {#each gaps as g}
              <li>{g.name}: {g.notAnswered} unanswered</li>
            {/each}
          </ul>
        {/if}
        <h3>Categories the model proposed</h3>
        {#if proposed.length === 0}
          <p>None in this range.</p>
        {:else}
          <ul>
            {#each proposed as p}
              <li>{p.name}: {p.total} {p.total === 1 ? "chat" : "chats"}</li>
            {/each}
          </ul>
        {/if}
      </section>

      <section aria-labelledby="daily-h" class="block">
        <h2 id="daily-h">Chats per day</h2>
        {#if data.daily?.error}
          <p class="error">This section could not be loaded.</p>
        {:else if daily.length === 0}
          <p>No chats in this range.</p>
        {:else}
          <p>
            {daily.length} {daily.length === 1 ? "day" : "days"} with chats. Busiest day: {busiestDay.day} with
            {busiestDay.chats}.
          </p>
          <div class="columns" aria-hidden="true">
            {#each daily as d}
              <span class="col" style="height:{Math.max(4, (d.chats / maxDaily) * 100)}%"></span>
            {/each}
          </div>
          <details>
            <summary>View as a table</summary>
            <div class="table-wrap">
              <table>
                <caption class="sr-only">Chats per day (UTC)</caption>
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col" class="n">Chats</th>
                  </tr>
                </thead>
                <tbody>
                  {#each daily as d}
                    <tr>
                      <th scope="row">{d.day}</th>
                      <td class="n">{d.chats}</td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </details>
        {/if}
      </section>

      <section aria-labelledby="out-h" class="block">
        <h2 id="out-h">Outcomes and speed</h2>
        {#if data.outcomes?.error}
          <p class="error">This section could not be loaded.</p>
        {:else}
          <div class="table-wrap">
            <table>
              <caption class="sr-only">Chat outcomes with average response time</caption>
              <thead>
                <tr>
                  <th scope="col">Outcome</th>
                  <th scope="col" class="n">Chats</th>
                  <th scope="col" class="n">Average time (ms)</th>
                </tr>
              </thead>
              <tbody>
                {#each outcomes as o}
                  <tr>
                    <th scope="row">{o.outcome}</th>
                    <td class="n">{o.chats}</td>
                    <td class="n">{o.avgMs}</td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      </section>
    {/if}
  </div>
</main>

<style>
  h2 {
    font-family: var(--font-fraunces);
    font-size: 1.25rem;
    margin: 0 0 12px;
  }
  h3 {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin: 16px 0 6px;
    color: var(--color-mocha-latte);
  }
  .block {
    margin-top: 40px;
  }
  ul {
    margin: 0;
    padding-left: 1.2rem;
    line-height: 1.6;
    font-size: 14px;
  }
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: flex-end;
    margin-top: 28px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 13px;
  }
  input,
  select {
    font: inherit;
    font-size: 14px;
    padding: 8px 10px;
    min-width: 220px;
    background: #fff;
    color: var(--color-espresso-martini);
    border: 1px solid var(--color-mocha-latte);
  }
  select {
    min-width: 160px;
  }
  .btn {
    font: inherit;
    font-size: 13px;
    padding: 9px 18px;
    cursor: pointer;
    background: var(--color-espresso-martini);
    color: var(--color-whipped-cream);
    border: 1px solid var(--color-espresso-martini);
  }
  .btn.secondary {
    background: transparent;
    color: var(--color-espresso-martini);
  }
  .btn:disabled {
    opacity: 0.6;
    cursor: default;
  }
  input:focus-visible,
  select:focus-visible,
  .btn:focus-visible,
  summary:focus-visible {
    outline: 3px solid var(--color-mocha-latte);
    outline-offset: 2px;
  }
  .status {
    min-height: 1.4em;
    margin-top: 12px;
    font-size: 13px;
  }
  .error {
    margin-top: 8px;
    font-size: 14px;
    color: #8a1f11;
  }
  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin: 0;
  }
  .stats div {
    border: 1px solid var(--color-mocha-latte);
    padding: 12px 18px;
    min-width: 140px;
  }
  .stats dt {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--color-mocha-latte);
  }
  .stats dd {
    margin: 4px 0 0;
    font-size: 1.6rem;
  }
  .table-wrap {
    overflow-x: auto;
  }
  table {
    border-collapse: collapse;
    width: 100%;
    font-size: 14px;
  }
  th,
  td {
    text-align: left;
    padding: 8px 10px;
    border-bottom: 1px solid var(--color-coconut-flour);
    vertical-align: middle;
  }
  thead th {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--color-mocha-latte);
    border-bottom: 1px solid var(--color-mocha-latte);
  }
  tbody th {
    font-weight: normal;
  }
  .n {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .chart-cell {
    min-width: 140px;
    width: 30%;
  }
  .bar {
    display: flex;
    height: 14px;
  }
  .seg {
    display: block;
    height: 100%;
  }
  .seg.answered,
  .swatch.answered {
    background: var(--color-espresso-martini);
  }
  .seg.notAnswered,
  .swatch.notAnswered {
    background: repeating-linear-gradient(
      45deg,
      var(--color-mocha-latte) 0 2px,
      transparent 2px 5px
    );
    border: 1px solid var(--color-mocha-latte);
  }
  .seg.unknown,
  .swatch.unknown {
    border: 1px dashed var(--color-olive-branch);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 18px;
    align-items: center;
    font-size: 13px;
    margin-bottom: 12px;
  }
  .swatch {
    display: inline-block;
    width: 22px;
    height: 12px;
    margin-right: 6px;
    vertical-align: middle;
  }
  .columns {
    display: flex;
    align-items: flex-end;
    gap: 3px;
    height: 120px;
    margin: 16px 0;
    border-bottom: 1px solid var(--color-mocha-latte);
  }
  .col {
    flex: 1;
    max-width: 28px;
    background: var(--color-espresso-martini);
  }
  details {
    margin-top: 8px;
    font-size: 14px;
  }
  summary {
    cursor: pointer;
    padding: 4px 0;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>
