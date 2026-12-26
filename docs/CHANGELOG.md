# CHANGELOG
## dev — Phase 1 (operational foundation)
- Neon PostgreSQL with auto-migration; products, variants/SKU, inventory with reservations and movements.
- Atomic, idempotent order placement; 12-status machine with allowed transitions; returns/exchanges; COD collections.
- SHAM STUDIO admin: dashboard with periods and comparisons, alerts, global search, orders (filters, bulk, invoices, picking slips, labels, courier CSV), products (bulk, CSV import with preview, duplicate, archive), inventory, customers CRM, reviews moderation, coupons (incl. Buy X Get Y), shipping with cities, users/roles matrix, sessions, audit log, usage & backups.
- Storefront: DB catalog with CDN cache, stock-aware sizes, real discounts, product details, cities, order number + WhatsApp, cart kept on errors.
