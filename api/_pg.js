// طبقة قاعدة البيانات: Neon PostgreSQL (HTTP) في الإنتاج، وPGlite في الاختبار المحلي.
const { STATEMENTS, SCHEMA_VERSION, ROLES } = require("../db/schema");
let client = null, ready = null;

const env = (k) => (globalThis.process && process.env ? process.env[k] : undefined);
const has = () => !!(globalThis.__PGLITE__ || env("DATABASE_URL"));
// بيئة التشغيل: production / preview / development — قاعدة بيانات كل بيئة منفصلة، وفيه حارس بيمنع الخلط
function appEnv() {
  const e = env("APP_ENV") || env("VERCEL_ENV") || (env("CF_PAGES_BRANCH") ? (env("CF_PAGES_BRANCH") === "main" ? "production" : "preview") : "development");
  return e === "production" ? "production" : e === "preview" ? "preview" : "development";
}
function getClient() {
  if (globalThis.__PGLITE__) return { query: (t, p) => globalThis.__PGLITE__.query(t, p).then((r) => r.rows) };
  const { neon, neonConfig } = require("@neondatabase/serverless");
  if (env("NEON_LOCAL_PROXY")) neonConfig.fetchEndpoint = () => env("NEON_LOCAL_PROXY"); // للاختبار المحلي بس
  const sql = neon(env("DATABASE_URL"));
  return { query: (t, p) => sql.query(t, p) };
}
async function q(text, params = []) {
  client = client || getClient();
  try { return await client.query(text, params.map((v) => (v !== null && typeof v === "object" && !(v instanceof Date) ? JSON.stringify(v) : v))); }
  catch (e) { if (e && (e.code === "42P01" || /relation "[^"]+" does not exist/.test(e.message || ""))) ready = null; throw e; } // القاعدة اتغيرت (استرجاع مثلاً): الطلب الجاي يعيد الترحيل
}
const one = async (text, params) => (await q(text, params))[0] || null;

// ترحيل تلقائي مرة واحدة لكل تشغيل، وآمن يتكرر
async function ensure() {
  if (!ready) ready = (async () => {
    let v = 0;
    try { const r = await one("SELECT value FROM meta WHERE key = 'schema_version'"); v = r ? Number(r.value) : 0; } catch (e) {}
    // حارس فصل البيئات: القاعدة بتتعلّم ببيئتها أول مرة، ولو نسخة تجربة اتوصلت بقاعدة الإنتاج (أو العكس) بترفض تشتغل
    let tag = null; try { tag = await one("SELECT value FROM meta WHERE key = 'db_env'"); } catch (e) {}
    if (tag && tag.value !== appEnv()) throw Object.assign(new Error("DB_ENV_MISMATCH: database is '" + tag.value + "' but this deployment is '" + appEnv() + "'"), { code: "DB_ENV_MISMATCH" });
    if (v >= SCHEMA_VERSION && tag) return;
    for (const s of STATEMENTS) await q(s);
    for (const r of ROLES) await q("INSERT INTO roles(id, name, perms, builtin) VALUES ($1, $2, $3, true) ON CONFLICT (id) DO UPDATE SET name = excluded.name, perms = excluded.perms", [r.id, r.name, r.perms]);
    await q("INSERT INTO meta(key, value) VALUES ('schema_version', $1) ON CONFLICT (key) DO UPDATE SET value = excluded.value", [SCHEMA_VERSION]);
    await q("INSERT INTO meta(key, value) VALUES ('db_env', $1) ON CONFLICT (key) DO NOTHING", [JSON.stringify(appEnv())]);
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

module.exports = { has, q, one, ensure, rate, audit, num, appEnv, env, _reset: () => { ready = null; } };
