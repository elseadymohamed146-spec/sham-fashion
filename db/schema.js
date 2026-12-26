// SHAM FASHION — operational database schema (PostgreSQL / Neon)
// كل أمر لوحده عشان Neon HTTP بينفذ أمر واحد في المرة. الترحيل آمن يتكرر (IF NOT EXISTS / OR REPLACE).
const SCHEMA_VERSION = 3;

const STATEMENTS = [
  `CREATE EXTENSION IF NOT EXISTS pgcrypto`,
  `CREATE TABLE IF NOT EXISTS meta (key text PRIMARY KEY, value jsonb NOT NULL)`,
  `CREATE SEQUENCE IF NOT EXISTS order_seq START 1001`,

  // ---------- system ----------
  `CREATE TABLE IF NOT EXISTS roles (id text PRIMARY KEY, name text NOT NULL, perms jsonb NOT NULL DEFAULT '[]', builtin boolean NOT NULL DEFAULT false, created timestamptz NOT NULL DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS admin_users (email text PRIMARY KEY, name text NOT NULL DEFAULT '', role text NOT NULL DEFAULT 'read_only', extra_perms jsonb NOT NULL DEFAULT '[]', pw jsonb, active boolean NOT NULL DEFAULT true, created timestamptz NOT NULL DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS sessions (sid text PRIMARY KEY, email text NOT NULL, created timestamptz NOT NULL DEFAULT now(), seen timestamptz NOT NULL DEFAULT now(), expires timestamptz NOT NULL, ua text, ip text)`,
  `CREATE INDEX IF NOT EXISTS sessions_email ON sessions(email)`,
  `CREATE TABLE IF NOT EXISTS login_attempts (id bigserial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), email text, ip text, ok boolean NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS login_attempts_at ON login_attempts(at DESC)`,
  `CREATE TABLE IF NOT EXISTS rate_limits (key text PRIMARY KEY, count int NOT NULL, reset_at timestamptz NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS audit_logs (id bigserial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), actor text, action text NOT NULL, entity text, entity_id text, before jsonb, after jsonb, ip text)`,
  `CREATE INDEX IF NOT EXISTS audit_at ON audit_logs(at DESC)`,

  // ---------- catalog / inventory ----------
  // المنتجات في قاعدة البيانات: تعديل السعر أو البيانات بيظهر فوراً من غير إعادة نشر. الصور ملفات خارج القاعدة (مسارات بس).
  `CREATE TABLE IF NOT EXISTS products (id text PRIMARY KEY, code text, name text NOT NULL, type text NOT NULL DEFAULT '', colors jsonb NOT NULL DEFAULT '[]', price numeric, compare_price numeric, note text, images jsonb NOT NULL DEFAULT '[]', video text, attrs jsonb NOT NULL DEFAULT '{}', is_new boolean NOT NULL DEFAULT false, sold_out boolean NOT NULL DEFAULT false, hidden boolean NOT NULL DEFAULT false, free_size boolean NOT NULL DEFAULT false, archived boolean NOT NULL DEFAULT false, sort int NOT NULL DEFAULT 0, external_ref text, created timestamptz NOT NULL DEFAULT now(), updated timestamptz NOT NULL DEFAULT now())`,
  `CREATE INDEX IF NOT EXISTS products_sort ON products(sort, id)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS products_code ON products(code) WHERE code IS NOT NULL AND code <> ''`,
  `CREATE TABLE IF NOT EXISTS variants (sku text PRIMARY KEY, product_id text NOT NULL, color text NOT NULL DEFAULT '', size text NOT NULL DEFAULT '', barcode text, tracked boolean NOT NULL DEFAULT false, on_hand int NOT NULL DEFAULT 0, reserved int NOT NULL DEFAULT 0, min_stock int NOT NULL DEFAULT 0, price numeric, active boolean NOT NULL DEFAULT true, external_ref text, updated timestamptz NOT NULL DEFAULT now(), CHECK (reserved >= 0))`,
  `CREATE INDEX IF NOT EXISTS variants_product ON variants(product_id)`,
  `CREATE TABLE IF NOT EXISTS inventory_movements (id bigserial PRIMARY KEY, at timestamptz NOT NULL DEFAULT now(), sku text NOT NULL, type text NOT NULL, qty int NOT NULL, on_hand_after int, reserved_after int, order_id bigint, return_id bigint, note text, actor text)`,
  `CREATE INDEX IF NOT EXISTS movements_sku ON inventory_movements(sku, at DESC)`,

  // ---------- sales ----------
  `CREATE TABLE IF NOT EXISTS customers (phone text PRIMARY KEY, name text NOT NULL DEFAULT '', gov text, addresses jsonb NOT NULL DEFAULT '[]', tags jsonb NOT NULL DEFAULT '[]', note text, blocked boolean NOT NULL DEFAULT false, first_at timestamptz NOT NULL DEFAULT now(), last_at timestamptz NOT NULL DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS orders (id bigint PRIMARY KEY, created timestamptz NOT NULL DEFAULT now(), updated timestamptz NOT NULL DEFAULT now(), status text NOT NULL DEFAULT 'new', channel text NOT NULL DEFAULT 'website', customer_phone text, customer jsonb NOT NULL DEFAULT '{}', sub numeric NOT NULL DEFAULT 0, discount numeric NOT NULL DEFAULT 0, coupon text, shipping numeric, total numeric NOT NULL DEFAULT 0, has_ask boolean NOT NULL DEFAULT false, pay_method text, reservation text NOT NULL DEFAULT 'none', reserve_until timestamptz, company text, tracking text, shipped_at timestamptz, delivered_at timestamptz, cod_amount numeric, collected_amount numeric NOT NULL DEFAULT 0, collected_at timestamptz, remitted_amount numeric NOT NULL DEFAULT 0, remitted_at timestamptz, courier_fee numeric NOT NULL DEFAULT 0, return_fee numeric NOT NULL DEFAULT 0, cancel_reason text, note text, wa_opened_at timestamptz, idem_key text UNIQUE, external_ref text, src_detail jsonb)`,
  `CREATE INDEX IF NOT EXISTS orders_created ON orders(created DESC)`,
  `CREATE INDEX IF NOT EXISTS orders_status ON orders(status)`,
  `CREATE INDEX IF NOT EXISTS orders_phone ON orders(customer_phone)`,
  `CREATE TABLE IF NOT EXISTS order_items (id bigserial PRIMARY KEY, order_id bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE, product_id text, sku text, ptype text, name text NOT NULL, code text, image text, color text, size text, age text, qty int NOT NULL CHECK (qty > 0), price numeric)`,
  `CREATE INDEX IF NOT EXISTS order_items_order ON order_items(order_id)`,
  `CREATE TABLE IF NOT EXISTS order_history (id bigserial PRIMARY KEY, order_id bigint NOT NULL REFERENCES orders(id) ON DELETE CASCADE, at timestamptz NOT NULL DEFAULT now(), status text, actor text, note text)`,
  `CREATE INDEX IF NOT EXISTS order_history_order ON order_history(order_id)`,
  `CREATE TABLE IF NOT EXISTS returns (id bigserial PRIMARY KEY, order_id bigint NOT NULL REFERENCES orders(id), created timestamptz NOT NULL DEFAULT now(), type text NOT NULL DEFAULT 'return', items jsonb NOT NULL DEFAULT '[]', reason text, condition text, restock boolean NOT NULL DEFAULT true, refund_method text, refund_amount numeric NOT NULL DEFAULT 0, price_diff numeric NOT NULL DEFAULT 0, shipping_cost numeric NOT NULL DEFAULT 0, status text NOT NULL DEFAULT 'requested', approved_by text, note text, stock_done boolean NOT NULL DEFAULT false, history jsonb NOT NULL DEFAULT '[]')`,

  // ---------- marketing ----------
  `CREATE TABLE IF NOT EXISTS coupons (code text PRIMARY KEY, type text NOT NULL DEFAULT 'percent', value numeric NOT NULL DEFAULT 0, min_total numeric NOT NULL DEFAULT 0, max_uses int NOT NULL DEFAULT 0, used int NOT NULL DEFAULT 0, starts date, expires date, free_shipping boolean NOT NULL DEFAULT false, scope jsonb NOT NULL DEFAULT '{}', active boolean NOT NULL DEFAULT true, created timestamptz NOT NULL DEFAULT now())`,
  `CREATE TABLE IF NOT EXISTS reviews (id text PRIMARY KEY, product_id text, name text NOT NULL, phone text, rating int NOT NULL CHECK (rating BETWEEN 1 AND 5), text text NOT NULL, status text NOT NULL DEFAULT 'pending', verified boolean NOT NULL DEFAULT false, order_id bigint, reply text, created timestamptz NOT NULL DEFAULT now())`,

  // v2: عروض اشتري X واحصلي على Y، سقف الخصم، مرة واحدة لكل عميلة، وبيانات المشرف
  `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS buy_qty int NOT NULL DEFAULT 0`,
  `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS get_qty int NOT NULL DEFAULT 0`,
  `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS max_groups int NOT NULL DEFAULT 0`,
  `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS max_discount numeric NOT NULL DEFAULT 0`,
  `ALTER TABLE coupons ADD COLUMN IF NOT EXISTS once_per_customer boolean NOT NULL DEFAULT false`,
  `ALTER TABLE admin_users ADD COLUMN IF NOT EXISTS phone text`,
  `ALTER TABLE customers ADD COLUMN IF NOT EXISTS emails jsonb NOT NULL DEFAULT '[]'`,

  // v3: الجلسات بقت متخزنة كـ hash والباسوردات bcrypt — أي جلسة/باسورد بالشكل القديم بيتلغي
  `DELETE FROM sessions WHERE length(sid) <> 64`,
  `UPDATE admin_users SET active = false WHERE pw IS NOT NULL AND coalesce(pw->>'alg', '') <> 'bcrypt'`,
  `DELETE FROM meta WHERE key = 'owner_pw' AND coalesce(value->>'alg', '') <> 'bcrypt'`,
  `CREATE INDEX IF NOT EXISTS login_attempts_email ON login_attempts(email, at DESC)`,

  // ---------- atomic order placement ----------
  // بيحجز المخزون المتابع جوه نفس العملية: لو طلبين جم على آخر قطعة، التاني بيترفض ومفيش حاجة بتتسجل.
  `CREATE OR REPLACE FUNCTION place_order(p jsonb) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE oid bigint; it jsonb; v record; tracked_any boolean := false; c jsonb := p->'customer';
BEGIN
  IF coalesce(p->>'idem','') <> '' THEN
    SELECT id INTO oid FROM orders WHERE idem_key = p->>'idem';
    IF FOUND THEN RETURN jsonb_build_object('id', oid, 'duplicate', true); END IF;
  END IF;
  IF coalesce(p->>'coupon','') <> '' THEN
    UPDATE coupons SET used = used + 1 WHERE code = p->>'coupon' AND active AND (max_uses = 0 OR used < max_uses);
    IF NOT FOUND THEN RAISE EXCEPTION 'COUPON_EXHAUSTED'; END IF;
  END IF;
  oid := nextval('order_seq');
  INSERT INTO orders(id, status, channel, customer_phone, customer, sub, discount, coupon, shipping, total, has_ask, pay_method, cod_amount, idem_key, src_detail, reserve_until)
  VALUES (oid, 'new', p->>'channel', c->>'phone', c, (p->>'sub')::numeric, (p->>'discount')::numeric, nullif(p->>'coupon',''), (p->>'shipping')::numeric, (p->>'total')::numeric, (p->>'has_ask')::boolean, c->>'pay',
          CASE WHEN c->>'pay' ILIKE '%استلام%' THEN (p->>'total')::numeric ELSE 0 END, nullif(p->>'idem',''), p->'src_detail', now() + make_interval(hours => coalesce((p->>'reserve_hours')::int, 48)));
  FOR it IN SELECT * FROM jsonb_array_elements(p->'items') LOOP
    INSERT INTO order_items(order_id, product_id, sku, ptype, name, code, image, color, size, age, qty, price)
    VALUES (oid, it->>'product_id', it->>'sku', it->>'ptype', it->>'name', it->>'code', it->>'image', it->>'color', it->>'size', it->>'age', (it->>'qty')::int, (it->>'price')::numeric);
    UPDATE variants SET reserved = reserved + (it->>'qty')::int, updated = now()
      WHERE sku = it->>'sku' AND tracked AND active RETURNING on_hand, reserved INTO v;
    IF FOUND THEN
      IF v.on_hand - v.reserved < 0 THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', it->>'sku'; END IF;
      tracked_any := true;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it->>'sku', 'reserve', (it->>'qty')::int, v.on_hand, v.reserved, oid, 'system');
    END IF;
  END LOOP;
  UPDATE orders SET reservation = CASE WHEN tracked_any THEN 'held' ELSE 'none' END WHERE id = oid;
  INSERT INTO order_history(order_id, status, actor) VALUES (oid, 'new', coalesce(p->>'actor', 'العميلة'));
  INSERT INTO customers(phone, name, gov, addresses) VALUES (c->>'phone', coalesce(c->>'name',''), c->>'gov', jsonb_build_array(jsonb_build_object('gov', c->>'gov', 'addr', c->>'addr')))
  ON CONFLICT (phone) DO UPDATE SET name = excluded.name, gov = excluded.gov, last_at = now(),
    addresses = CASE WHEN customers.addresses @> excluded.addresses THEN customers.addresses ELSE customers.addresses || excluded.addresses END;
  RETURN jsonb_build_object('id', oid, 'duplicate', false);
END $$`,

  // ---------- inventory effects of status changes ----------
  // held/fixed = محجوز، deducted = اتخصم من الرصيد، released = الحجز اتفك.
  `CREATE OR REPLACE FUNCTION order_stock(oid bigint, action text, actor text) RETURNS text LANGUAGE plpgsql AS $$
DECLARE o record; it record; v record; res text;
BEGIN
  SELECT * INTO o FROM orders WHERE id = oid FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_FOUND'; END IF;
  res := o.reservation;
  IF action = 'release' AND res IN ('held','fixed') THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      UPDATE variants SET reserved = greatest(reserved - it.q, 0), updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it.sku, 'release', it.q, v.on_hand, v.reserved, oid, actor);
    END LOOP; res := 'released';
  ELSIF action = 'fix' AND res = 'held' THEN res := 'fixed';
  ELSIF action = 'fix' AND res = 'released' THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      UPDATE variants SET reserved = reserved + it.q, updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      IF v.on_hand - v.reserved < 0 THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', it.sku; END IF;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it.sku, 'reserve', it.q, v.on_hand, v.reserved, oid, actor);
    END LOOP; res := 'fixed';
  ELSIF action = 'deduct' AND res IN ('held','fixed','released','none') THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      IF res IN ('held','fixed') THEN
        UPDATE variants SET on_hand = on_hand - it.q, reserved = greatest(reserved - it.q, 0), updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      ELSE
        UPDATE variants SET on_hand = on_hand - it.q, updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
        IF v.on_hand - v.reserved < 0 THEN RAISE EXCEPTION 'OUT_OF_STOCK:%', it.sku; END IF;
      END IF;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor) VALUES (it.sku, 'sale', it.q, v.on_hand, v.reserved, oid, actor);
    END LOOP; res := 'deducted';
  ELSIF action = 'restock' AND res = 'deducted' THEN
    FOR it IN SELECT oi.sku, sum(oi.qty)::int q FROM order_items oi JOIN variants va ON va.sku = oi.sku AND va.tracked WHERE oi.order_id = oid GROUP BY oi.sku LOOP
      UPDATE variants SET on_hand = on_hand + it.q, updated = now() WHERE sku = it.sku RETURNING on_hand, reserved INTO v;
      INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, order_id, actor, note) VALUES (it.sku, 'cancel_return', it.q, v.on_hand, v.reserved, oid, actor, 'إلغاء بعد الشحن');
    END LOOP; res := 'restocked';
  END IF;
  UPDATE orders SET reservation = res, updated = now() WHERE id = oid;
  RETURN res;
END $$`,

  // ---------- manual stock movement (opening balance, add, damage, count adjustment) ----------
  `CREATE OR REPLACE FUNCTION stock_move(p_sku text, p_type text, p_qty int, p_note text, p_actor text) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE v record;
BEGIN
  IF p_type = 'opening' OR p_type = 'count' THEN
    UPDATE variants SET on_hand = p_qty, tracked = true, updated = now() WHERE sku = p_sku RETURNING on_hand, reserved INTO v;
  ELSIF p_type IN ('add','return') THEN
    UPDATE variants SET on_hand = on_hand + p_qty, updated = now() WHERE sku = p_sku RETURNING on_hand, reserved INTO v;
  ELSIF p_type = 'damage' THEN
    UPDATE variants SET on_hand = on_hand - p_qty, updated = now() WHERE sku = p_sku RETURNING on_hand, reserved INTO v;
  ELSE RAISE EXCEPTION 'BAD_TYPE'; END IF;
  IF NOT FOUND THEN RAISE EXCEPTION 'NOT_FOUND'; END IF;
  IF v.on_hand < 0 THEN RAISE EXCEPTION 'NEGATIVE_STOCK'; END IF;
  INSERT INTO inventory_movements(sku, type, qty, on_hand_after, reserved_after, note, actor) VALUES (p_sku, p_type, p_qty, v.on_hand, v.reserved, p_note, p_actor);
  RETURN jsonb_build_object('on_hand', v.on_hand, 'reserved', v.reserved);
END $$`,

  // ---------- release expired reservations (orders still unconfirmed after reserve_until) ----------
  `CREATE OR REPLACE FUNCTION release_expired() RETURNS int LANGUAGE plpgsql AS $$
DECLARE r record; n int := 0;
BEGIN
  FOR r IN SELECT id FROM orders WHERE reservation = 'held' AND status IN ('new','pending') AND reserve_until < now() LOOP
    PERFORM order_stock(r.id, 'release', 'system');
    INSERT INTO order_history(order_id, status, actor, note) SELECT r.id, status, 'system', 'انتهت مدة حجز المخزون' FROM orders WHERE id = r.id;
    n := n + 1;
  END LOOP;
  RETURN n;
END $$`
];

const ROLES = [
  { id: "store_manager", name: "مدير المتجر", perms: ["dashboard:view", "orders:view", "orders:edit", "orders:export", "returns:view", "returns:edit", "returns:approve", "collections:view", "collections:edit", "inventory:view", "inventory:edit", "catalog:view", "catalog:edit", "catalog:publish", "customers:view", "customers:edit", "marketing:view", "marketing:edit", "shipping:view", "shipping:edit", "content:edit", "content:publish", "reports:view", "reports:export"] },
  { id: "product_manager", name: "مسؤول المنتجات", perms: ["dashboard:view", "catalog:view", "catalog:edit", "catalog:publish", "inventory:view", "content:edit"] },
  { id: "customer_service", name: "خدمة العملاء", perms: ["dashboard:view", "orders:view", "orders:edit", "returns:view", "returns:edit", "customers:view", "customers:edit"] },
  { id: "warehouse", name: "مسؤول المخزن", perms: ["orders:view", "inventory:view", "inventory:edit", "returns:view", "returns:edit"] },
  { id: "shipping", name: "مسؤول الشحن", perms: ["orders:view", "orders:edit", "shipping:view", "shipping:edit", "collections:view", "returns:view"] },
  { id: "marketing", name: "مسؤول التسويق", perms: ["dashboard:view", "marketing:view", "marketing:edit", "customers:view", "reports:view", "content:edit"] },
  { id: "accountant", name: "المحاسب", perms: ["dashboard:view", "orders:view", "collections:view", "collections:edit", "reports:view", "reports:export", "returns:view"] },
  { id: "read_only", name: "عرض فقط", perms: ["dashboard:view", "orders:view", "catalog:view", "inventory:view", "reports:view"] }
];

module.exports = { SCHEMA_VERSION, STATEMENTS, ROLES };
