# DATABASE_SCHEMA (PostgreSQL / Neon) — source of truth: `db/schema.js`

| Table | Purpose |
|---|---|
| products | id (stable), code (unique), name, type, colors, price, compare_price, images[] (paths), attrs (material, embroidery, occasion, length, extras, care), flags (is_new, sold_out, hidden, free_size, archived), sort, external_ref |
| variants | sku = `PRODUCTID-hash(color)-hash(size)` (stable), product_id, color, size, tracked, on_hand, reserved, min_stock, price override, barcode, external_ref |
| inventory_movements | opening, add, reserve, release, sale, return, damage, damage_return, count, cancel_return — qty + balances after, order/return ref, actor |
| customers | phone (PK, dedupe key), name, gov, addresses[], emails[], tags, note, blocked |
| orders | id (sequence from 1001), status, channel, customer snapshot, sub/discount/shipping/total, pay_method, reservation state, company, tracking, COD: cod/collected/remitted/courier_fee/return_fee, idem_key (unique), wa_opened_at, external_ref |
| order_items | snapshot of name/code/price/image at order time + sku, color, size, age, qty |
| order_history | status timeline |
| returns | type (return/exchange/failed_delivery), items, reason, condition, restock, refund, price_diff, shipping_cost, status flow, stock_done |
| coupons | percent / fixed / shipping / bxgy, scope (products, types), min_total, max_discount, max_uses, once_per_customer, starts/expires |
| reviews | product_id, rating, text, status (pending/approved/hidden), verified (matched delivered order) |
| admin_users, roles, sessions, login_attempts, rate_limits, audit_logs, meta | RBAC + security |

Functions: `place_order(jsonb)`, `order_stock(id, action, actor)`, `stock_move(sku, type, qty, note, actor)`, `release_expired()`.

Migration from `products.js`: Admin → Usage → "نقل المنتجات" (compares counts before/after; original file untouched).
