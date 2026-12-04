# Pham Duc Hieu — 3D Portfolio

Interactive portfolio of Pham Duc Hieu, AI / Software Engineer and Robotics Engineering student at VNU-UET. Explore a 3D mechanical keyboard, experience, and seven project case studies.

[Live portfolio](https://www.phamduchieu.site) · [GitHub repository](https://github.com/phamduchieu3112/pdh-portfolio)

## Local development

Use Node.js 24 and the pnpm version specified in `package.json`.

```bash
git clone https://github.com/phamduchieu3112/pdh-portfolio.git
cd pdh-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000). Copy `.env.example` to `.env.local` to enable integrations as needed.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required for contact form delivery via Resend. |
| `NEXT_PUBLIC_WS_URL` | Optional Socket.IO endpoint for live cursors, chat, presence, and the game. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics measurement ID. |

## Checks

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

The project is distributed under the [MIT License](LICENSE).
