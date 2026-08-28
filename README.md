# Greenville Deli — website concept

Independent, non-official demo for Greenville Deli.

- Live demo: https://greenville-deli-concept.vercel.app
- Created: 2026-08-21
- Technologies: Next.js 16, React 19, TypeScript, CSS, pnpm workspaces

## Run locally

```bash
pnpm install --frozen-lockfile
pnpm --filter @locallift/greenville-deli dev
```

## Build and publish

Run `pnpm --filter @locallift/greenville-deli build`. Import the repository root into Vercel, install with `pnpm install --frozen-lockfile`, and use the same build command. Vercel is used because the app includes a server-rendered catch-all route.

