# SECURITY
- Server-side RBAC on every admin action (`module:action`); owner-only: users/roles, audit, backup, order deletion (cancelled + reason).
- Passwords: scrypt + salt; sessions in DB (HttpOnly, Secure, SameSite=Strict, 14 days), revoke one/all, login attempts logged, rate limits (login 10/10min, orders 8/10min, reviews 3/h).
- CSRF: SameSite=Strict cookie scoped to /api + JSON bodies. XSS: all output escaped; no HTML/JS from admin is executed. SQL: parameterized queries only.
- Prices, stock, coupons, shipping recomputed on the server; idempotent order creation.
- Secrets only in env vars; GitHub token never reaches the browser; no customer data in GitHub or public JS.
- Audit log: who/what/when/entity/before/after (no passwords).
