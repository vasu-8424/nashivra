# NASHIVRA — One Vision. Many Paths.

Official Next.js App Router platform for **NASHIVRA**.

## Scripts

- `npm run dev` — Start local development server on port `3000`
- `npm run typecheck` — Run TypeScript type checks (`tsc --noEmit`)
- `npm run build` — Build optimized production bundle
- `npm run start` — Start production Next.js server
- `npm run doctor` — Run `astryx doctor --built .next`
- `npm run verify` — Run typecheck, production build, and Astryx doctor check

## Environment Variables

Copy `.env.example` to `.env.local` (or configure in your hosting dashboard):

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public origin for `sitemap.xml`, `robots.txt`, and OG tags (defaults to `https://nashivra.com`) |
| `ENQUIRY_WEBHOOK_URL` | Optional | Webhook endpoint that receives validated JSON payloads from `POST /api/enquiry` |
| `RESEND_API_KEY` | Optional | Resend API key for forwarding enquiries when `ENQUIRY_WEBHOOK_URL` is unset |
| `ENQUIRY_TO_EMAIL` | Optional | Destination inbox used with `RESEND_API_KEY` |
| `ENQUIRY_FROM_EMAIL` | Optional | Sender address used with `RESEND_API_KEY` |
| `NEXT_STANDALONE` | Optional | Set to `1` during build to output `.next/standalone` for container hosting |

## Deployment Options

- **Vercel / Render / Railway**: Connect repository and use `npm run build` / `npm run start`.
- **Docker**: Build and run the included multi-stage `Dockerfile` (includes `/api/health` readiness check).
