# MP Kriyox Frontend

Production website for **MP Kriyox Pvt Ltd** — custom business systems, full-stack engineering, AI/ML, SaaS, digital marketing, cloud support, and BPO.

## Prerequisites

Before running the app locally, install:

- **Node.js** 20 or newer (recommended)
- **npm** 10 or newer (comes with Node.js)

Check your versions:

```bash
node -v
npm -v
```

## How to run the app locally

From the project root (`mpkriyox_fe`):

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open:

**http://localhost:5173**

If that port is busy, Vite will print a different URL in the terminal — use that one.

### Other local commands

```bash
npm run build       # production build → dist/
npm run preview     # preview the production build
npm run typecheck   # TypeScript checks
npm run lint        # lint the codebase
```

## Chat assistant

The site includes an on-site chatbot (bottom-right) that answers from local company knowledge.

- No OpenAI / Anthropic / other LLM API account required
- Uses open keyword matching over mock knowledge in `src/core`
- UI still goes through `chatService`, so you can later swap in a self-hosted model (e.g. Ollama) without rewriting the widget


- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router
- PWA foundation via `vite-plugin-pwa`

## Architecture

```
UI → Hooks → Services → API/Mock layer
```

- `src/core` — platform-agnostic types, validation, utils, mock data, and services (reusable for future React Native apps)
- `src/hooks` — React hooks that call services (UI never imports mock arrays directly)
- `src/components` / `src/pages` — web UI only

To swap mocks for a real backend, replace implementations in `src/core/services/*` without rewriting pages.

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About |
| `/products` | Products |
| `/products/:slug` | Product details |
| `/capabilities` | Capabilities / Services |
| `/contact` | Contact |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Use |
| `*` | 404 |
