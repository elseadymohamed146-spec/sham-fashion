// طبقة قاعدة البيانات: Neon PostgreSQL (HTTP) في الإنتاج، وPGlite في الاختبار المحلي.
const { STATEMENTS, SCHEMA_VERSION, ROLES } = require("../db/schema");
let client = null, ready = null;

const has = () => !!(global.__PGLITE__ || process.env.DATABASE_URL);
function getClient() {
  if (global.__PGLITE__) return { query: (t, p) => global.__PGLITE__.query(t, p).then((r) => r.rows) };
  const { neon } = require("@neondatabase/serverless");
  const sql = neon(process.env.DATABASE_URL);
  return { query: (t, p) => sql.query(t, p) };
}
async function q(text, params = []) {
  client = client || getClient();
  return client.query(text, params.map((v) => (v !== null && typeof v === "object" && !(v instanceof Date) ? JSON.stringify(v) : v)));
}
const one = async (text, params) => (await q(text, params))[0] || null;

// ترحيل تلقائي مرة واحدة لكل تشغيل، وآمن يتكرر
async function ensure() {
  if (!ready) ready = (async () => {
    let v = 0;
    try { const r = await one("SELECT value FROM meta WHERE key = 'schema_version'"); v = r ? Number(r.value) : 0; } catch (e) {}
    if (v >= SCHEMA_VERSION) return;
    for (const s of STATEMENTS) await q(s);
    for (const r of ROLES) await q("INSERT INTO roles(id, name, perms, builtin) VALUES ($1, $2, $3, true) ON CONFLICT (id) DO UPDATE SET name = excluded.name, perms = excluded.perms", [r.id, r.name, r.perms]);
    await q("INSERT INTO meta(key, value) VALUES ('schema_version', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [SCHEMA_VERSION]);
  })().catch((e) => { ready = null; throw e; });
  return ready;
}

async function rate(key, max, sec) {
  const r = await one(`INSERT INTO rate_limits(key, count, reset_at) VALUES ($1, 1, now() + make_interval(secs => $2))
    ON CONFLICT (key) DO UPDATE SET count = CASE WHEN rate_limits.reset_at < now() THEN 1 ELSE rate_limits.count + 1 END,
      reset_at = CASE WHEN rate_limits.reset_at < now() THEN excluded.reset_at ELSE rate_limits.reset_at END RETURNING count`, [key, sec]);
  return Number(r.count) <= max;
}
async function audit(actor, action, entity, entityId, before, after, ip) {
  try { await q("INSERT INTO audit_logs(actor, action, entity, entity_id, before, after, ip) VALUES ($1,$2,$3,$4,$5,$6,$7)", [actor, action, entity, entityId == null ? null : String(entityId), before ?? null, after ?? null, ip || null]); } catch (e) {}
}
const num = (v) => (v === null || v === undefined || v === "" ? null : Number(v));

module.exports = { has, q, one, ensure, rate, audit, num };
