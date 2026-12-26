// قاعدة البيانات: Upstash Redis (من Vercel → Storage). بتضيف المتغيرات دي لوحدها:
// KV_REST_API_URL + KV_REST_API_TOKEN  (أو UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN)
const URL_ = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOK = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const has = () => !!(URL_() && TOK());

async function cmd(...args) {
  const r = await fetch(URL_(), { method: "POST", headers: { Authorization: "Bearer " + TOK(), "Content-Type": "application/json" }, body: JSON.stringify(args) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}
async function pipe(list) {
  if (!list.length) return [];
  const r = await fetch(URL_() + "/pipeline", { method: "POST", headers: { Authorization: "Bearer " + TOK(), "Content-Type": "application/json" }, body: JSON.stringify(list) });
  const j = await r.json();
  return j.map((x) => { if (x.error) throw new Error(x.error); return x.result; });
}
const getJ = async (k) => { const v = await cmd("GET", k); return v ? JSON.parse(v) : null; };
const setJ = (k, v, ex) => (ex ? cmd("SET", k, JSON.stringify(v), "EX", String(ex)) : cmd("SET", k, JSON.stringify(v)));
async function mgetJ(keys) { if (!keys.length) return []; const v = await cmd("MGET", ...keys); return v.map((x) => (x ? JSON.parse(x) : null)); }
async function hgetallJ(k) { const a = (await cmd("HGETALL", k)) || []; const o = {}; for (let i = 0; i < a.length; i += 2) o[a[i]] = JSON.parse(a[i + 1]); return o; }
async function rate(key, max, sec) { const n = await cmd("INCR", "rl:" + key); if (n === 1) await cmd("EXPIRE", "rl:" + key, String(sec)); return n <= max; }

module.exports = { has, cmd, pipe, getJ, setJ, mgetJ, hgetallJ, rate };
