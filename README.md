# Notebook App (Nuxt 4 + TypeScript + Pinia + Nuxt UI)

Minimal productivity app with Todo & Journal pages built on Nuxt 4.

## Tech
- Nuxt 4 ([nuxt.config.ts](notebook/nuxt.config.ts))
- TypeScript ([tsconfig.json](notebook/tsconfig.json))
- Pinia (@pinia/nuxt) for state
- Nuxt UI component & utility classes
- Optional Tailwind (see below)

## Scripts (from [package.json](notebook/package.json))
```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview built output
npm run generate   # SSG (static) generate
```

## Project Structure
- App shell: [app/app.vue](notebook/app/app.vue)
- Home: [app/pages/index.vue](notebook/app/pages/index.vue)
- Journal: [app/pages/journal.vue](notebook/app/pages/journal.vue)
- Todo: [app/pages/todo.vue](notebook/app/pages/todo.vue)
- Stores: app/stores/* (Pinia)  
- Public assets: [public/](notebook/public)

## Install
```bash
npm install
npm run dev
```
Dev server default: http://localhost:3000 (auto‑switches if busy).

## Pinia Usage
Stores are auto-registered via module. Example in a page:
```ts
import { useTodoStore } from '~/stores/todo'
const todoStore = useTodoStore()
```

## Adding Tailwind (optional)
If you removed Tailwind and want it back:
```bash
npm install -D @nuxtjs/tailwindcss tailwindcss postcss autoprefixer
```
Add module:
```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@pinia/nuxt', '@nuxtjs/tailwindcss']
})
```
Then create tailwind.config.(c|m)js if needed:
```bash
npx tailwindcss init
```

## Environment Variables
Create `.env` (same level as [nuxt.config.ts](notebook/nuxt.config.ts)):
```
NUXT_PUBLIC_API_BASE=/api
```
Access:
```ts
const config = useRuntimeConfig()
config.public.apiBase
```

## Type Safety
Types are generated into `.nuxt/` automatically after install (`postinstall` runs `nuxt prepare`).

If editor shows “global types file” errors: ensure `node_modules` exists and `npm install` was run.

## Lint
ESLint module is included. Run (optional):
```bash
npx eslint .
```

## Production
```bash
npm run build
npm run preview
```

## Basic Troubleshooting
- Tailwind plugin error: remove `@tailwindcss/postcss`; rely on `@nuxtjs/tailwindcss`.
- Types missing: delete `.nuxt` then `npm run dev` to regenerate.
- Port conflict: `npm run dev -- --port 4000`

## Future Ideas
- Persist to localStorage (already for tasks/journal if implemented in stores)
- Dark mode using Nuxt UI color mode
- API layer (Nitro server routes under `/server/api`)
