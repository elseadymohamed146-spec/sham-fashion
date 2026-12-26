# CLOUDFLARE (Pages + Workers Free) — compatibility status
Same handlers run on both platforms: `api/*.js` export `handler(ctx)`; Vercel wrapper in `api/_http.js`, Cloudflare wrapper in `functions/_cf.js` (`functions/api/*.js` routes).
- Build: `node scripts/build-static.js` → `dist/` (storefront, admin, images, videos only — no server source or docs published). Pages settings: build command `npm i && node scripts/build-admin.js && node scripts/build-static.js`, output `dist`. `wrangler.toml` has compatibility flags.
- No Node-only APIs: WebCrypto for HMAC/SHA/random; SKU hash FNV-1a; `globalThis` instead of `global`; env vars shimmed into `process.env` per request.
- Passwords: bcrypt cost 12 computed **inside Postgres (pgcrypto)** → strong hashing with ~0 Worker CPU (Workers Free = 10 ms CPU/request).
- Public catalog/reviews cached with Cloudflare Cache API (60 s) → most visits don't touch the DB.
## Tested locally on workerd (wrangler 4 `pages dev`) + real Neon driver (HTTP protocol, local stand-in DB)
login, migration + field-by-field verify, opening stock, 12 concurrent orders on 3 pieces (exactly 3 accepted, no oversell), idempotent retry, stats, catalog, DB outage mid-checkout (clear message, cart kept) and recovery (exactly one order), DB replaced while warm (self-heal).
## Still required on real accounts (needs the owner)
Real Neon (latency, cold start, compute hours), real Cloudflare (CPU limit enforcement, Cache API), production domain. Vercel stays live until Cloudflare passes fully.
