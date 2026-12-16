# Portfolio chat API

A small Cloudflare Worker that answers questions about Lia's work. The site itself is static (GitHub Pages), so the chatbot's API lives here.

- `src/knowledge.js` holds the facts. Edit it to change what the bot knows.
- `src/prompt.js` holds behavior. Edit this to change how it talks.
- Project write-ups come from `../src/lib/projects.js`, so updating a project on the site updates the bot after the next deploy.

## First-time setup

```sh
cd chat-worker
npm install
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler deploy
```

Wrangler prints the Worker URL (`https://portfolio-chat.<account>.workers.dev`). Set that as the site's `CHAT_API_URL` (see below).

Also set a monthly spend limit on the API key in the Anthropic console. The per-IP rate limit in `wrangler.toml` slows abuse, and the spend limit caps the worst case.

## Local dev

Create `chat-worker/.dev.vars` (gitignored):

```
ANTHROPIC_API_KEY=sk-ant-...
ALLOWED_ORIGINS=http://localhost:5173
```

Then `npm run dev` in `chat-worker`, and in the site root create `.env.local`:

```
VITE_CHAT_API_URL=http://localhost:8787
```

## Wiring the live site

In the GitHub repo, go to Settings > Secrets and variables > Actions > Variables and add `CHAT_API_URL` with the Worker URL. The deploy workflow passes it to the build as `VITE_CHAT_API_URL`. Without it, the widget stays hidden.

## Updating

After changing knowledge, prompt, or `src/lib/projects.js`, run `npx wrangler deploy` from this folder.
