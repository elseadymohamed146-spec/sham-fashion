# ARCHITECTURE — SHAM FASHION

- **Storefront**: static `index.html` + `app.js` + `style.css` (vanilla JS, RTL). Catalog loads from `GET /api/shop?a=catalog` (CDN cache 60s), falls back to `products.js`.
- **SHAM STUDIO (admin)**: `/admin` — source modules in `admin/src/*.js`, built into `admin/admin.js` with `node scripts/build-admin.js` (no framework).
- **API (serverless)**: `api/login.js` (auth, sessions, users, roles), `api/data.js` (admin data, RBAC per action), `api/shop.js` (public: catalog, orders, coupons, reviews), `api/gh.js` (publish static files to GitHub). Shared: `_http.js` (platform-neutral `handler(ctx)` → `{status, body}` wrapper — Vercel today, Cloudflare Workers later), `_pg.js`, `_auth.js`, `_catalog.js`, `_orders.js`.
- **Operational DB**: Neon PostgreSQL (`DATABASE_URL`). Products, variants/SKU, inventory + movements, orders, customers, returns, coupons, reviews, users/roles, sessions, audit. Schema auto-migrates (`db/schema.js`, versioned in `meta.schema_version`).
- **Static content**: `config.js` (design, sizes, shipping fees, governorates/cities) + images/videos in the repo, published as one commit (one deploy). Prices/stock/orders never trigger a deploy.
- **Media**: uploaded in the admin, compressed in the browser to WebP (page ≈150–350 KB + catalog thumbnail `-t.webp`). DB stores paths only. Storage adapter boundary = `publishStatic()` in `admin/src/10-content.js` (swap to R2/Cloudinary later).
- **Orders**: `place_order(jsonb)` PL/pgSQL — idempotency key, coupon usage, stock reservation in one transaction (row locks prevent overselling). Status machine in `api/_orders.js`; stock effects in `order_stock()`.
