/* SHAM STUDIO — built from admin/src (00-core.js, 10-content.js, 20-shell.js, 30-dashboard.js, 40-orders.js, 41-returns.js, 50-products.js, 51-inventory.js, 60-crm.js, 70-content.js, 80-system.js, 99-boot.js). لا تعدّل الملف ده مباشرة. */
(function () {
"use strict";
/* ---- 00-core.js ---- */
const OWNER = "elseadymohamed146-spec", REPO = "sham-fashion"; let BRANCH = "main";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = (o) => JSON.parse(JSON.stringify(o));
const money = (n) => (n == null ? "—" : Math.round(n).toLocaleString("en-US") + " ج.م");
const dt = (t) => (t ? new Date(t).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "—");
const day = (t) => (t ? new Date(t).toLocaleDateString("ar-EG", { day: "numeric", month: "short", year: "numeric" }) : "—");
const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
try { localStorage.removeItem("sham_admin_token"); } catch (e) {}

const STATUS = {
  new: { l: "جديد", bg: "#e6f0fb", fg: "#1f5fa8" }, pending: { l: "مستني تأكيد", bg: "#eef0f3", fg: "#55606e" },
  confirmed: { l: "تم التأكيد", bg: "#efe8fb", fg: "#6a3fb5" }, preparing: { l: "قيد التجهيز", bg: "#fff1dc", fg: "#a8650f" },
  ready: { l: "جاهز للشحن", bg: "#fdf0e3", fg: "#9a5a1c" }, shipped: { l: "مع شركة الشحن", bg: "#e3f4f6", fg: "#127481" },
  transit: { l: "في الطريق", bg: "#e1f1ff", fg: "#0b62a8" }, delivered: { l: "تم التسليم", bg: "#dff3e6", fg: "#237a46" },
  cancelled: { l: "ملغي", bg: "#fbe1de", fg: "#b03a2e" }, failed: { l: "فشل التوصيل", bg: "#fde8d8", fg: "#b4501d" },
  returned: { l: "مرتجع", bg: "#f2e6e6", fg: "#7e3b3b" }, exchange: { l: "طلب استبدال", bg: "#f6eefb", fg: "#7a3f8f" }
};
const CHANNEL = { website: "الموقع", facebook: "فيسبوك", instagram: "إنستجرام", whatsapp: "واتساب", tiktok: "تيك توك", telegram: "تليجرام", shop: "المحل", other: "أخرى" };
const MODULE_LABEL = { dashboard: "لوحة المؤشرات", orders: "الطلبات", returns: "المرتجعات", collections: "التحصيلات", inventory: "المخزون", catalog: "المنتجات", customers: "العملاء والتقييمات", marketing: "التسويق والكوبونات", shipping: "الشحن", content: "تصميم الموقع", reports: "التقارير" };
const ACTION_LABEL = { view: "عرض", edit: "تعديل", export: "تصدير", approve: "موافقة", publish: "نشر" };
const stBadge = (s) => { const x = STATUS[s] || { l: s, bg: "#eee", fg: "#333" }; return '<span class="st" style="--bg:' + x.bg + ";--fg:" + x.fg + '">' + x.l + "</span>"; };
const I = (d) => '<svg viewBox="0 0 24 24">' + d + "</svg>";
const ICONS = {
  dashboard: I('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  orders: I('<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'), returns: I('<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>'),
  collections: I('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>'), customers: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
  products: I('<path d="m12 3 8 4v10l-8 4-8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/>'), inventory: I('<path d="M3 7h18v13H3z"/><path d="M3 7l3-4h12l3 4M9 11h6"/>'),
  categories: I('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'), sizes: I('<path d="M3 17 17 3l4 4L7 21H3z"/><path d="m13 7 2 2M10 10l2 2M7 13l2 2"/>'),
  coupons: I('<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z"/><path d="M14 4v16"/>'), shipping: I('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  home: I('<path d="M4 20h4l11-11-4-4L4 16z"/><path d="m13 7 4 4"/>'), store: I('<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16" cy="10" r="1.3"/>'),
  users: I('<path d="M12 3 4 6v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V6z"/>'), account: I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  audit: I('<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>'), usage: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'), advanced: I('<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>')
};
const NAV = [
  { grp: "نظرة عامة" }, { id: "dashboard", label: "لوحة المؤشرات", perm: "dashboard:view", db: 1 },
  { grp: "المبيعات" }, { id: "orders", label: "الطلبات", perm: "orders:view", db: 1 }, { id: "returns", label: "المرتجعات والاستبدال", perm: "returns:view", db: 1 },
  { id: "collections", label: "التحصيلات", perm: "collections:view", db: 1 }, { id: "customers", label: "العملاء والتقييمات", perm: "customers:view", db: 1 },
  { grp: "الكتالوج" }, { id: "products", label: "المنتجات", perm: "catalog:view", db: 1 }, { id: "inventory", label: "المخزون والمقاسات", perm: "inventory:view", db: 1 },
  { id: "categories", label: "الأقسام", perm: "catalog:edit", gh: 1 }, { id: "sizes", label: "جداول المقاسات والأسئلة", perm: "catalog:edit", gh: 1 },
  { grp: "التسويق" }, { id: "coupons", label: "الكوبونات والعروض", perm: "marketing:view", db: 1 },
  { grp: "تصميم الموقع" }, { id: "home", label: "الصفحة الرئيسية", perm: "content:edit", gh: 1 }, { id: "store", label: "الهوية وبيانات المتجر", perm: "content:edit", gh: 1 },
  { grp: "التشغيل" }, { id: "shipping", label: "الشحن والمحافظات", perm: "shipping:edit", gh: 1 },
  { grp: "النظام" }, { id: "users", label: "المستخدمين والأدوار", perm: "owner", db: 1 }, { id: "audit", label: "سجل النشاط", perm: "owner", db: 1 },
  { id: "usage", label: "الاستهلاك والنسخ الاحتياطي", perm: "owner", db: 1 }, { id: "account", label: "حسابي والجلسات", perm: "*" }, { id: "advanced", label: "متقدم", perm: "owner", gh: 1 }
];
let ME = null;
const isOwner = () => !!ME && ME.user.role === "owner";
const can = (perm) => perm === "*" || (!!ME && (ME.user.perms.includes("*") || (perm !== "owner" && ME.user.perms.includes(perm))));

async function api(path, opts = {}) {
  const res = await fetch(path, { ...opts, credentials: "same-origin", headers: opts.body ? { "Content-Type": "application/json" } : {} });
  let data = {}; try { data = await res.json(); } catch (e) {}
  if (res.status === 401 && !path.startsWith("/api/login")) { showLogin("انتهت الجلسة، ادخل تاني."); throw new Error("login"); }
  if (!res.ok) { const e = new Error(data.error || data.message || res.status); e.status = res.status; e.data = data; throw e; }
  return data;
}
const post = (path, body) => api(path, { method: "POST", body: JSON.stringify(body) });
const D = (a, params) => api("/api/data?a=" + a + (params ? "&" + new URLSearchParams(params) : ""));
const DP = (a, body) => post("/api/data?a=" + a, body);
const ERR = { bad_transition: "الانتقال ده مش مسموح من الحالة الحالية", reason_required: "اكتب سبب الإلغاء", out_of_stock: "المخزون مش كفاية", no_permission: "مالكش صلاحية للإجراء ده", owner_only: "للمالك بس", code_exists: "الكود ده مستخدم في منتج تاني", negative_stock: "الرصيد مش هينفع يبقى بالسالب", short: "الباسورد لازم يكون 10 حروف على الأقل", long: "الباسورد لازم يكون 64 حرف بحد أقصى", weak: "الباسورد ضعيف أو شائع أو فيه الإيميل — اختار باسورد أقوى", not_ready: "شروط التفعيل لسه مكملتش", db_unavailable: "قاعدة البيانات مش متاحة دلوقتي — جرب تاني بعد شوية", db_env_mismatch: "قاعدة البيانات دي تبع بيئة تانية (حماية من خلط التجربة بالإنتاج)", too_many: "محاولات كتير، استنى شوية", email: "الإيميل مش صحيح", role_in_use: "الدور ده عليه مستخدمين", only_cancelled_with_reason: "الحذف للطلبات الملغية بس، ومع سبب" };
const errMsg = (e) => ERR[e.message] || e.message;
function toast(m, bad) { const t = $("#toast"); t.textContent = m; t.className = "toast" + (bad ? " bad" : ""); t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3800); }
function csvDownload(name, rows) {
  const csv = "\ufeff" + rows.map((r) => r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = name + "-" + iso(new Date()) + ".csv"; a.click();
}
function jsonDownload(name, obj) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 1)], { type: "application/json" })); a.download = name + "-" + iso(new Date()) + ".json"; a.click(); }
function parseCsv(text) {
  const rows = []; let row = [], cur = "", q = false;
  text = text.replace(/^\ufeff/, "");
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { row.push(cur); cur = ""; } else if (ch === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; } else if (ch !== "\r") cur += ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}

/* ---------- dialog ---------- */
function dialog(html, wide) {
  const old = $("#dlgBox"), box = old.cloneNode(false); old.replaceWith(box); box.innerHTML = html; box.style.width = wide ? "min(1000px,100%)" : "";
  $("#dlg").hidden = false; return box;
}
const closeDlg = () => { $("#dlg").hidden = true; $("#dlgBox").innerHTML = ""; };
$("#dlg").addEventListener("click", (e) => { if (e.target.id === "dlg" || e.target.closest("[data-x]")) closeDlg(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!$("#dlg").hidden) closeDlg(); else if (!$("#editor").hidden) $("#editor").hidden = true; } });
function ask(title, label, okText) {
  return new Promise((res) => {
    dialog('<div class="modal-head"><h2>' + esc(title) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="field"><label>' + esc(label) + '</label><input id="askIn"></div></div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="askOk">' + esc(okText || "تمام") + "</button></div></div>");
    $("#askIn").focus(); $("#askOk").onclick = () => { const v = $("#askIn").value.trim(); closeDlg(); res(v || null); };
  });
}

/* ---- 10-content.js ---- */

  async function gh(path, opts = {}) {
    const res = await fetch("/api/gh?p=" + encodeURIComponent(path), {
      ...opts, credentials: "same-origin",
      headers: opts.body ? { "Content-Type": "application/json" } : {}
    });
    if (!res.ok) {
      let msg = res.status + ""; try { msg = (await res.json()).message || msg; } catch (e) {}
      const err = new Error(msg); err.status = res.status; throw err;
    }
    return res.status === 204 ? null : res.json();
  }
  const b64ToText = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, "")), (c) => c.charCodeAt(0)));
  const textToB64 = (txt) => { const bytes = new TextEncoder().encode(txt); let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  async function readFile(path) {
    const f = await gh("/contents/" + encodeURI(path) + "?ref=" + BRANCH + "&t=" + Date.now());
    return b64ToText(f.content);
  }
  function parseData(txt) {
    const i = txt.indexOf("="); return JSON.parse(txt.slice(i + 1).trim().replace(/;\s*$/, ""));
  }
  // one commit with many files: files = [{path, b64}] ; deletes = [path]
  async function commit(message, files, deletes) {
    const ref = await gh("/git/ref/heads/" + BRANCH);
    const base = await gh("/git/commits/" + ref.object.sha);
    const tree = [];
    for (const f of files) {
      const blob = await gh("/git/blobs", { method: "POST", body: JSON.stringify({ content: f.b64, encoding: "base64" }) });
      tree.push({ path: f.path, mode: "100644", type: "blob", sha: blob.sha });
    }
    for (const d of deletes) tree.push({ path: d, mode: "100644", type: "blob", sha: null });
    const t = await gh("/git/trees", { method: "POST", body: JSON.stringify({ base_tree: base.tree.sha, tree }) });
    const c = await gh("/git/commits", { method: "POST", body: JSON.stringify({ message, tree: t.sha, parents: [ref.object.sha] }) });
    await gh("/git/refs/heads/" + BRANCH, { method: "PATCH", body: JSON.stringify({ sha: c.sha }) });
    return c.sha;
  }


/* ---------- content (config.js on GitHub) + static media ---------- */
let S = {}, S0 = "", P = [], contentErr = "";
let pending = {};          // path -> {b64, url}  صور جديدة مستنية تتنشر
const imgUrl = (path) => (pending[path] ? pending[path].url : /^https?:/.test(path) ? path : "/" + path);
const thumbOf = (path) => (/\.webp$/.test(path) && !/-t\.webp$/.test(path) ? path.replace(/\.webp$/, "-t.webp") : path);
const dirty = () => !!S0 && (JSON.stringify(S) !== S0 || Object.keys(pending).length > 0);
function markDirty() { $("#savebar").hidden = !dirty(); }
async function loadContent() {
  contentErr = "";
  if (!ME.github) { contentErr = "github"; return; }
  try { S = parseData(await readFile("config.js")); S0 = JSON.stringify(S); } catch (e) { contentErr = e.message || "load"; }
}
async function loadProducts() { if (!ME.db || !can("catalog:view") && !can("orders:edit")) return; try { P = (await D("products")).products; } catch (e) { P = []; } }
// نشر الملفات الثابتة: config.js + الصور الجديدة في commit واحد → Vercel بينشر مرة واحدة
async function publishStatic(msg, onlyImages) {
  const files = Object.keys(pending).map((p) => ({ path: p, b64: pending[p].b64 }));
  if (pending.__thumbs) delete pending.__thumbs;
  if (!onlyImages) files.push({ path: "config.js", b64: textToB64("// إعدادات المتجر — بتتعدل من SHAM STUDIO (/admin)\nwindow.STORE = " + JSON.stringify(S, null, 1) + ";\n") });
  if (!files.length) return;
  await commit(msg + " — " + ME.user.name, files, []);
  Object.values(pending).forEach((x) => x.url && URL.revokeObjectURL(x.url));
  pending = {};
  if (!onlyImages) S0 = JSON.stringify(S);
}
$("#saveBtn").onclick = async () => {
  const btn = $("#saveBtn"); btn.disabled = true; $("#saveMsg").textContent = "جاري النشر…";
  try { await publishStatic("تعديل محتوى الموقع"); markDirty(); render(); toast("اتنشر ✓ الموقع هيتحدث خلال دقيقة تقريباً"); }
  catch (e) { toast(e.status === 403 ? "مالكش صلاحية تنشر" : "النشر ماتمش: " + e.message, true); }
  finally { btn.disabled = false; $("#saveMsg").textContent = "فيه تغييرات على تصميم الموقع لسه ماتنشرتش"; }
};
$("#discardBtn").onclick = () => { if (!confirm("هترجّع كل التغييرات اللي ماتنشرتش. متأكد؟")) return; S = JSON.parse(S0); pending = {}; markDirty(); render(); };

// ضغط الصور: WebP بجودة عالية لصفحة المنتج + نسخة صغيرة للكتالوج (JPEG لو المتصفح مابيدعمش WebP)
async function encode(img, maxW, maxH, quality) {
  const k = Math.min(1, maxW / img.width, maxH / img.height);
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, c.width, c.height);
  let blob = await new Promise((ok) => c.toBlob(ok, "image/webp", quality));
  if (!blob || blob.type !== "image/webp") blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", quality));
  return blob;
}
const blobB64 = (blob) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
async function processImage(file, base) {
  if (!/^image\//.test(file.type) || file.size > 25 * 1024 * 1024) throw new Error("ملف مش صورة أو أكبر من 25 ميجا");
  const url = URL.createObjectURL(file);
  const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
  URL.revokeObjectURL(url);
  // جودة بتتظبط عشان الصورة تبقى في حدود 150–350 KB من غير ما تبوّظ تفاصيل التطريز
  let q = 0.86, big = await encode(img, 1400, 1800, q);
  while (big.size > 360 * 1024 && q > 0.6) { q -= 0.06; big = await encode(img, 1400, 1800, q); }
  const thumb = await encode(img, 520, 680, 0.78);
  const ext = big.type === "image/webp" ? "webp" : "jpg";
  const path = "images/p/" + base + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + "." + ext;
  pending[path] = { b64: await blobB64(big), url: URL.createObjectURL(big), size: big.size };
  if (ext === "webp") pending[path.replace(/\.webp$/, "-t.webp")] = { b64: await blobB64(thumb), size: thumb.size };
  return path;
}

/* ---- 20-shell.js ---- */
let tab = "dashboard";
const VIEWS = {};
async function start() {
  try {
    const s = await fetch("/api/login", { credentials: "same-origin" });
    if (s.status === 503) return showLogin("لسه الإيميل والباسورد ماتظبطوش في إعدادات Vercel.");
    if (s.status !== 200) return showLogin();
    ME = await s.json(); BRANCH = ME.branch || "main";
    await Promise.all([loadContent(), loadProducts()]);
    $("#login").hidden = true; $("#app").hidden = false;
    $("#repoLink").href = "https://github.com/" + OWNER + "/" + REPO;
    $("#meEmail").textContent = ME.user.email;
    $("#roleBadge").textContent = ME.user.roleName + (ME.env && ME.env !== "production" ? " · " + (ME.env === "preview" ? "نسخة تجربة" : "تطوير") + " (" + BRANCH + ")" : "");
    const h = location.hash.slice(1).split("?")[0];
    if (NAV.some((n) => n.id === h && can(n.perm))) tab = h;
    if (!can((NAV.find((n) => n.id === tab) || {}).perm)) tab = NAV.find((n) => n.id && can(n.perm)).id;
    try { if (localStorage.getItem("sham_side_mini") === "1") $("#side").classList.add("mini"); } catch (e) {}
    drawNav(); render(); refreshBell();
    clearInterval(start.t); start.t = setInterval(() => { if (!document.hidden) refreshBell(); }, 120e3);
  } catch (e) { showLogin("حصلت مشكلة في الاتصال: " + e.message); }
}
function showLogin(msg) { $("#app").hidden = true; $("#login").hidden = false; $("#loginErr").hidden = !msg; $("#loginErr").textContent = msg || ""; }
$("#loginForm").onsubmit = async (e) => {
  e.preventDefault();
  const email = $("#emailInput").value.trim(), password = $("#passInput").value;
  if (!email || !password) return;
  $("#loginBtn").disabled = true; $("#loginErr").hidden = true;
  try {
    const r = await fetch("/api/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (r.status === 200) { $("#passInput").value = ""; await start(); }
    else showLogin(r.status === 401 ? "الإيميل أو الباسورد غلط." : r.status === 429 ? "محاولات كتير على الحساب ده أو من الجهاز ده. استنى 15 دقيقة وجرب تاني." : r.status === 503 ? "لسه الإيميل والباسورد ماتظبطوش في إعدادات Vercel." : "حصلت مشكلة، جرب تاني.");
  } catch (err) { showLogin("مفيش اتصال، جرب تاني."); } finally { $("#loginBtn").disabled = false; }
};
$("#logoutBtn").onclick = () => { if (dirty() && !confirm("فيه تغييرات ماتنشرتش. تخرج برضه؟")) return; fetch("/api/login", { method: "DELETE", credentials: "same-origin" }).finally(() => { S0 = ""; ME = null; showLogin(); }); };
$("#refreshBtn").onclick = async () => { if (dirty() && !confirm("فيه تغييرات ماتنشرتش هتضيع. تحدّث برضه؟")) return; pending = {}; await Promise.all([loadContent(), loadProducts()]); render(); refreshBell(); toast("اتحدّث"); };
addEventListener("beforeunload", (e) => { if (dirty()) { e.preventDefault(); e.returnValue = ""; } });
$("#collapseBtn").onclick = () => { const m = $("#side").classList.toggle("mini"); try { localStorage.setItem("sham_side_mini", m ? "1" : "0"); } catch (e) {} };

function drawNav() {
  let html = "", pendingGrp = "";
  for (const n of NAV) {
    if (n.grp) { pendingGrp = n.grp; continue; }
    if (!can(n.perm)) continue;
    if (pendingGrp) { html += '<div class="grp">' + pendingGrp + "</div>"; pendingGrp = ""; }
    html += '<button data-tab="' + n.id + '" class="' + (n.id === tab ? "on" : "") + '" title="' + n.label + '">' + ICONS[n.id] + "<span>" + n.label + "</span>" + (n.id === "orders" ? '<span class="cnt" id="newCnt" hidden></span>' : "") + "</button>";
  }
  $("#tabs").innerHTML = html;
}
function goTab(id, params) { tab = id; history.replaceState(null, "", "#" + id + (params ? "?" + new URLSearchParams(params) : "")); drawNav(); render(); scrollTo(0, 0); }
const hashParams = () => new URLSearchParams(location.hash.split("?")[1] || "");
$("#tabs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; closeSide(); goTab(b.dataset.tab); };
const closeSide = () => { $("#side").classList.remove("open"); $("#scrimA").hidden = true; };
$("#burger").onclick = () => { $("#side").classList.add("open"); $("#scrimA").hidden = false; };
$("#scrimA").onclick = closeSide;
document.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); const [t, qs] = g.dataset.go.split("?"); goTab(t, qs ? Object.fromEntries(new URLSearchParams(qs)) : null); } });

function render() {
  const nav = NAV.find((n) => n.id === tab) || {};
  const crumb = '<div class="crumbs"><a href="#dashboard" data-go="dashboard">SHAM STUDIO</a> / ' + esc(nav.label || "") + "</div>";
  if (nav.db && !ME.db) { $("#view").innerHTML = crumb + setupDb(); return markDirty(); }
  if (nav.gh && contentErr) { $("#view").innerHTML = crumb + (contentErr === "github" ? setupGithub() : '<div class="alert">مقدرتش أحمّل محتوى الموقع: ' + esc(contentErr) + "</div>"); return markDirty(); }
  $("#view").onclick = null;
  const r = VIEWS[tab]();
  Promise.resolve(r).then(() => { const v = $("#view"); if (v && !v.querySelector(".crumbs")) v.insertAdjacentHTML("afterbegin", crumb); });
  markDirty();
}
function setupDb() {
  return '<div class="setup"><h3>محتاجين نوصّل قاعدة البيانات الأول</h3><p>الطلبات والمنتجات والمخزون والعملاء بيتخزنوا في Neon PostgreSQL (مجاني لحد 1 جيجا):</p><ol>' +
    "<li>افتح Vercel، وبعدين مشروع <b>sham-fashion</b>، وبعدين <b>Storage</b>، وبعدين <b>Create Database</b>، واختار <b>Neon</b>، والخطة <b>Free</b>.</li>" +
    "<li>اربطها بالمشروع وعلّم على <b>Production</b> و<b>Preview</b>. هيتضاف <code>DATABASE_URL</code> لوحده.</li>" +
    "<li>اعمل <b>Redeploy</b>، وارجع هنا ودوس تحديث. الجداول بتتعمل لوحدها، وبعدها انقل المنتجات من صفحة الاستهلاك والنسخ الاحتياطي.</li></ol></div>";
}
function setupGithub() {
  return '<div class="setup"><h3>محتاجين مفتاح GitHub عشان تنشر الصور وتصميم الموقع</h3><ol><li>افتح <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a>.</li>' +
    "<li>Only select repositories، وبعدين <b>sham-fashion</b>. وContents: <b>Read and write</b>.</li><li>حطه في Vercel باسم <code>GITHUB_TOKEN</code>، واعمل Redeploy.</li></ol></div>";
}

/* ---------- notifications + global search ---------- */
let ALERTS = null;
async function refreshBell() {
  if (!ME || !ME.db || !can("dashboard:view")) return;
  try {
    const d = await D("stats", { from: iso(new Date()), to: iso(new Date()) });
    ALERTS = d.alerts; const nNew = (d.byStatus.find((x) => x.k === "new") || {}).n || 0;
    const total = ALERTS.unconfirmed + ALERTS.late + ALERTS.failed + ALERTS.overdueCollections + ALERTS.pendingReviews + ALERTS.openReturns + ALERTS.lowStock + ALERTS.outOfStock + ALERTS.expiringCoupons;
    $("#bellCnt").textContent = total; $("#bellCnt").hidden = !total;
    const nb = $("#newCnt"); if (nb) { const all = await D("orders", { status: "new", limit: 1 }); nb.textContent = all.total; nb.hidden = !all.total; }
  } catch (e) {}
}
function alertList(a) {
  const L = [["unconfirmed", "طلبات مستنية تأكيد أكتر من يوم", "orders?status=new", "#1f5fa8"], ["late", "شحنات متأخرة أكتر من 7 أيام", "orders?status=shipped", "#a8650f"], ["failed", "توصيل فشل", "orders?status=failed", "#b4501d"],
    ["openReturns", "مرتجعات مفتوحة", "returns", "#7e3b3b"], ["overdueCollections", "تحصيلات متأخرة من شركة الشحن", "collections", "#b03a2e"], ["lowStock", "مقاسات قربت تخلص", "inventory?filter=low", "#a8650f"],
    ["outOfStock", "مقاسات خلصت", "inventory?filter=out", "#b03a2e"], ["pendingReviews", "تقييمات مستنية موافقة", "customers?sub=reviews", "#6a3fb5"], ["expiringCoupons", "كوبونات هتخلص خلال 3 أيام", "coupons", "#55606e"]];
  return L.filter(([k]) => a[k]).map(([k, l, go, c]) => '<a href="#" data-go="' + go + '" style="--c:' + c + '"><span>' + l + '</span><b class="pill">' + a[k] + "</b></a>").join("");
}
$("#bellBtn").onclick = () => {
  const html = ALERTS ? alertList(ALERTS) : "";
  dialog('<div class="modal-head"><h2>الإشعارات</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="alerts" style="grid-template-columns:1fr">' + (html || '<p class="muted">مفيش حاجة محتاجة انتباهك دلوقتي.</p>') + "</div></div>");
  $("#dlgBox").addEventListener("click", (e) => { if (e.target.closest("[data-go]")) closeDlg(); });
};
let gsT;
$("#gSearch").oninput = (e) => {
  clearTimeout(gsT); const q = e.target.value.trim(), box = $("#gResults");
  if (q.length < 2) { box.hidden = true; return; }
  gsT = setTimeout(async () => {
    let html = "";
    const qn = q.replace(/[أإآ]/g, "ا").replace(/ة/g, "ه");
    P.filter((p) => (p.name + " " + p.code + " " + p.id).replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").includes(qn)).slice(0, 6).forEach((p) => (html += '<a href="#" data-gp="' + esc(p.id) + '">📦 ' + esc(p.name) + (p.code ? " — كود " + esc(p.code) : "") + "</a>"));
    if (can("orders:view")) { try { const d = await D("orders", { q, limit: 6 }); d.orders.forEach((o) => (html += '<a href="#" data-go-order="' + o.id + '">🧾 #' + o.id + " — " + esc(o.customer.name || "") + " " + stBadge(o.status) + "</a>")); } catch (er) {} }
    box.innerHTML = html || '<a href="#">مفيش نتايج</a>'; box.hidden = false;
  }, 250);
};
$("#gResults").onclick = (e) => {
  const a = e.target.closest("a"); if (!a) return; e.preventDefault(); $("#gResults").hidden = true; $("#gSearch").value = "";
  if (a.dataset.goOrder) openOrder(a.dataset.goOrder);
  if (a.dataset.gp) { goTab("products"); setTimeout(() => openEditor(a.dataset.gp), 100); }
};
document.addEventListener("click", (e) => { if (!e.target.closest(".gsearch")) $("#gResults").hidden = true; });
const types = () => { const t = (S.categories || []).map((c) => c.type); return t.length ? t : [...new Set(P.map((p) => p.type).filter(Boolean))]; };
const label = (t) => ((S.categories || []).find((c) => c.type === t) || { label: t }).label;

/* ---- 30-dashboard.js ---- */
let dashRange = { p: "30" };
function periodDates(p, from, to) {
  const t = new Date(); t.setHours(0, 0, 0, 0); const d = (n) => new Date(t.getTime() - n * 864e5);
  const P = { today: [t, t], yesterday: [d(1), d(1)], "7": [d(6), t], "30": [d(29), t], month: [new Date(t.getFullYear(), t.getMonth(), 1), t],
    lastmonth: [new Date(t.getFullYear(), t.getMonth() - 1, 1), new Date(t.getFullYear(), t.getMonth(), 0)], quarter: [d(89), t], year: [new Date(t.getFullYear(), 0, 1), t] };
  if (p === "custom") return [from, to];
  return P[p].map(iso);
}
VIEWS.dashboard = async function () {
  const PL = { today: "اليوم", yesterday: "أمس", "7": "آخر 7 أيام", "30": "آخر 30 يوم", month: "الشهر الحالي", lastmonth: "الشهر السابق", quarter: "ربع سنوي", year: "سنوي", custom: "فترة مخصصة" };
  const [from, to] = periodDates(dashRange.p, dashRange.from, dashRange.to);
  $("#view").innerHTML = '<div class="page-head"><h1>لوحة المؤشرات</h1><div class="periods"><select id="per">' + Object.entries(PL).map(([k, v]) => '<option value="' + k + '"' + (k === dashRange.p ? " selected" : "") + ">" + v + "</option>").join("") + '</select><input type="date" id="pf" value="' + from + '"' + (dashRange.p === "custom" ? "" : " hidden") + '><input type="date" id="pt" value="' + to + '"' + (dashRange.p === "custom" ? "" : " hidden") + "></div></div><p class=\"muted\">جاري التحميل…</p>";
  const bindPer = () => { $("#per").onchange = (e) => { dashRange = { p: e.target.value, from, to }; VIEWS.dashboard(); }; ["pf", "pt"].forEach((id) => $("#" + id).onchange = () => { dashRange = { p: "custom", from: $("#pf").value, to: $("#pt").value }; VIEWS.dashboard(); }); };
  bindPer();
  let d; try { d = await D("stats", { from, to }); } catch (e) { $("#view").insertAdjacentHTML("beforeend", '<div class="alert">' + esc(errMsg(e)) + "</div>"); return; }
  if (tab !== "dashboard") return;
  const c = d.cur, pv = d.prev;
  const delta = (k) => { if (!pv[k] && !c[k]) return ""; if (!pv[k]) return '<span class="delta up">جديد</span>'; const x = Math.round(((c[k] - pv[k]) / pv[k]) * 100); return '<span class="delta ' + (x >= 0 ? "up" : "down") + '">' + (x >= 0 ? "▲ " : "▼ ") + Math.abs(x) + "% عن الفترة السابقة</span>"; };
  const kpi = (l, v, k, col, go) => '<div class="kpi' + (go ? " click" : "") + '" style="--c:' + col + '"' + (go ? ' data-go="' + go + '"' : "") + "><span>" + l + "</span><b>" + v + "</b>" + delta(k) + "</div>";
  const og = (s) => "orders?status=" + s + "&from=" + from + "&to=" + to;
  const bars = (rows, label, col, val) => { const mx = Math.max(1, ...rows.map((r) => r.n)); return '<div class="bars-h">' + (rows.length ? rows.map((r) => '<div class="row-b"><span>' + esc(label(r.k)) + '</span><div class="track" style="--c:' + col + '"><i style="width:' + (r.n / mx) * 100 + '%"></i></div><span class="num">' + r.n + (val ? '<br><small class="muted">' + money(r.v) + "</small>" : "") + "</span></div>").join("") : '<p class="muted">مفيش بيانات في الفترة دي.</p>') + "</div>"; };
  // chart: daily orders + delivered value
  const days = []; for (let t = new Date(from + "T00:00:00"); iso(t) <= to; t = new Date(t.getTime() + 864e5)) days.push(iso(t));
  const map = Object.fromEntries(d.series.map((s) => [s.d, s]));
  const W = 640, H = 170, bw = W / Math.max(days.length, 1), mx = Math.max(1, ...d.series.map((s) => s.orders));
  const svg = days.map((dd, i) => { const s = map[dd] || { orders: 0, value: 0 }; const h = (s.orders / mx) * (H - 26); return '<rect x="' + (i * bw + 1) + '" y="' + (H - 18 - h) + '" width="' + Math.max(bw - 2, 1) + '" height="' + h + '" rx="2" fill="#a87a58"><title>' + dd + ": " + s.orders + " طلب — " + money(Number(s.value)) + "</title></rect>"; }).join("") +
    days.map((dd, i) => (i % Math.ceil(days.length / 8) === 0 ? '<text class="lbl" x="' + (i * bw + bw / 2) + '" y="' + (H - 4) + '" text-anchor="middle">' + dd.slice(8) + "/" + dd.slice(5, 7) + "</text>" : "")).join("");
  const alerts = alertList(d.alerts);
  $("#view").innerHTML = $("#view").innerHTML.replace('<p class="muted">جاري التحميل…</p>', "") +
    '<div class="qa">' + [["orders:edit", "+ طلب يدوي", "manual"], ["catalog:edit", "+ منتج", "product"], ["marketing:edit", "+ كوبون", "coupon"], ["orders:view", "مراجعة الطلبات الجديدة", "neworders"], ["inventory:edit", "تسجيل مخزون", "stock"], ["content:edit", "تعديل البانر", "banner"], ["orders:export", "تقرير الفترة", "report"]].filter((x) => can(x[0])).map((x) => '<button data-qa="' + x[2] + '">' + x[1] + "</button>").join("") + "</div>" +
    (alerts ? '<div class="alerts">' + alerts + "</div>" : "") +
    '<div class="kpis">' + kpi("إجمالي الطلبات", c.orders, "orders", "#6a3fb5", og("all")) + kpi("طلبات جديدة", c.new, "new", "#1f5fa8", og("new")) + kpi("مؤكدة", c.confirmed, "confirmed", "#6a3fb5", og("confirmed")) + kpi("قيد التجهيز", c.preparing, "preparing", "#a8650f", og("preparing")) +
      kpi("مشحونة", c.shipped, "shipped", "#127481", og("shipped")) + kpi("مسلّمة", c.delivered, "delivered", "#237a46", og("delivered")) + kpi("ملغاة", c.cancelled, "cancelled", "#b03a2e", og("cancelled")) + kpi("مرتجعات", c.returned, "returned", "#7e3b3b", og("returned")) +
      kpi("العملاء", c.customers, "customers", "#093d66", "customers") + kpi("عملاء جدد / متكررين", c.newCustomers + " / " + c.repeatCustomers, "newCustomers", "#093d66") +
      kpi("قيمة الطلبات", money(c.value), "value", "#55606e") + kpi("مبيعات مسلّمة", money(c.delivered_value), "delivered_value", "#237a46") + kpi("صافي بعد المرتجعات", money(c.net), "net", "#237a46") +
      kpi("تم تحصيله", money(c.collected), "collected", "#a87a58", "collections") + kpi("مش متحصّل", money(c.uncollected), "uncollected", "#b03a2e", "collections") + kpi("متوسط الطلب", money(c.avg), "avg", "#a87a58") + kpi("قطع مباعة", c.pieces, "pieces", "#6a3fb5") + "</div>" +
    '<p class="muted">الأرباح مش ظاهرة لأن تكلفة القطع والمصاريف مش متسجلة. قيمة الطلب منفصلة عن التحصيل الفعلي والشحن والمرتجعات.</p>' +
    '<div class="panel chart"><h3>حركة الطلبات في الفترة</h3><svg viewBox="0 0 ' + W + " " + H + '">' + svg + "</svg></div>" +
    '<div class="grid-2"><div class="panel"><h3>حسب الحالة</h3>' + bars(d.byStatus, (k) => (STATUS[k] || { l: k }).l, "#6a3fb5") + '</div><div class="panel"><h3>حسب مصدر الطلب</h3>' + bars(d.byChannel, (k) => CHANNEL[k] || k, "#a87a58", true) + "</div></div>" +
    '<div class="grid-2"><div class="panel"><h3>الأكتر مبيعاً</h3><div class="top-list">' + (d.top.length ? d.top.map((t) => '<div class="top-item">' + (t.image ? '<img src="' + esc(imgUrl(thumbOf(t.image))) + '" alt="" onerror="this.src=\'/' + esc(t.image) + '\'">' : '<div class="ph"></div>') + "<span>" + esc(t.name) + '<br><small class="muted">' + money(Number(t.v)) + '</small></span><span class="pill">' + t.qty + " قطعة</span></div>").join("") : '<p class="muted">مفيش مبيعات في الفترة دي.</p>') + "</div></div>" +
      '<div class="panel"><h3>أكتر الأقسام مبيعاً</h3>' + bars(d.cats, (k) => k, "#127481", true) + "</div></div>" +
    '<div class="grid-2"><div class="panel"><h3>المبيعات حسب المحافظة</h3>' + bars(d.byGov.filter((x) => x.k), (k) => k, "#093d66", true) + '</div><div class="panel"><h3>أسباب الإلغاء والمرتجع</h3>' + bars(d.reasons.concat(d.retReasons.map((r) => ({ ...r, k: "مرتجع: " + r.k }))), (k) => k, "#b03a2e") + "</div></div>" +
    '<div class="grid-2"><div class="panel"><h3>حالة المخزون</h3><div class="lrow"><span>مقاسات متابَعة</span><span class="pill">' + d.inv.tracked + '</span></div><div class="lrow"><span>مش متابَعة (لسه من غير جرد)</span><span class="pill">' + d.inv.untracked + '</span></div><div class="lrow"><span>قربت تخلص</span><span class="pill">' + d.inv.low + '</span></div><div class="lrow"><span>خلصت</span><span class="pill">' + d.inv.out + "</span></div></div>" +
      '<div class="panel"><h3>آخر الطلبات</h3>' + (d.recent.length ? d.recent.map((o) => '<div class="lrow" data-order="' + o.id + '" style="cursor:pointer"><span><b class="ltr">#' + o.id + "</b> · " + esc(o.name || "—") + ' <span class="muted">' + dt(o.created) + "</span></span>" + stBadge(o.status) + "</div>").join("") : '<p class="muted">لسه مفيش طلبات.</p>') + "</div></div>";
  bindPer();
  $("#view").onclick = (e) => {
    const o = e.target.closest("[data-order]"); if (o) openOrder(o.dataset.order);
    const q = e.target.closest("[data-qa]"); if (!q) return;
    const k = q.dataset.qa;
    if (k === "manual") manualOrder(); else if (k === "product") { goTab("products"); setTimeout(() => openEditor(null), 50); } else if (k === "coupon") { goTab("coupons"); setTimeout(() => couponDlg({ type: "percent", value: 10, active: true }), 300); }
    else if (k === "neworders") goTab("orders", { status: "new" }); else if (k === "stock") goTab("inventory"); else if (k === "banner") goTab("home"); else if (k === "report") exportOrders({ from, to });
  };
};

/* ---- 40-orders.js ---- */
let FLOW = null, OF = { status: "all", channel: "", gov: "", q: "", from: "", to: "", offset: 0 }, OLIST = [], OSEL = new Set();
async function flow() { if (!FLOW) FLOW = (await D("meta")).flow; return FLOW; }
VIEWS.orders = async function () {
  const hp = hashParams(); ["status", "from", "to", "channel"].forEach((k) => { if (hp.get(k)) OF[k] = hp.get(k); }); if (hp.toString()) history.replaceState(null, "", "#orders");
  await flow();
  $("#view").innerHTML = '<div class="page-head"><h1>الطلبات</h1></div><p class="muted">جاري التحميل…</p>';
  let d; try { d = await D("orders", { ...OF, limit: 50 }); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "orders") return;
  OLIST = d.orders; OSEL.clear();
  const all = Object.values(d.counts).reduce((s, x) => s + x, 0);
  const govs = (S.governorates || []).map((g) => g.name);
  $("#view").innerHTML = '<div class="page-head"><h1>الطلبات <span class="muted">(' + d.total + ')</span></h1><div class="acts">' +
    (can("orders:export") ? '<button class="btn btn-light" id="oExp">تصدير Excel</button><button class="btn btn-light" id="oCourier">ملف شركة الشحن</button>' : "") + (can("orders:edit") ? '<button class="btn btn-dark" id="oManual">+ طلب يدوي</button>' : "") + "</div></div>" +
    '<div class="chips"><button class="chip' + (OF.status === "all" ? " on" : "") + '" data-f="all">الكل<b>' + all + "</b></button>" + Object.keys(STATUS).map((s) => '<button class="chip' + (OF.status === s ? " on" : "") + '" data-f="' + s + '">' + STATUS[s].l + "<b>" + (d.counts[s] || 0) + "</b></button>").join("") + "</div>" +
    '<div class="toolbar"><input id="oQ" placeholder="رقم الطلب أو الموبايل أو الاسم" value="' + esc(OF.q) + '"><select id="oCh"><option value="">كل المصادر</option>' + Object.entries(CHANNEL).map(([k, v]) => '<option value="' + k + '"' + (OF.channel === k ? " selected" : "") + ">" + v + "</option>").join("") + "</select>" +
    '<select id="oGov"><option value="">كل المحافظات</option>' + govs.map((g) => "<option" + (OF.gov === g ? " selected" : "") + ">" + esc(g) + "</option>").join("") + '</select><input type="date" id="oFrom" value="' + OF.from + '" title="من"><input type="date" id="oTo" value="' + OF.to + '" title="لحد"></div>' +
    '<div class="sel-bar" id="selBar" hidden><b id="selN"></b> طلب متحدد: <select id="bulkSt"><option value="">غيّر الحالة إلى…</option>' + Object.entries(STATUS).map(([k, v]) => '<option value="' + k + '">' + v.l + "</option>").join("") + '</select><button class="btn btn-dark" id="bulkGo">تطبيق</button><button class="btn btn-light" id="bulkPrint">طباعة أوراق التجهيز</button><button class="btn btn-light" id="bulkLabel">طباعة ملصقات الشحن</button></div>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th><input type="checkbox" id="selAll"></th><th>رقم</th><th>التاريخ</th><th>العميلة</th><th>المحافظة</th><th>القطع</th><th class="num">الإجمالي</th><th>الدفع</th><th>المصدر</th><th>الحالة</th></tr></thead><tbody>' +
    (OLIST.length ? OLIST.map((o) => '<tr class="click" data-order="' + o.id + '"><td><input type="checkbox" data-sel="' + o.id + '"></td><td class="ltr"><b>#' + o.id + "</b>" + (o.waOpenedAt ? ' <span title="العميلة فتحت الواتساب">💬</span>' : "") + "</td><td>" + dt(o.created) + "</td><td>" + esc(o.customer.name || "—") + '<br><span class="muted ltr">' + esc(o.customer.phone || "") + "</span></td><td>" + esc(o.customer.gov || "—") + "</td><td>" + o.items.reduce((s, l) => s + l.qty, 0) + '</td><td class="num">' + money(o.total) + (o.hasAsk ? '<br><span class="muted">+ سعر يتأكد</span>' : "") + "</td><td>" + esc(o.pay || "—") + "</td><td>" + (CHANNEL[o.channel] || o.channel) + "</td><td>" + stBadge(o.status) + "</td></tr>").join("")
      : '<tr><td colspan="10" class="muted" style="text-align:center;padding:30px">مفيش طلبات بالفلاتر دي.</td></tr>') + "</tbody></table></div>" +
    '<div class="pager">' + (OF.offset > 0 ? '<button class="btn btn-light" id="pPrev">السابق</button>' : "") + '<span class="muted">' + (d.total ? OF.offset + 1 + "–" + Math.min(OF.offset + 50, d.total) + " من " + d.total : "") + "</span>" + (OF.offset + 50 < d.total ? '<button class="btn btn-light" id="pNext">التالي</button>' : "") + "</div>";
  const re = () => { OF.offset = 0; VIEWS.orders(); };
  $$(".chip").forEach((b) => (b.onclick = () => { OF.status = b.dataset.f; re(); }));
  let t; $("#oQ").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { OF.q = e.target.value.trim(); re(); }, 400); };
  $("#oCh").onchange = (e) => { OF.channel = e.target.value; re(); }; $("#oGov").onchange = (e) => { OF.gov = e.target.value; re(); };
  $("#oFrom").onchange = (e) => { OF.from = e.target.value; re(); }; $("#oTo").onchange = (e) => { OF.to = e.target.value; re(); };
  if ($("#pPrev")) $("#pPrev").onclick = () => { OF.offset -= 50; VIEWS.orders(); }; if ($("#pNext")) $("#pNext").onclick = () => { OF.offset += 50; VIEWS.orders(); };
  const selUpd = () => { $("#selBar").hidden = !OSEL.size; $("#selN").textContent = OSEL.size; };
  $(".tbl tbody").onclick = (e) => { const cb = e.target.closest("[data-sel]"); if (cb) { cb.checked ? OSEL.add(cb.dataset.sel) : OSEL.delete(cb.dataset.sel); selUpd(); return; } const r = e.target.closest("[data-order]"); if (r) openOrder(r.dataset.order); };
  $("#selAll").onchange = (e) => { $$("[data-sel]").forEach((c) => { c.checked = e.target.checked; e.target.checked ? OSEL.add(c.dataset.sel) : OSEL.delete(c.dataset.sel); }); selUpd(); };
  $("#bulkGo").onclick = async () => {
    const st = $("#bulkSt").value; if (!st) return;
    let reason = ""; if (st === "cancelled") { reason = await ask("سبب الإلغاء", "السبب"); if (!reason) return; }
    if (!confirm("تغيير حالة " + OSEL.size + " طلب إلى \"" + STATUS[st].l + "\"؟ الطلبات اللي الانتقال فيها مش مسموح هتتساب.")) return;
    try { const r = await DP("orders_bulk", { ids: [...OSEL], status: st, reason }); const okN = r.results.filter((x) => x.ok).length; toast(okN + " اتغيّرت" + (okN < r.results.length ? " — " + (r.results.length - okN) + " مش مسموح" : "")); VIEWS.orders(); refreshBell(); }
    catch (e) { toast(errMsg(e), true); }
  };
  $("#bulkPrint").onclick = () => printDocs(OLIST.filter((o) => OSEL.has(o.id)), "picking");
  $("#bulkLabel").onclick = () => printDocs(OLIST.filter((o) => OSEL.has(o.id)), "label");
  if ($("#oExp")) $("#oExp").onclick = () => exportOrders(OF);
  if ($("#oCourier")) $("#oCourier").onclick = () => exportOrders(OF, true);
  if ($("#oManual")) $("#oManual").onclick = manualOrder;
};
async function exportOrders(filters, courier) {
  try {
    const d = await D("orders_export", { ...filters, status: filters.status || "all" });
    if (courier) {
      csvDownload("sham-courier", [["رقم الطلب", "اسم المستلم", "الموبايل", "المحافظة", "العنوان", "عدد القطع", "المحتوى", "مبلغ التحصيل", "ملاحظات"]].concat(d.orders.filter((o) => ["confirmed", "preparing", "ready"].includes(o.status)).map((o) =>
        [o.id, o.customer.name, o.customer.phone, o.customer.gov, o.customer.addr, o.items.reduce((s, l) => s + l.qty, 0), o.items.map((l) => l.name + " " + [l.color, l.size].filter(Boolean).join("/") + " ×" + l.qty).join(" | "), o.cod || 0, o.customer.notes || ""])));
      return;
    }
    csvDownload("sham-orders", [["رقم الطلب", "التاريخ", "الحالة", "المصدر", "الاسم", "الموبايل", "المحافظة", "العنوان", "الدفع", "SKU", "القطع", "المجموع", "الخصم", "الكوبون", "الشحن", "الإجمالي", "مطلوب تحصيله", "تم تحصيله", "تم توريده", "شركة الشحن", "رقم الشحنة", "سبب الإلغاء"]].concat(d.orders.map((o) =>
      [o.id, new Date(o.created).toLocaleString("en-GB"), STATUS[o.status].l, CHANNEL[o.channel] || o.channel, o.customer.name, o.customer.phone, o.customer.gov, o.customer.addr, o.pay, o.items.map((l) => l.sku).join(" | "),
        o.items.map((l) => l.name + (l.code ? " (" + l.code + ")" : "") + " " + [l.color, l.size].filter(Boolean).join("/") + " ×" + l.qty).join(" | "), o.sub, o.discount, o.coupon || "", o.shipping ?? "", o.total, o.cod, o.collected, o.remitted, o.company || "", o.tracking || "", o.cancelReason || ""])));
  } catch (e) { toast(errMsg(e), true); }
}
const waTo = (phone, text) => "https://wa.me/2" + String(phone || "").replace(/^\+?2?/, "") + "?text=" + encodeURIComponent(text);
function waTemplate(o) {
  const nm = (o.customer.name || "").split(" ")[0], tot = money(o.total) + (o.hasAsk ? " + قطع سعرها هيتأكد" : "");
  const T = { new: "استلمنا طلبك رقم #" + o.id + " من شام فاشون، وهنأكده معاكي حالاً.", pending: "طلبك رقم #" + o.id + " محتاج تأكيد منك. ممكن تأكدي العنوان والمقاس؟", confirmed: "طلبك رقم #" + o.id + " من شام فاشون اتأكد. الإجمالي " + tot + ".",
    preparing: "طلبك رقم #" + o.id + " بيتجهز دلوقتي.", ready: "طلبك رقم #" + o.id + " جاهز وهيتسلم لشركة الشحن قريب.", shipped: "طلبك رقم #" + o.id + " اتسلم لشركة الشحن" + (o.company ? " (" + o.company + ")" : "") + (o.tracking ? "، رقم الشحنة " + o.tracking : "") + ".",
    transit: "طلبك رقم #" + o.id + " في الطريق ليكي. خلي موبايلك جنبك عشان المندوب.", delivered: "نتمنى الطلب يكون عجبك. يسعدنا تكتبي رأيك في الموديل على الموقع.", failed: "المندوب ماقدرش يوصلك لطلب #" + o.id + ". تحبي نعيد الشحن إمتى؟",
    cancelled: "طلبك رقم #" + o.id + " اتلغى. لو حابة تطلبي تاني إحنا موجودين.", returned: "استلمنا المرتجع الخاص بطلب #" + o.id + ".", exchange: "استلمنا طلب الاستبدال لطلب #" + o.id + "، وهنرتب معاكي." };
  return "أهلاً " + nm + "، " + (T[o.status] || T.new);
}
async function openOrder(id) {
  let o; try { o = (await D("order", { id })).order; await flow(); } catch (e) { return toast(errMsg(e), true); }
  const ed = can("orders:edit"), companies = S.shippingCompanies || [], next = FLOW[o.status] || [];
  const box = dialog('<div class="modal-head"><h2>طلب <span class="ltr">#' + o.id + "</span> " + stBadge(o.status) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<p class="muted">' + dt(o.created) + " · المصدر: " + (CHANNEL[o.channel] || o.channel) + (o.coupon ? " · كوبون " + esc(o.coupon) : "") + (o.waOpenedAt ? " · العميلة فتحت الواتساب " + dt(o.waOpenedAt) : " · العميلة ماافتحتش الواتساب لسه") + " · المخزون: " + ({ none: "مش متابَع", held: "محجوز", fixed: "محجوز (مؤكد)", deducted: "اتخصم", released: "الحجز اتفك", restocked: "رجع للمخزون" }[o.reservation] || o.reservation) + "</p>" +
    '<div class="grid-2"><div class="panel" style="margin:0"><h3>العميلة</h3><div class="field"><label>الاسم</label><input id="oName" value="' + esc(o.customer.name) + '"></div><div class="field"><label>الموبايل</label><input id="oPhone" dir="ltr" value="' + esc(o.customer.phone) + '"></div>' +
      '<div class="grid2"><div class="field"><label>المحافظة</label><input id="oGov" value="' + esc(o.customer.gov) + '"></div><div class="field"><label>الدفع</label><input id="oPay" value="' + esc(o.customer.pay) + '"></div></div><div class="field"><label>العنوان</label><textarea id="oAddr" rows="2">' + esc(o.customer.addr) + "</textarea></div>" +
      (o.customer.notes ? "<p><b>ملاحظات العميلة:</b> " + esc(o.customer.notes) + "</p>" : "") + "</div>" +
    '<div class="panel" style="margin:0"><h3>الحالة والشحن</h3><div class="field"><label>الحالة</label><select id="oStatus"><option value="' + o.status + '">' + STATUS[o.status].l + " (الحالية)</option>" + next.map((k) => '<option value="' + k + '">← ' + STATUS[k].l + "</option>").join("") + "</select></div>" +
      '<div class="field" id="reasonBox" hidden><label>السبب</label><input id="oReason" placeholder="مثلاً: العميلة اعتذرت، رقم غلط، المقاس…"></div>' +
      '<div class="grid2"><div class="field"><label>شركة الشحن</label><select id="oCompany"><option value="">—</option>' + companies.map((c) => "<option" + (c.name === o.company ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") + (o.company && !companies.some((c) => c.name === o.company) ? "<option selected>" + esc(o.company) + "</option>" : "") + '</select></div><div class="field"><label>رقم الشحنة</label><input id="oTrack" dir="ltr" value="' + esc(o.tracking || "") + '"></div></div>' +
      '<div class="field"><label>ملاحظة داخلية</label><textarea id="oNote" rows="2">' + esc(o.note || "") + "</textarea></div>" +
      '<ul class="timeline">' + o.history.map((h) => "<li>" + (STATUS[h.status] || { l: h.status }).l + ' <span class="muted">' + dt(h.at) + " · " + esc(h.by) + (h.note ? " · " + esc(h.note) : "") + "</span></li>").join("") + "</ul></div></div>" +
    '<h3 style="margin-top:16px">القطع</h3><div class="ord-items">' + o.items.map((l, i) => '<div class="ord-item">' + (l.image ? '<img src="' + esc(imgUrl(thumbOf(l.image))) + '" alt="" onerror="this.src=\'/' + esc(l.image) + '\'">' : '<div class="ph"></div>') + "<div><b>" + esc(l.name) + "</b>" + (l.code ? ' <span class="muted">كود ' + esc(l.code) + "</span>" : "") + '<div class="muted">' + [l.color, l.size, l.age && "سن " + l.age, "عدد " + l.qty].filter(Boolean).map(esc).join(" · ") + '</div><div class="muted ltr" style="font-size:11px">' + esc(l.sku || "") + '</div></div><div><input type="number" min="0" data-price="' + i + '" value="' + (l.price ?? "") + '" placeholder="السعر"' + (ed ? "" : " disabled") + '><span class="muted"> للقطعة</span></div></div>').join("") + "</div>" +
    '<div class="grid-2"><div class="panel" style="margin:0"><h3>التحصيل</h3><div class="grid2"><div class="field"><label>مطلوب تحصيله (COD)</label><input id="oCod" type="number" min="0" value="' + o.cod + '"></div><div class="field"><label>مصاريف شركة الشحن</label><input id="oCFee" type="number" min="0" value="' + o.courierFee + '"></div></div><p class="muted">تم تحصيله: ' + money(o.collected) + " · تم توريده: " + money(o.remitted) + "</p></div>" +
    '<div class="sum"><div><span>المجموع</span><span id="sSub"></span></div><div><span>الخصم</span><input id="oDisc" type="number" min="0" value="' + (o.discount || 0) + '" style="width:110px"></div><div><span>الشحن</span><input id="oShip" type="number" min="0" value="' + (o.shipping ?? "") + '" placeholder="يتأكد" style="width:110px"></div><div class="t"><span>الإجمالي</span><span id="sTot"></span></div></div></div>' +
    '</div><div class="modal-foot"><div>' + (isOwner() && o.status === "cancelled" ? '<button class="btn btn-danger" id="oDel">حذف</button>' : "") + '<button class="btn btn-light" id="oPrint">فاتورة</button><button class="btn btn-light" id="oPick">ورقة تجهيز</button><button class="btn btn-light" id="oLabel">ملصق شحنة</button>' + (can("returns:edit") && ["delivered", "exchange"].includes(o.status) ? '<button class="btn btn-light" id="oRet">مرتجع/استبدال</button>' : "") + '</div><div><a class="btn wa-btn" id="oWa" target="_blank" rel="noopener">واتساب للعميلة</a>' + (ed ? '<button class="btn btn-dark" id="oSave">حفظ</button>' : "") + "</div></div>", true);
  if (!ed) $$("input,select,textarea", box).forEach((el) => (el.disabled = true));
  const calc = () => {
    const prices = $$("[data-price]", box).map((el) => (el.value === "" ? null : Number(el.value)));
    const sub = o.items.reduce((s, l, i) => s + (prices[i] || 0) * l.qty, 0), disc = Number($("#oDisc").value) || 0, ship = $("#oShip").value === "" ? 0 : Number($("#oShip").value);
    $("#sSub").textContent = money(sub); $("#sTot").textContent = money(sub - disc + ship) + (prices.some((p) => p == null) ? " + سعر يتأكد" : "");
    $("#reasonBox").hidden = !["cancelled", "failed", "returned", "exchange"].includes($("#oStatus").value);
    $("#oWa").href = waTo($("#oPhone").value, waTemplate({ ...o, status: $("#oStatus").value, company: $("#oCompany").value, tracking: $("#oTrack").value, total: sub - disc + ship, hasAsk: prices.some((p) => p == null), customer: { ...o.customer, name: $("#oName").value } }));
  };
  box.addEventListener("input", calc); box.addEventListener("change", calc); calc();
  if ($("#oSave")) $("#oSave").onclick = async () => {
    const st = $("#oStatus").value;
    if (st === "cancelled" && !$("#oReason").value.trim()) return toast("اكتب سبب الإلغاء", true);
    const btn = $("#oSave"); btn.disabled = true;
    try {
      await DP("order", { id: o.id, status: st, reason: $("#oReason").value, company: $("#oCompany").value, tracking: $("#oTrack").value, note: $("#oNote").value, discount: $("#oDisc").value, shipping: $("#oShip").value, cod: $("#oCod").value, courierFee: $("#oCFee").value,
        prices: $$("[data-price]", box).map((el) => el.value), customer: { name: $("#oName").value, phone: $("#oPhone").value, gov: $("#oGov").value, addr: $("#oAddr").value, pay: $("#oPay").value, notes: o.customer.notes } });
      toast("اتحفظ ✓"); closeDlg(); if (tab === "orders" || tab === "dashboard") render(); refreshBell();
    } catch (e) { toast(errMsg(e), true); btn.disabled = false; }
  };
  $("#oPrint").onclick = () => printDocs([o], "invoice"); $("#oPick").onclick = () => printDocs([o], "picking"); $("#oLabel").onclick = () => printDocs([o], "label");
  if ($("#oRet")) $("#oRet").onclick = async () => { try { await DP("return", { orderId: o.id, type: "return", reason: "" }); closeDlg(); goTab("returns"); } catch (e) { toast(errMsg(e), true); } };
  if ($("#oDel")) $("#oDel").onclick = async () => { const r = await ask("حذف الطلب #" + o.id + " نهائياً", "سبب الحذف (هيتسجل في سجل النشاط)", "حذف"); if (!r) return; try { await api("/api/data?a=order&id=" + o.id + "&reason=" + encodeURIComponent(r), { method: "DELETE" }); toast("اتمسح"); render(); } catch (e) { toast(errMsg(e), true); } };
}
function printDocs(list, kind) {
  if (!list.length) return toast("اختار طلبات الأول", true);
  const w = window.open("", "_blank"); if (!w) return toast("المتصفح منع فتح نافذة الطباعة", true);
  const logo = location.origin + "/images/logo-navy.png", name = esc(S.name || "شام فاشون");
  const page = (o) => {
    const items = o.items.map((l) => "<tr><td>" + esc(l.name) + (l.code ? " — كود " + esc(l.code) : "") + "<br><small>" + [l.color, l.size, l.age && "سن " + l.age, l.sku].filter(Boolean).map(esc).join(" · ") + "</small></td><td>" + l.qty + "</td>" + (kind === "invoice" ? "<td>" + (l.price == null ? "يتأكد" : money(l.price)) + "</td><td>" + (l.price == null ? "—" : money(l.price * l.qty)) + "</td>" : "<td>☐</td>") + "</tr>").join("");
    if (kind === "label") return '<div class="label"><div class="lh"><img src="' + logo + '" height="40"><b>#' + o.id + '</b></div><p class="big">' + esc(o.customer.name) + '</p><p class="big ltr">' + esc(o.customer.phone) + "</p><p>" + esc(o.customer.gov) + " — " + esc(o.customer.addr) + "</p><p>القطع: " + o.items.reduce((s, l) => s + l.qty, 0) + "</p><p class=\"big\">التحصيل: " + money(o.cod || 0) + "</p>" + (o.company ? "<p>" + esc(o.company) + " " + esc(o.tracking || "") + "</p>" : "") + "</div>";
    return '<section><div class="top"><div><h1>' + (kind === "invoice" ? "فاتورة" : "ورقة تجهيز") + " #" + o.id + "</h1><div>" + name + " — واتساب " + esc(S.phoneDisplay || "") + '</div></div><img src="' + logo + '" height="56"></div>' +
      "<p><b>التاريخ:</b> " + day(o.created) + "<br><b>العميلة:</b> " + esc(o.customer.name) + " — " + esc(o.customer.phone) + "<br><b>العنوان:</b> " + esc(o.customer.gov) + " — " + esc(o.customer.addr) + "<br><b>الدفع:</b> " + esc(o.customer.pay || o.pay || "") + "</p>" +
      "<table><thead><tr><th>الموديل</th><th>العدد</th>" + (kind === "invoice" ? "<th>السعر</th><th>الإجمالي</th>" : "<th>اتجهز</th>") + "</tr></thead><tbody>" + items + "</tbody></table>" +
      (kind === "invoice" ? '<div class="tot"><div><span>المجموع</span><span>' + money(o.sub) + "</span></div>" + (o.discount ? "<div><span>الخصم</span><span>− " + money(o.discount) + "</span></div>" : "") + "<div><span>الشحن</span><span>" + (o.shipping == null ? "يتأكد" : money(o.shipping)) + '</span></div><div class="big"><span>الإجمالي</span><span>' + money(o.total) + (o.hasAsk ? " + سعر يتأكد" : "") + "</span></div></div>" : (o.customer.notes ? "<p><b>ملاحظات:</b> " + esc(o.customer.notes) + "</p>" : "")) + "</section>";
  };
  w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>' + name + '</title><style>body{font-family:Tajawal,Arial,sans-serif;color:#1b1b1d;margin:0}section{padding:26px;page-break-after:always}h1{color:#093d66;margin:0}table{width:100%;border-collapse:collapse;margin:14px 0}td,th{border-bottom:1px solid #ddd;padding:7px;text-align:right}th{background:#f7f2ea}.top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #a87a58;padding-bottom:10px}.tot{max-width:280px;margin-inline-start:auto}.tot div{display:flex;justify-content:space-between;padding:3px 0}.big{font-weight:700;font-size:18px}.label{width:100mm;min-height:140mm;border:2px dashed #333;margin:8mm;padding:6mm;page-break-after:always;box-sizing:border-box}.label p{margin:6px 0}.lh{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #333;padding-bottom:6px}.lh b{font-size:24px}.ltr{direction:ltr;text-align:right}</style></head><body>' + list.map(page).join("") + "<script>onload=()=>print()<\/script></body></html>");
  w.document.close();
}
function manualOrder() {
  const govs = (S.governorates || []).map((g) => g.name), active = P.filter((p) => !p.archived);
  const opts = active.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.name) + (p.code ? " — " + esc(p.code) : "") + "</option>").join("");
  const idem = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  dialog('<div class="modal-head"><h2>طلب يدوي</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p class="muted">لطلب جالك على السوشيال أو التليفون أو في المحل. بيحجز المخزون وبيدخل في التقارير.</p>' +
    '<div class="grid2"><div class="field"><label>الاسم</label><input id="mName"></div><div class="field"><label>الموبايل</label><input id="mPhone" dir="ltr"></div>' +
    '<div class="field"><label>المحافظة</label><select id="mGov"><option value="">—</option>' + govs.map((g) => "<option>" + esc(g) + "</option>").join("") + '</select></div><div class="field"><label>المصدر</label><select id="mCh">' + Object.entries(CHANNEL).map(([k, v]) => '<option value="' + k + '"' + (k === "whatsapp" ? " selected" : "") + ">" + v + "</option>").join("") + "</select></div>" +
    '<div class="field"><label>طريقة الدفع</label><select id="mPay">' + (S.payment || []).map((p) => "<option>" + esc(p) + "</option>").join("") + '</select></div><div class="field"><label>العنوان</label><input id="mAddr"></div></div>' +
    '<h3>القطع</h3><div id="mItems" class="rows"></div><button class="btn btn-light add-row" id="mAdd">+ قطعة</button>' +
    '<div class="grid2"><div class="field"><label>الشحن</label><input id="mShip" type="number" min="0"></div><div class="field"><label>الخصم</label><input id="mDisc" type="number" min="0" value="0"></div></div>' +
    '</div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="mSave">تسجيل الطلب</button></div></div>');
  const addRow = () => { const d = document.createElement("div"); d.className = "row"; d.style.gridTemplateColumns = "2fr 1fr 1fr 70px 90px auto";
    d.innerHTML = '<select data-m="id"><option value="">اختار موديل</option>' + opts + '</select><select data-m="color"></select><select data-m="size"></select><input data-m="qty" type="number" min="1" value="1"><input data-m="price" type="number" min="0" placeholder="السعر"><button class="icon" type="button">✕</button>';
    $("button", d).onclick = () => d.remove();
    $('[data-m="id"]', d).onchange = (e) => { const p = P.find((x) => x.id === e.target.value); if (!p) return; if (p.price != null) $('[data-m="price"]', d).value = p.price;
      $('[data-m="color"]', d).innerHTML = (p.colors.length ? p.colors : [""]).map((c) => "<option>" + esc(c) + "</option>").join("");
      $('[data-m="size"]', d).innerHTML = (p.freeSize ? ["فري سايز"] : p.type === "أطفالي" ? [""] : S.sizes || [""]).map((s) => "<option>" + esc(s) + "</option>").join(""); };
    $("#mItems").appendChild(d); };
  addRow(); $("#mAdd").onclick = addRow;
  $("#mSave").onclick = async () => {
    const items = $$("#mItems .row").map((r) => { const g = (k) => $('[data-m="' + k + '"]', r).value; return { id: g("id"), color: g("color"), size: g("size"), qty: g("qty"), price: g("price") }; }).filter((l) => l.id);
    if (!items.length) return toast("اختار موديل واحد على الأقل", true);
    if (!/^01[0125]\d{8}$/.test($("#mPhone").value.replace(/[\s-]/g, ""))) return toast("اكتب رقم موبايل صحيح", true);
    try { const r = await DP("order", { idem, channel: $("#mCh").value, items, shipping: $("#mShip").value, discount: $("#mDisc").value, customer: { name: $("#mName").value, phone: $("#mPhone").value, gov: $("#mGov").value, addr: $("#mAddr").value, pay: $("#mPay").value } });
      closeDlg(); toast("الطلب #" + r.order.id + " اتسجل ✓"); if (tab === "orders") VIEWS.orders(); refreshBell(); }
    catch (e) { toast(errMsg(e), true); }
  };
}

/* ---- 41-returns.js ---- */
const RST = { requested: ["مطلوب", "#fff1dc", "#a8650f"], approved: ["متوافق عليه", "#efe8fb", "#6a3fb5"], received: ["اتستلم واتفحص", "#e3f4f6", "#127481"], closed: ["مقفول", "#dff3e6", "#237a46"], rejected: ["مرفوض", "#fbe1de", "#b03a2e"] };
const rBadge = (s) => '<span class="st" style="--bg:' + RST[s][1] + ";--fg:" + RST[s][2] + '">' + RST[s][0] + "</span>";
VIEWS.returns = async function () {
  let list = []; try { list = (await D("returns")).returns; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "returns") return;
  $("#view").innerHTML = '<div class="page-head"><h1>المرتجعات والاستبدال</h1></div><p class="muted">الطلب الأصلي مابيتمسحش. القطعة بترجع للمخزون بعد ما تتفحص وتتعلّم "صالحة للبيع" بس، وكل حركة بتتسجل.</p>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>رقم</th><th>الطلب</th><th>العميلة</th><th>النوع</th><th>القطع</th><th>السبب</th><th class="num">المبلغ المردود</th><th>الحالة</th></tr></thead><tbody>' +
    (list.length ? list.map((r) => '<tr class="click" data-r="' + r.id + '"><td>' + r.id + '</td><td class="ltr">#' + r.order_id + "</td><td>" + esc((r.customer || {}).name || "") + "</td><td>" + ({ return: "مرتجع", exchange: "استبدال", failed_delivery: "فشل توصيل" }[r.type] || r.type) + "</td><td>" + (r.items || []).reduce((s, i) => s + (Number(i.qty) || 1), 0) + "</td><td>" + esc(r.reason || "—") + '</td><td class="num">' + money(r.refund_amount) + "</td><td>" + rBadge(r.status) + "</td></tr>").join("")
      : '<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">مفيش مرتجعات. المرتجع بيتعمل من صفحة الطلب أو لما تتغير حالته لـ "مرتجع" أو "طلب استبدال".</td></tr>') + "</tbody></table></div>";
  $(".tbl tbody").onclick = (e) => { const tr = e.target.closest("[data-r]"); if (tr) returnDlg(list.find((x) => x.id === tr.dataset.r)); };
};
function returnDlg(r) {
  const NEXT = { requested: ["approved", "rejected"], approved: ["received", "rejected"], received: ["closed"], closed: [], rejected: [] }[r.status];
  const ed = can("returns:edit");
  dialog('<div class="modal-head"><h2>مرتجع ' + r.id + " — طلب #" + r.order_id + " " + rBadge(r.status) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<div class="ord-items">' + (r.items || []).map((i) => '<div class="ord-item" style="grid-template-columns:1fr 120px"><div><b>' + esc(i.name) + '</b><div class="muted">' + [i.color, i.size, "عدد " + i.qty].filter(Boolean).map(esc).join(" · ") + "</div></div><div>" + money(i.price) + "</div></div>").join("") + "</div>" +
    '<div class="grid2"><div class="field"><label>الحالة</label><select id="rSt"><option value="' + r.status + '">' + RST[r.status][0] + " (الحالية)</option>" + NEXT.map((s) => '<option value="' + s + '">← ' + RST[s][0] + "</option>").join("") + '</select></div><div class="field"><label>السبب</label><input id="rReason" value="' + esc(r.reason || "") + '"></div>' +
    '<div class="field"><label>حالة القطعة</label><select id="rCond">' + [["", "—"], ["good", "سليمة وصالحة للبيع"], ["damaged", "تالفة"], ["used", "مستعملة"]].map(([v, l]) => '<option value="' + v + '"' + (r.condition === v ? " selected" : "") + ">" + l + "</option>").join("") + '</select></div><div class="field"><label>طريقة رد المبلغ</label><input id="rMethod" value="' + esc(r.refund_method || "") + '" placeholder="كاش / إنستاباي / فودافون كاش / استبدال"></div>' +
    '<div class="field"><label>المبلغ المردود</label><input id="rAmt" type="number" min="0" value="' + (r.refund_amount || 0) + '"></div><div class="field"><label>فرق السعر (استبدال)</label><input id="rDiff" type="number" value="' + (r.price_diff || 0) + '"></div>' +
    '<div class="field"><label>تكلفة شحن المرتجع</label><input id="rShip" type="number" min="0" value="' + (r.shipping_cost || 0) + '"></div><div class="field"><label>ملاحظات</label><input id="rNote" value="' + esc(r.note || "") + '"></div></div>' +
    '<label class="checks"><input type="checkbox" id="rRestock"' + (r.restock ? " checked" : "") + (r.stock_done ? " disabled" : "") + "> رجّع القطع للمخزون لما تتستلم (لو سليمة)" + (r.stock_done ? " — اتنفذ" : "") + "</label>" +
    '<ul class="timeline">' + (r.history || []).map((h) => "<li>" + (RST[h.status] || [h.status])[0] + ' <span class="muted">' + dt(h.at) + " · " + esc(h.by) + "</span></li>").join("") + "</ul>" +
    '</div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إغلاق</button>' + (ed ? '<button class="btn btn-dark" id="rOk">حفظ</button>' : "") + "</div></div>", true);
  if ($("#rOk")) $("#rOk").onclick = async () => {
    try { await DP("return", { id: r.id, status: $("#rSt").value, reason: $("#rReason").value, condition: $("#rCond").value, refundMethod: $("#rMethod").value, refundAmount: $("#rAmt").value, priceDiff: $("#rDiff").value, shippingCost: $("#rShip").value, note: $("#rNote").value, restock: $("#rRestock").checked }); closeDlg(); toast("اتحفظ ✓"); VIEWS.returns(); }
    catch (e) { toast(errMsg(e), true); }
  };
}
VIEWS.collections = async function () {
  let d; try { d = await D("collections"); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "collections") return;
  const t = d.totals, ed = can("collections:edit"), sel = new Set();
  const kpi = (l, v, c) => '<div class="kpi" style="--c:' + c + '"><span>' + l + "</span><b>" + money(v) + "</b></div>";
  $("#view").innerHTML = '<div class="page-head"><h1>تحصيلات الدفع عند الاستلام</h1><div class="acts"><button class="btn btn-light" id="cExp">تصدير Excel</button></div></div>' +
    '<div class="kpis">' + kpi("مطلوب تحصيله (مع الشحن)", t.toCollect, "#a8650f") + kpi("اتحصّل من العملاء", t.collected, "#127481") + kpi("شركة الشحن ورّدته", t.remitted, "#237a46") + kpi("مصاريف الشحن والمرتجعات", t.fees, "#b03a2e") + kpi("صافي لسه مستحق للمتجر", t.due - t.fees, "#093d66") + "</div>" +
    (ed ? '<div class="sel-bar" id="cBar" hidden><b id="cN"></b> طلب: <button class="btn btn-dark" id="cRemit">علّمها اتورّدت (التحصيل − المصاريف)</button></div>' : "") +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th><input type="checkbox" id="cAll"></th><th>الطلب</th><th>الحالة</th><th>شركة الشحن</th><th class="num">مطلوب</th><th class="num">اتحصّل</th><th class="num">مصاريف</th><th class="num">اتورّد</th><th class="num">مستحق</th><th></th></tr></thead><tbody>' +
    (d.orders.length ? d.orders.map((o) => '<tr><td><input type="checkbox" data-c="' + o.id + '"></td><td class="ltr"><a href="#" data-order="' + o.id + '">#' + o.id + "</a></td><td>" + stBadge(o.status) + "</td><td>" + esc(o.company || "—") + '</td><td class="num">' + money(o.cod) + '</td><td class="num">' + money(o.collected) + '</td><td class="num">' + money(o.courierFee + o.returnFee) + '</td><td class="num">' + money(o.remitted) + '</td><td class="num"><b>' + money(o.collected - o.courierFee - o.returnFee - o.remitted) + "</b></td><td>" + (ed ? '<button class="icon" data-ce="' + o.id + '">✎</button>' : "") + "</td></tr>").join("")
      : '<tr><td colspan="10" class="muted" style="text-align:center;padding:30px">مفيش تحصيلات لسه. الطلبات بالدفع عند الاستلام بتظهر هنا أول ما تتشحن.</td></tr>') + "</tbody></table></div>";
  const upd = () => { if ($("#cBar")) { $("#cBar").hidden = !sel.size; $("#cN").textContent = sel.size; } };
  $("#view").onclick = async (e) => {
    const cb = e.target.closest("[data-c]"); if (cb) { cb.checked ? sel.add(cb.dataset.c) : sel.delete(cb.dataset.c); upd(); return; }
    const oa = e.target.closest("[data-order]"); if (oa) { e.preventDefault(); openOrder(oa.dataset.order); return; }
    const ce = e.target.closest("[data-ce]"); if (ce) { const o = d.orders.find((x) => x.id === ce.dataset.ce);
      dialog('<div class="modal-head"><h2>تحصيل طلب #' + o.id + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="grid2"><div class="field"><label>اتحصّل من العميلة</label><input id="kc" type="number" value="' + o.collected + '"></div><div class="field"><label>شركة الشحن ورّدت</label><input id="kr" type="number" value="' + o.remitted + '"></div><div class="field"><label>مصاريف الشحن</label><input id="kf" type="number" value="' + o.courierFee + '"></div><div class="field"><label>مصاريف المرتجع</label><input id="kx" type="number" value="' + o.returnFee + '"></div></div></div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="kOk">حفظ</button></div></div>');
      $("#kOk").onclick = async () => { try { await DP("collection", { ids: [o.id], collected: $("#kc").value, remitted: $("#kr").value, courierFee: $("#kf").value, returnFee: $("#kx").value }); closeDlg(); VIEWS.collections(); } catch (er) { toast(errMsg(er), true); } }; }
  };
  $("#cAll").onchange = (e) => { $$("[data-c]").forEach((c) => { c.checked = e.target.checked; e.target.checked ? sel.add(c.dataset.c) : sel.delete(c.dataset.c); }); upd(); };
  if ($("#cRemit")) $("#cRemit").onclick = async () => { if (!confirm("تعليم " + sel.size + " طلب إنهم اتورّدوا؟")) return; try { await DP("collection", { ids: [...sel], markRemitted: true }); toast("اتسجل ✓"); VIEWS.collections(); } catch (e) { toast(errMsg(e), true); } };
  $("#cExp").onclick = () => csvDownload("sham-collections", [["الطلب", "الحالة", "شركة الشحن", "رقم الشحنة", "مطلوب", "اتحصّل", "مصاريف شحن", "مصاريف مرتجع", "اتورّد", "مستحق"]].concat(d.orders.map((o) => [o.id, STATUS[o.status].l, o.company || "", o.tracking || "", o.cod, o.collected, o.courierFee, o.returnFee, o.remitted, o.collected - o.courierFee - o.returnFee - o.remitted])));
};

/* ---- 50-products.js ---- */
let PF = { q: "", type: "", state: "", sort: "sort", page: 0 }, PSEL = new Set(), STOCKSUM = {};
const completeness = (p) => { const checks = [p.name, p.code, p.type, p.price != null, (p.images || []).length, p.colors.length, p.note, (p.attrs || {}).material]; return Math.round((checks.filter(Boolean).length / checks.length) * 100); };
const norm = (s) => String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").toLowerCase();
VIEWS.products = async function () {
  await loadProducts();
  try { const inv = (await D("inventory")).variants; STOCKSUM = {}; inv.forEach((v) => { const s = STOCKSUM[v.productId] || (STOCKSUM[v.productId] = { tracked: 0, avail: 0, out: 0 }); if (v.tracked) { s.tracked++; s.avail += v.available; if (v.available <= 0) s.out++; } }); } catch (e) {}
  if (tab !== "products") return;
  if (!P.length) {
    $("#view").innerHTML = '<div class="page-head"><h1>المنتجات</h1></div><div class="setup"><h3>قاعدة البيانات لسه فاضية</h3><p>انقل الـ 96 موديل الحاليين من products.js بأكوادهم وأسعارهم وصورهم. العملية بتقارن العدد قبل وبعد، والملف الأصلي بيفضل زي ما هو.</p>' + (isOwner() ? '<button class="btn btn-dark" id="impStatic">نقل المنتجات الحالية لقاعدة البيانات</button>' : '<p class="muted">النقل للمالك بس.</p>') + "</div>";
    if ($("#impStatic")) $("#impStatic").onclick = async () => { try { const r = await DP("products_import", { source: "static" }); toast("اتنقل " + r.after + " من " + r.source + " منتج، و" + r.variants + " لون×مقاس"); VIEWS.products(); } catch (e) { toast(errMsg(e), true); } };
    return;
  }
  drawProducts();
};
function drawProducts() {
  const ed = can("catalog:edit");
  let list = P.filter((p) => (!PF.type || p.type === PF.type) && (!PF.q || norm(p.name + " " + p.code + " " + p.id + " " + p.note).includes(norm(PF.q))) &&
    (!PF.state || ({ nophoto: !(p.images || []).length, noprice: p.price == null, sold: p.soldOut, hidden: p.hidden && !p.archived, archived: p.archived, incomplete: completeness(p) < 75, discount: p.comparePrice > p.price, free: p.freeSize, live: !p.hidden && !p.archived })[PF.state]));
  if (PF.state !== "archived") list = list.filter((p) => !p.archived || PF.state === "archived");
  if (PF.sort !== "sort") list = list.slice().sort((a, b) => PF.sort === "price" ? (a.price ?? 1e9) - (b.price ?? 1e9) : PF.sort === "-price" ? (b.price ?? -1) - (a.price ?? -1) : PF.sort === "updated" ? new Date(b.updated) - new Date(a.updated) : PF.sort === "name" ? a.name.localeCompare(b.name, "ar") : completeness(a) - completeness(b));
  const per = 50, pages = Math.ceil(list.length / per); PF.page = Math.min(PF.page, Math.max(0, pages - 1));
  const shown = list.slice(PF.page * per, PF.page * per + per);
  $("#view").innerHTML = '<div class="page-head"><h1>المنتجات <span class="muted">(' + list.length + ")</span></h1><div class=\"acts\">" + (can("orders:export") || ed ? '<button class="btn btn-light" id="pExp">تصدير CSV</button>' : "") + (ed ? '<label class="btn btn-light">استيراد CSV<input type="file" id="pImp" accept=".csv" hidden></label><button class="btn btn-dark" id="addP">+ منتج</button>' : "") + "</div></div>" +
    '<div class="toolbar"><input id="pq" placeholder="بحث بالاسم أو الكود أو الوصف" value="' + esc(PF.q) + '"><select id="pType"><option value="">كل الأقسام</option>' + types().map((t) => "<option" + (t === PF.type ? " selected" : "") + ' value="' + esc(t) + '">' + esc(label(t)) + "</option>").join("") + "</select>" +
    '<select id="pState"><option value="">الكل</option>' + [["live", "منشور"], ["hidden", "مخفي"], ["archived", "مؤرشف"], ["nophoto", "من غير صور"], ["noprice", "من غير سعر"], ["incomplete", "بيانات ناقصة"], ["sold", "نفدت"], ["discount", "عليه خصم"], ["free", "فري سايز"]].map(([v, l]) => '<option value="' + v + '"' + (v === PF.state ? " selected" : "") + ">" + l + "</option>").join("") + "</select>" +
    '<select id="pSort">' + [["sort", "ترتيب الموقع"], ["updated", "آخر تعديل"], ["name", "الاسم"], ["price", "السعر ↑"], ["-price", "السعر ↓"], ["complete", "الأقل اكتمالاً"]].map(([v, l]) => '<option value="' + v + '"' + (v === PF.sort ? " selected" : "") + ">" + l + "</option>").join("") + "</select></div>" +
    (ed ? '<div class="sel-bar" id="pBar" hidden><b id="pN"></b> منتج: <select id="pOp"><option value="">إجراء جماعي…</option><option value="price_set">تحديد سعر</option><option value="price_pct">زيادة/تخفيض السعر %</option><option value="price_add">زيادة/تخفيض السعر بمبلغ</option><option value="compare_set">السعر قبل الخصم</option><option value="type">تغيير القسم</option><option value="show">نشر</option><option value="hide">إخفاء</option><option value="archive">أرشفة</option><option value="unarchive">إلغاء الأرشفة</option><option value="new_on">علامة جديد</option><option value="new_off">شيل علامة جديد</option><option value="sold_on">نفدت</option><option value="sold_off">متاحة</option><option value="free_on">فري سايز</option><option value="free_off">مقاسات عادية</option></select><button class="btn btn-dark" id="pGo">تطبيق</button></div>' : "") +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + (ed ? '<th><input type="checkbox" id="pAll"></th>' : "") + '<th></th><th>المنتج</th><th>ID</th><th>القسم</th><th class="num">السعر</th><th>المخزون</th><th>النشر</th><th>صور</th><th>اكتمال</th><th>آخر تعديل</th>' + (ed && PF.sort === "sort" ? "<th>ترتيب</th>" : "") + "</tr></thead><tbody>" +
    shown.map((p) => { const s = STOCKSUM[p.id]; return '<tr class="click" data-p="' + esc(p.id) + '">' + (ed ? '<td><input type="checkbox" data-sel="' + esc(p.id) + '"' + (PSEL.has(p.id) ? " checked" : "") + "></td>" : "") + "<td>" + ((p.images || [])[0] ? '<img src="' + esc(imgUrl(thumbOf(p.images[0]))) + '" onerror="this.onerror=null;this.src=\'' + esc(imgUrl(p.images[0])) + '\'" style="width:40px;height:52px;object-fit:cover;border-radius:5px" loading="lazy">' : '<div class="noimg" style="width:40px;height:52px;font-size:10px;display:grid;place-items:center;background:#efe6d8;border-radius:5px">—</div>') + "</td>" +
      "<td><b>" + esc(p.name) + "</b>" + (p.code ? '<br><span class="muted">كود ' + esc(p.code) + "</span>" : "") + (p.isNew ? ' <span class="bd">جديد</span>' : "") + (p.freeSize ? ' <span class="bd">فري سايز</span>' : "") + '</td><td class="ltr muted">' + esc(p.id) + "</td><td>" + esc(label(p.type)) + '</td><td class="num">' + (p.price == null ? '<span class="muted">على الواتساب</span>' : money(p.price)) + (p.comparePrice > p.price ? '<br><s class="muted">' + money(p.comparePrice) + "</s>" : "") + "</td>" +
      "<td>" + (p.soldOut ? '<span class="bd r">نفدت</span>' : s && s.tracked ? (s.out ? '<span class="bd r">' + s.out + " خلص</span> " : "") + '<span class="muted">' + s.avail + " قطعة</span>" : '<span class="muted">مش متابَع</span>') + "</td><td>" + (p.archived ? '<span class="bd">مؤرشف</span>' : p.hidden ? '<span class="bd r">مخفي</span>' : '<span class="bd g">منشور</span>') + "</td><td>" + (p.images || []).length + '</td><td><span class="complete"><i style="width:' + completeness(p) + '%"></i></span></td><td class="muted">' + day(p.updated) + "</td>" +
      (ed && PF.sort === "sort" ? '<td style="white-space:nowrap"><button class="icon" style="display:inline-grid" data-up="' + esc(p.id) + '">▲</button><button class="icon" style="display:inline-grid" data-down="' + esc(p.id) + '">▼</button></td>' : "") + "</tr>"; }).join("") + "</tbody></table></div>" +
    (pages > 1 ? '<div class="pager">' + Array.from({ length: pages }, (_, i) => '<button class="chip' + (i === PF.page ? " on" : "") + '" data-pg="' + i + '">' + (i + 1) + "</button>").join("") + "</div>" : "");
  const re = () => { PF.page = 0; drawProducts(); };
  let t; $("#pq").oninput = (e) => { clearTimeout(t); t = setTimeout(() => { PF.q = e.target.value.trim(); re(); const el = $("#pq"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); };
  $("#pType").onchange = (e) => { PF.type = e.target.value; re(); }; $("#pState").onchange = (e) => { PF.state = e.target.value; re(); }; $("#pSort").onchange = (e) => { PF.sort = e.target.value; re(); };
  const upd = () => { if ($("#pBar")) { $("#pBar").hidden = !PSEL.size; $("#pN").textContent = PSEL.size; } }; upd();
  $("#view").onclick = async (e) => {
    const pg = e.target.closest("[data-pg]"); if (pg) { PF.page = +pg.dataset.pg; drawProducts(); return; }
    const cb = e.target.closest("[data-sel]"); if (cb) { cb.checked ? PSEL.add(cb.dataset.sel) : PSEL.delete(cb.dataset.sel); upd(); return; }
    const mv = e.target.closest("[data-up],[data-down]"); if (mv) { const id = mv.dataset.up || mv.dataset.down, i = P.findIndex((x) => x.id === id), j = i + (mv.dataset.up ? -1 : 1); if (j < 0 || j >= P.length) return; [P[i], P[j]] = [P[j], P[i]]; drawProducts(); clearTimeout(drawProducts.t); drawProducts.t = setTimeout(() => DP("products_reorder", { ids: P.map((x) => x.id) }).then(() => toast("الترتيب اتحفظ")), 900); return; }
    const tr = e.target.closest("[data-p]"); if (tr && !e.target.closest("input,button")) openEditor(tr.dataset.p);
  };
  if ($("#pAll")) $("#pAll").onchange = (e) => { shown.forEach((p) => (e.target.checked ? PSEL.add(p.id) : PSEL.delete(p.id))); drawProducts(); };
  if ($("#pGo")) $("#pGo").onclick = async () => {
    const op = $("#pOp").value; if (!op) return;
    let value = null;
    if (["price_set", "price_pct", "price_add", "compare_set"].includes(op)) { value = await ask("القيمة", op === "price_pct" ? "النسبة (مثلاً 10 أو -15)" : "المبلغ بالجنيه (فاضي = من غير سعر)"); if (value === null && op !== "price_set" && op !== "compare_set") return; }
    if (op === "type") { value = await ask("القسم الجديد", "اكتب نوع القسم زي ما هو (مثلاً عباية)"); if (!value) return; }
    if (!confirm("تطبيق على " + PSEL.size + " منتج؟ التغيير هيتسجل في سجل النشاط.")) return;
    try { const r = await DP("products_bulk", { ids: [...PSEL], op, value }); toast("اتعدّل " + r.count + " منتج ✓ — ظاهر في الموقع خلال دقيقة"); PSEL.clear(); VIEWS.products(); } catch (er) { toast(errMsg(er), true); }
  };
  if ($("#addP")) $("#addP").onclick = () => openEditor(null);
  if ($("#pExp")) $("#pExp").onclick = () => csvDownload("sham-products", [["id", "code", "name", "type", "price", "comparePrice", "colors", "note", "images", "isNew", "soldOut", "hidden", "freeSize", "archived", "material", "embroidery", "occasion", "sort"]].concat(P.map((p, i) => [p.id, p.code, p.name, p.type, p.price ?? "", p.comparePrice ?? "", p.colors.join(" - "), p.note, (p.images || []).join(" | "), p.isNew ? 1 : 0, p.soldOut ? 1 : 0, p.hidden ? 1 : 0, p.freeSize ? 1 : 0, p.archived ? 1 : 0, (p.attrs || {}).material || "", (p.attrs || {}).embroidery || "", (p.attrs || {}).occasion || "", i])));
  if ($("#pImp")) $("#pImp").onchange = async (e) => { const f = e.target.files[0]; if (f) importPreview(await f.text()); e.target.value = ""; };
}
function importPreview(text) {
  const rows = parseCsv(text); if (rows.length < 2) return toast("الملف فاضي", true);
  const H = rows[0].map((h) => h.trim()), idx = (k) => H.indexOf(k);
  if (idx("id") < 0 || idx("name") < 0) return toast("الملف لازم يكون فيه عمود id وعمود name (صدّر الأول عشان تاخد الشكل)", true);
  const issues = [], codes = {}, out = [];
  rows.slice(1).forEach((r, i) => {
    const g = (k) => (idx(k) >= 0 ? (r[idx(k)] || "").trim() : undefined);
    const p = { id: g("id"), code: g("code"), name: g("name"), type: g("type"), price: g("price") === "" ? null : Number(g("price")), comparePrice: g("comparePrice") ? Number(g("comparePrice")) : null, colors: (g("colors") || "").split(/\s*-\s*/).filter(Boolean), note: g("note") || "", images: (g("images") || "").split(/\s*\|\s*/).filter(Boolean),
      isNew: g("isNew") === "1", soldOut: g("soldOut") === "1", hidden: g("hidden") === "1", freeSize: g("freeSize") === "1", attrs: { material: g("material") || "", embroidery: g("embroidery") || "", occasion: g("occasion") || "" }, sort: g("sort") };
    const old = P.find((x) => x.id === p.id);
    if (!p.id || !p.name) issues.push("سطر " + (i + 2) + ": ناقص id أو name");
    if (p.price != null && isNaN(p.price)) issues.push("سطر " + (i + 2) + ": السعر مش رقم");
    if (p.code) { if (codes[p.code]) issues.push("سطر " + (i + 2) + ": الكود " + p.code + " متكرر في الملف"); codes[p.code] = 1; const dup = P.find((x) => x.code === p.code && x.id !== p.id); if (dup) issues.push("سطر " + (i + 2) + ": الكود " + p.code + " مستخدم في " + dup.id); }
    if (old) { p.images = p.images.length ? p.images : old.images; p.attrs = { ...old.attrs, ...Object.fromEntries(Object.entries(p.attrs).filter(([, v]) => v)) }; }
    out.push({ p, change: !old ? "جديد" : old.price !== p.price ? "سعر: " + money(old.price) + " ← " + money(p.price) : "تحديث" });
  });
  dialog('<div class="modal-head"><h2>معاينة الاستيراد</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p>' + out.length + " سطر: " + out.filter((x) => x.change === "جديد").length + " جديد، " + out.filter((x) => x.change.startsWith("سعر")).length + " تغيير سعر.</p>" +
    (issues.length ? '<div class="alert">' + issues.slice(0, 30).map(esc).join("<br>") + "</div>" : '<p class="muted">مفيش أخطاء.</p>') +
    '<div class="tbl-wrap" style="max-height:45vh"><table class="tbl"><thead><tr><th>ID</th><th>الاسم</th><th>التغيير</th></tr></thead><tbody>' + out.slice(0, 300).map((x) => "<tr><td class=\"ltr\">" + esc(x.p.id) + "</td><td>" + esc(x.p.name) + "</td><td>" + esc(x.change) + "</td></tr>").join("") + "</tbody></table></div></div>" +
    '<div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="impGo"' + (issues.length ? " disabled" : "") + ">تنفيذ الاستيراد</button></div></div>", true);
  $("#impGo").onclick = async () => { try { const r = await DP("products_import", { source: "rows", rows: out.map((x) => x.p) }); closeDlg(); toast("اتستورد ✓ — العدد دلوقتي " + r.after); VIEWS.products(); } catch (e) { toast(errMsg(e), true); } };
}

/* ---------- product editor ---------- */
let ed = null, edNew = false;
const ed$ = (id) => $("#" + id);
function openEditor(id) {
  const p0 = id ? P.find((x) => x.id === id) : null; edNew = !p0;
  ed = p0 ? clone(p0) : { id: "", code: "", name: "", type: types()[0] || "عباية", colors: [], price: null, comparePrice: null, note: "", images: [], attrs: {}, isNew: true, video: "" };
  ed$("edTitle").textContent = edNew ? "منتج جديد" : "تعديل: " + ed.name;
  ed$("fName").value = ed.name; ed$("fCode").value = ed.code || ""; ed$("fId").value = ed.id; ed$("fId").disabled = !edNew;
  ed$("fType").innerHTML = types().map((t) => '<option value="' + esc(t) + '">' + esc(label(t)) + "</option>").join(""); ed$("fType").value = ed.type;
  ed$("fPrice").value = ed.price ?? ""; ed$("fCompare").value = ed.comparePrice ?? ""; ed$("fColors").value = ed.colors.join(" - "); ed$("fNote").value = ed.note || ""; ed$("fVideo").value = ed.video || "";
  $$("[data-attr]").forEach((el) => (el.value = (ed.attrs || {})[el.dataset.attr] || ""));
  ed$("fNew").checked = !!ed.isNew; ed$("fSold").checked = !!ed.soldOut; ed$("fHidden").checked = !!ed.hidden; ed$("fFree").checked = !!ed.freeSize; ed$("fArch").checked = !!ed.archived;
  const hasS = !!S0; $("#homeChecks").hidden = !hasS || !can("content:edit");
  if (hasS) { ed$("fRack").checked = (S.rack || []).includes(ed.id); ed$("fNewArr").checked = (S.newArrivals || []).includes(ed.id); ed$("fSeason").checked = (S.seasonPicks || []).includes(ed.id); }
  ed$("edDelete").hidden = edNew; ed$("edDelete").textContent = ed.archived ? "إلغاء الأرشفة" : "أرشفة"; ed$("edDup").hidden = edNew; ed$("edErr").hidden = true;
  const canEd = can("catalog:edit"); $$("#editor input, #editor select").forEach((el) => { if (el.id !== "fId") el.disabled = !canEd; }); ed$("edOk").hidden = !canEd;
  drawImgs(); $("#editor").hidden = false;
}
$("#editor").addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.id === "editor") $("#editor").hidden = true; });
function drawImgs() {
  ed$("fImgs").innerHTML = ed.images.map((p, k) => '<div class="img' + (k === 0 ? " main" : "") + '"><img src="' + esc(imgUrl(p)) + '" alt="">' + (k === 0 ? '<span class="lbl">الأساسية</span>' : "") + (pending[p] ? '<span class="new">' + Math.round(pending[p].size / 1024) + " KB</span>" : "") +
    '<div class="tools"><button data-l="' + k + '" title="قدّام">→</button><button data-main="' + k + '" title="الأساسية">★</button><button data-rm="' + k + '" title="شيل">🗑</button><button data-r="' + k + '" title="ورا">←</button></div></div>').join("") || '<p class="muted">مفيش صور لسه.</p>';
}
ed$("fImgs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const a = ed.images, sw = (i, j) => { if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; };
  if (b.dataset.l) sw(+b.dataset.l, +b.dataset.l - 1); if (b.dataset.r) sw(+b.dataset.r, +b.dataset.r + 1); if (b.dataset.main) a.unshift(a.splice(+b.dataset.main, 1)[0]); if (b.dataset.rm) a.splice(+b.dataset.rm, 1); drawImgs(); };
async function addFiles(files) {
  const list = Array.from(files).filter((f) => f.type.startsWith("image/")); if (!list.length) return;
  if (!ME.github) return toast("رفع الصور محتاج مفتاح GitHub", true);
  toast("بضغط " + list.length + " صورة…");
  const base = (ed.id || ed$("fId").value || "p").replace(/[^a-z0-9_-]/gi, "") || "p";
  for (const f of list) { try { ed.images.push(await processImage(f, base)); } catch (er) { toast(f.name + ": " + er.message, true); } }
  drawImgs();
}
ed$("fFiles").onchange = (e) => { addFiles(e.target.files); e.target.value = ""; };
const drop = ed$("drop");
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
function setIn(list, id, on) { S[list] = (S[list] || []).filter((x) => x !== id); if (on) S[list].push(id); }
ed$("edOk").onclick = async () => {
  const name = ed$("fName").value.trim(); if (!name) { ed$("edErr").textContent = "اكتب اسم المنتج"; ed$("edErr").hidden = false; return; }
  const pr = ed$("fPrice").value.trim(), cp = ed$("fCompare").value.trim();
  if (cp && pr && Number(cp) <= Number(pr)) { ed$("edErr").textContent = "السعر قبل الخصم لازم يكون أكبر من السعر"; ed$("edErr").hidden = false; return; }
  const prod = { ...ed, id: edNew ? ed$("fId").value.trim().toLowerCase() : ed.id, name, code: ed$("fCode").value.trim(), type: ed$("fType").value, price: pr === "" ? null : Number(pr), comparePrice: cp === "" ? null : Number(cp),
    colors: ed$("fColors").value.split(/[-،,]/).map((s) => s.trim()).filter(Boolean), note: ed$("fNote").value.trim(), video: ed$("fVideo").value.trim(),
    attrs: Object.fromEntries($$("[data-attr]").map((el) => [el.dataset.attr, el.value.trim()]).filter(([, v]) => v)),
    isNew: ed$("fNew").checked, soldOut: ed$("fSold").checked, hidden: ed$("fHidden").checked, freeSize: ed$("fFree").checked, archived: ed$("fArch").checked };
  const btn = ed$("edOk"); btn.disabled = true;
  try {
    const newImgs = Object.keys(pending).filter((k) => prod.images.includes(k) || prod.images.includes(k.replace(/-t\.webp$/, ".webp")));
    if (newImgs.length) { btn.textContent = "بنشر الصور…"; const keep = pending; pending = Object.fromEntries(newImgs.map((k) => [k, keep[k]])); await publishStatic("صور منتج " + name, true); pending = Object.fromEntries(Object.entries(keep).filter(([k]) => !newImgs.includes(k))); }
    const r = await DP("product", { product: prod });
    if (S0 && can("content:edit")) { const before = JSON.stringify(S); setIn("rack", r.product.id, ed$("fRack").checked); setIn("newArrivals", r.product.id, ed$("fNewArr").checked); setIn("seasonPicks", r.product.id, ed$("fSeason").checked); if (JSON.stringify(S) !== before) toast("اختيارات الرئيسية اتغيرت — دوس نشر فوق"); }
    $("#editor").hidden = true; toast("اتحفظ ✓ ظاهر في الموقع خلال دقيقة" + (newImgs.length ? " (الصور بعد النشر)" : "")); VIEWS.products();
  } catch (e) { ed$("edErr").textContent = errMsg(e) + (e.data && e.data.id ? " (" + e.data.id + ")" : ""); ed$("edErr").hidden = false; }
  finally { btn.disabled = false; btn.textContent = "حفظ"; }
};
ed$("edDelete").onclick = async () => { const p = P.find((x) => x.id === ed.id); try { await DP("products_bulk", { ids: [ed.id], op: p.archived ? "unarchive" : "archive" }); $("#editor").hidden = true; toast(p.archived ? "رجع من الأرشيف" : "اتأرشف (مش هيظهر في الموقع، والطلبات القديمة سليمة)"); VIEWS.products(); } catch (e) { toast(errMsg(e), true); } };
ed$("edDup").onclick = async () => { try { const r = await DP("product_dup", { id: ed.id }); $("#editor").hidden = true; await loadProducts(); toast("اتعمل نسخة مخفية"); openEditor(r.id); } catch (e) { toast(errMsg(e), true); } };

/* ---- 51-inventory.js ---- */
let IF = { q: "", filter: "", offset: 0 }, INV = [], INVT = 0, INVS = {};
const MOVE = { opening: "رصيد افتتاحي", add: "إضافة مخزون", reserve: "حجز لطلب", release: "فك حجز", sale: "بيع (اتشحن)", return: "مرتجع رجع للمخزون", damage: "تالف", damage_return: "مرتجع تالف", count: "تسوية جرد", cancel_return: "رجع بعد إلغاء" };
VIEWS.inventory = async function () {
  const hp = hashParams(); if (hp.get("filter")) { IF.filter = hp.get("filter"); history.replaceState(null, "", "#inventory"); }
  try { const d = await D("inventory", { q: IF.q, filter: IF.filter, offset: IF.offset, limit: 300 }); INV = d.variants; INVT = d.total; INVS = d.summary; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab === "inventory") drawInv();
};
function drawInv() {
  const ed = can("inventory:edit");
  const list = INV, s = INVS;
  $("#view").innerHTML = '<div class="page-head"><h1>المخزون والمقاسات</h1><div class="acts"><button class="btn btn-light" id="mvLog">سجل الحركات</button><button class="btn btn-light" id="invExp">تصدير CSV</button>' + (ed ? '<button class="btn btn-light" id="invSync">تحديث الألوان×المقاسات من المنتجات</button>' : "") + "</div></div>" +
    '<div class="alert blue">كل لون × مقاس ليه SKU ثابت. المخزون مش متابَع لحد ما تدخل الجرد الافتتاحي، وساعتها بس الموقع بيمنع البيع لما يخلص. الحجز بيتعمل مع الطلب، والخصم لما يتسلم لشركة الشحن، والإلغاء بيرجّع الحجز.</div>' +
    '<div class="kpis"><div class="kpi"><span>ألوان×مقاسات</span><b>' + s.all_n + '</b></div><div class="kpi" style="--c:#237a46"><span>متابَعة (اتجردت)</span><b>' + s.tracked + '</b></div><div class="kpi" style="--c:#093d66"><span>قطع متاحة</span><b>' + s.avail + '</b></div><div class="kpi" style="--c:#a8650f"><span>محجوزة لطلبات</span><b>' + s.reserved + '</b></div><div class="kpi" style="--c:#b03a2e"><span>خلصت</span><b>' + s.out + "</b></div></div>" +
    '<div class="toolbar"><input id="iq" placeholder="بحث بالموديل أو الكود أو SKU أو اللون" value="' + esc(IF.q) + '"><select id="if"><option value="">الكل</option>' + [["tracked", "متابَع"], ["untracked", "مش متابَع"], ["low", "قرب يخلص"], ["out", "خلص"], ["reserved", "عليه حجز"]].map(([v, l]) => '<option value="' + v + '"' + (IF.filter === v ? " selected" : "") + ">" + l + "</option>").join("") + "</select></div>" +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الموديل</th><th>اللون</th><th>المقاس</th><th>SKU</th><th>متابَع</th><th class="num">الرصيد</th><th class="num">محجوز</th><th class="num">متاح</th><th class="num">حد أدنى</th><th class="num">سعر خاص</th><th></th></tr></thead><tbody>' +
    list.map((v) => '<tr><td><b>' + esc(v.name || v.productId) + "</b>" + (v.code ? ' <span class="muted">' + esc(v.code) + "</span>" : "") + "</td><td>" + esc(v.color || "—") + "</td><td>" + esc(v.size || "—") + '</td><td class="ltr muted" style="font-size:12px">' + esc(v.sku) + '</td><td><input type="checkbox" data-tr="' + esc(v.sku) + '"' + (v.tracked ? " checked" : "") + (ed ? "" : " disabled") + ' style="width:auto"></td>' +
      '<td class="num">' + (v.tracked ? v.onHand : "—") + '</td><td class="num">' + (v.reserved || "") + '</td><td class="num"><b style="color:' + (!v.tracked ? "#999" : v.available <= 0 ? "#b03a2e" : v.available <= v.min ? "#a8650f" : "#237a46") + '">' + (v.tracked ? v.available : "—") + '</b></td><td class="num">' + (ed ? '<input type="number" min="0" data-min="' + esc(v.sku) + '" value="' + v.min + '" style="width:70px">' : v.min) + '</td><td class="num">' + (ed ? '<input type="number" min="0" data-vp="' + esc(v.sku) + '" value="' + (v.price ?? "") + '" placeholder="سعر المنتج" style="width:100px">' : money(v.price)) + "</td>" +
      '<td style="white-space:nowrap">' + (ed ? '<button class="btn btn-light" data-mv="' + esc(v.sku) + '">حركة</button> ' : "") + '<button class="icon" style="display:inline-grid" data-log="' + esc(v.sku) + '" title="السجل">☰</button></td></tr>').join("") +
    (list.length ? "" : '<tr><td colspan="11" class="muted" style="text-align:center;padding:30px">مفيش نتايج.</td></tr>') + "</tbody></table></div>" +
    '<div class="pager">' + (IF.offset > 0 ? '<button class="btn btn-light" id="ivPrev">السابق</button>' : "") + '<span class="muted">' + (INVT ? IF.offset + 1 + "–" + Math.min(IF.offset + 300, INVT) + " من " + INVT : "") + "</span>" + (IF.offset + 300 < INVT ? '<button class="btn btn-light" id="ivNext">التالي</button>' : "") + "</div>";
  let t; $("#iq").oninput = (e) => { clearTimeout(t); t = setTimeout(async () => { IF.q = e.target.value.trim(); IF.offset = 0; await VIEWS.inventory(); const el = $("#iq"); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 350); };
  $("#if").onchange = (e) => { IF.filter = e.target.value; IF.offset = 0; VIEWS.inventory(); };
  if ($("#ivPrev")) $("#ivPrev").onclick = () => { IF.offset -= 300; VIEWS.inventory(); }; if ($("#ivNext")) $("#ivNext").onclick = () => { IF.offset += 300; VIEWS.inventory(); };
  const save = async (sku, patch) => { try { await DP("variant", { sku, ...patch }); Object.assign(INV.find((x) => x.sku === sku), patch); toast("اتحفظ"); } catch (e) { toast(errMsg(e), true); } };
  $$("[data-tr]").forEach((c) => (c.onchange = () => save(c.dataset.tr, { tracked: c.checked }).then(drawInv)));
  $$("[data-min]").forEach((c) => (c.onchange = () => save(c.dataset.min, { min: c.value })));
  $$("[data-vp]").forEach((c) => (c.onchange = () => save(c.dataset.vp, { price: c.value })));
  $$("[data-mv]").forEach((b) => (b.onclick = () => moveDlg(INV.find((x) => x.sku === b.dataset.mv))));
  $$("[data-log]").forEach((b) => (b.onclick = () => movesDlg(b.dataset.log)));
  $("#mvLog").onclick = () => movesDlg("");
  $("#invExp").onclick = async () => { let all = [], off = 0, tot = 1; while (off < tot) { const d = await D("inventory", { limit: 1000, offset: off }); all = all.concat(d.variants); tot = d.total; off += 1000; } csvDownload("sham-inventory", [["SKU", "product_id", "الموديل", "الكود", "اللون", "المقاس", "متابَع", "الرصيد", "محجوز", "متاح", "حد أدنى", "سعر خاص", "باركود", "مرجع خارجي"]].concat(all.map((v) => [v.sku, v.productId, v.name, v.code, v.color, v.size, v.tracked ? 1 : 0, v.onHand, v.reserved, v.available, v.min, v.price ?? "", v.barcode || "", v.externalRef || ""]))); };
  if ($("#invSync")) $("#invSync").onclick = async () => { try { const r = await DP("sync_variants", {}); toast("اتحدّث: " + r.count + " لون×مقاس"); VIEWS.inventory(); } catch (e) { toast(errMsg(e), true); } };
}
function moveDlg(v) {
  dialog('<div class="modal-head"><h2>حركة مخزون — ' + esc(v.name) + " " + esc([v.color, v.size].filter(Boolean).join(" / ")) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p class="muted">الرصيد الحالي: ' + (v.tracked ? v.onHand + " · محجوز " + v.reserved : "مش متابَع") + "</p>" +
    '<div class="grid2"><div class="field"><label>نوع الحركة</label><select id="mvT"><option value="opening">رصيد افتتاحي (بيفعّل المتابعة)</option><option value="add">إضافة مخزون</option><option value="damage">تالف (بيتخصم)</option><option value="count">تسوية جرد (الرصيد الفعلي)</option></select></div><div class="field"><label>الكمية</label><input id="mvQ" type="number" min="0" value="0"></div></div><div class="field"><label>ملاحظة</label><input id="mvN"></div></div>' +
    '<div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="mvOk">تسجيل</button></div></div>');
  $("#mvOk").onclick = async () => { try { const r = await DP("stock", { sku: v.sku, type: $("#mvT").value, qty: $("#mvQ").value, note: $("#mvN").value }); closeDlg(); toast("الرصيد دلوقتي " + r.on_hand); VIEWS.inventory(); } catch (e) { toast(errMsg(e), true); } };
}
async function movesDlg(sku) {
  let m = []; try { m = (await D("movements", sku ? { sku } : null)).movements; } catch (e) { return toast(errMsg(e), true); }
  dialog('<div class="modal-head"><h2>سجل حركات المخزون' + (sku ? " — " + esc(sku) : "") + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="tbl-wrap" style="max-height:60vh"><table class="tbl"><thead><tr><th>الوقت</th>' + (sku ? "" : "<th>SKU</th>") + '<th>الحركة</th><th class="num">الكمية</th><th class="num">الرصيد بعدها</th><th class="num">محجوز</th><th>طلب</th><th>بواسطة</th><th>ملاحظة</th></tr></thead><tbody>' +
    (m.length ? m.map((x) => "<tr><td>" + dt(x.at) + "</td>" + (sku ? "" : '<td class="ltr" style="font-size:12px">' + esc(x.sku) + "</td>") + "<td>" + (MOVE[x.type] || x.type) + '</td><td class="num">' + x.qty + '</td><td class="num">' + (x.on_hand_after ?? "") + '</td><td class="num">' + (x.reserved_after ?? "") + "</td><td>" + (x.order_id ? "#" + x.order_id : "") + "</td><td>" + esc(x.actor || "") + "</td><td>" + esc(x.note || "") + "</td></tr>").join("") : '<tr><td colspan="9" class="muted">مفيش حركات.</td></tr>') + "</tbody></table></div></div>", true);
}

/* ---- 60-crm.js ---- */
let cSub = "customers";
const SEG = { new: ["عميلة جديدة", "#e6f0fb", "#1f5fa8"], repeat: ["متكررة", "#f4eee4", "#8a5f40"], vip: ["مميزة", "#fff1dc", "#a8650f"], wholesale: ["جملة", "#efe8fb", "#6a3fb5"] };
VIEWS.customers = async function () {
  const hp = hashParams(); if (hp.get("sub")) { cSub = hp.get("sub"); history.replaceState(null, "", "#customers"); }
  const head = '<div class="page-head"><h1>العملاء والتقييمات</h1></div><div class="chips"><button class="chip' + (cSub === "customers" ? " on" : "") + '" data-c="customers">العملاء</button><button class="chip' + (cSub === "reviews" ? " on" : "") + '" data-c="reviews">التقييمات</button></div>';
  $("#view").innerHTML = head + '<p class="muted">جاري التحميل…</p>';
  const bind = () => $$("[data-c]").forEach((b) => (b.onclick = () => { cSub = b.dataset.c; VIEWS.customers(); }));
  bind();
  if (cSub === "customers") {
    let list = []; try { list = (await D("customers")).customers; } catch (e) { return; }
    if (tab !== "customers") return;
    let q = "", seg = "", sel = new Set();
    const draw = () => {
      const f = list.filter((c) => (!q || (c.name + " " + c.phone).includes(q)) && (!seg || c.segment === seg || (seg === "blocked" && c.blocked)));
      $("#view").innerHTML = head + '<div class="page-head" style="margin:0 0 10px"><div class="toolbar" style="margin:0;flex:1"><input id="cuQ" placeholder="بحث بالاسم أو الموبايل" value="' + esc(q) + '"><select id="cuSeg"><option value="">كل التصنيفات</option>' + Object.entries(SEG).map(([k, v]) => '<option value="' + k + '"' + (seg === k ? " selected" : "") + ">" + v[0] + "</option>").join("") + '<option value="blocked"' + (seg === "blocked" ? " selected" : "") + '>محظورة</option></select></div><div class="acts"><button class="btn btn-light" id="cuExp">تصدير CSV</button>' + (isOwner() ? '<button class="btn btn-danger" id="cuDel" hidden>حذف المحدد</button>' : "") + "</div></div>" +
        '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + (isOwner() ? '<th><input type="checkbox" id="cuAll"></th>' : "") + '<th>العميلة</th><th>التصنيف</th><th>المحافظة</th><th class="num">الطلبات</th><th class="num">مسلّمة</th><th class="num">مشاكل</th><th class="num">إجمالي الشراء الفعلي</th><th>أول / آخر طلب</th><th></th></tr></thead><tbody>' +
        (f.length ? f.map((c) => '<tr class="click" data-cu="' + esc(c.phone) + '">' + (isOwner() ? '<td><input type="checkbox" data-cs="' + esc(c.phone) + '"></td>' : "") + "<td><b>" + esc(c.name || "—") + "</b>" + (c.blocked ? ' <span class="st" style="--bg:#fbe1de;--fg:#b03a2e">محظورة</span>' : "") + '<br><span class="muted ltr">' + esc(c.phone) + "</span>" + (c.note ? '<br><span class="muted">' + esc(c.note) + "</span>" : "") + '</td><td><span class="st" style="--bg:' + SEG[c.segment][1] + ";--fg:" + SEG[c.segment][2] + '">' + SEG[c.segment][0] + "</span>" + (c.tags || []).filter((t) => !["vip", "wholesale"].includes(t)).map((t) => ' <span class="bd">' + esc(t) + "</span>").join("") + "</td><td>" + esc(c.gov || "—") + '</td><td class="num">' + c.orders + '</td><td class="num">' + c.delivered + '</td><td class="num">' + c.problems + '</td><td class="num">' + money(c.spent) + '</td><td class="muted">' + day(c.first) + "<br>" + day(c.last) + '</td><td><a class="icon" style="display:inline-grid" target="_blank" rel="noopener" href="' + waTo(c.phone, "أهلاً " + (c.name || "").split(" ")[0] + "، معاكي شام فاشون") + '" title="واتساب">💬</a></td></tr>').join("")
          : '<tr><td colspan="10" class="muted" style="text-align:center;padding:30px">لسه مفيش عملاء. العميلة بتتسجل لوحدها مع أول طلب، وبيتعرف عليها برقم الموبايل من غير تكرار.</td></tr>') + "</tbody></table></div>";
      bind();
      let tt; $("#cuQ").oninput = (e) => { clearTimeout(tt); tt = setTimeout(() => { q = e.target.value.trim(); draw(); const el = $("#cuQ"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }, 250); };
      $("#cuSeg").onchange = (e) => { seg = e.target.value; draw(); };
      $("#cuExp").onclick = () => csvDownload("sham-customers", [["الاسم", "الموبايل", "المحافظة", "التصنيف", "الطلبات", "مسلّمة", "مشاكل", "إجمالي الشراء", "أول طلب", "آخر طلب", "ملاحظات"]].concat(f.map((c) => [c.name, c.phone, c.gov, SEG[c.segment][0], c.orders, c.delivered, c.problems, c.spent, day(c.first), day(c.last), c.note || ""])));
      const upd = () => { if ($("#cuDel")) $("#cuDel").hidden = !sel.size; };
      $(".tbl tbody").onclick = (e) => { const cb = e.target.closest("[data-cs]"); if (cb) { cb.checked ? sel.add(cb.dataset.cs) : sel.delete(cb.dataset.cs); upd(); return; } if (e.target.closest("a")) return; const tr = e.target.closest("[data-cu]"); if (tr) custDrawer(list.find((x) => x.phone === tr.dataset.cu), draw); };
      if ($("#cuAll")) $("#cuAll").onchange = (e) => { $$("[data-cs]").forEach((c) => { c.checked = e.target.checked; e.target.checked ? sel.add(c.dataset.cs) : sel.delete(c.dataset.cs); }); upd(); };
      if ($("#cuDel")) $("#cuDel").onclick = async () => { if (!confirm("حذف بيانات " + sel.size + " عميلة؟ الطلبات القديمة هتفضل زي ما هي للسجل المالي.")) return; try { await DP("customers_delete", { phones: [...sel] }); toast("اتمسح"); VIEWS.customers(); } catch (e) { toast(errMsg(e), true); } };
    };
    draw();
  } else {
    let list = []; try { list = (await D("reviews")).reviews; } catch (e) { return; }
    if (tab !== "customers") return;
    const pr = (id) => P.find((p) => p.id === id);
    const stars = (n) => '<span class="stars">' + "★".repeat(n) + '<span style="color:#e2d9cb">' + "★".repeat(5 - n) + "</span></span>";
    const RS = { pending: ["مستني موافقة", "#fff1dc", "#a8650f"], approved: ["ظاهر على الموقع", "#dff3e6", "#237a46"], hidden: ["مخفي", "#eee", "#666"] }, ed = can("customers:edit");
    $("#view").innerHTML = head + '<div class="page-head" style="margin-top:-6px"><p class="muted" style="margin:0">مفيش تقييم بيظهر قبل موافقتك. علامة "مشترية موثّقة" بتظهر لوحدها لما رقم العميلة يطابق طلب اتسلم فيه نفس الموديل. ماتضيفش تقييمات من غير مصدر حقيقي.</p>' + (ed ? '<button class="btn btn-dark" id="rvAdd">+ تقييم من رسالة حقيقية</button>' : "") + "</div>" +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>الموديل</th><th>الاسم</th><th>التقييم</th><th>الرأي</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map((r) => { const p = pr(r.product_id); return "<tr><td>" + (p && p.images[0] ? '<img src="' + esc(imgUrl(thumbOf(p.images[0]))) + '" onerror="this.onerror=null;this.src=\'' + esc(imgUrl(p.images[0])) + '\'" style="width:36px;height:46px;object-fit:cover;border-radius:5px">' : "") + "</td><td>" + esc(p ? p.name : "عام") + "</td><td>" + esc(r.name) + (r.verified ? ' <span class="bd g">مشترية موثّقة</span>' : "") + "</td><td>" + stars(r.rating) + '</td><td style="max-width:320px">' + esc(r.text) + "</td><td>" + day(r.created) + '</td><td><span class="st" style="--bg:' + RS[r.status][1] + ";--fg:" + RS[r.status][2] + '">' + RS[r.status][0] + '</span></td><td style="white-space:nowrap">' +
        (ed ? (r.status !== "approved" ? '<button class="btn btn-light" data-rv="' + r.id + '" data-s="approved">إظهار</button> ' : '<button class="btn btn-light" data-rv="' + r.id + '" data-s="hidden">إخفاء</button> ') + '<button class="icon" style="display:inline-grid" data-rvdel="' + r.id + '">🗑</button>' : "") + "</td></tr>"; }).join("")
        : '<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">لسه مفيش تقييمات.</td></tr>') + "</tbody></table></div>";
    bind();
    $$("[data-rv]").forEach((b) => (b.onclick = async () => { await DP("review", { id: b.dataset.rv, status: b.dataset.s }); VIEWS.customers(); }));
    $$("[data-rvdel]").forEach((b) => (b.onclick = async () => { if (!confirm("تمسح التقييم؟")) return; await api("/api/data?a=review&id=" + b.dataset.rvdel, { method: "DELETE" }); VIEWS.customers(); }));
    if ($("#rvAdd")) $("#rvAdd").onclick = () => {
      dialog('<div class="modal-head"><h2>تقييم من رسالة حقيقية</h2><button class="x" data-x>✕</button></div><div class="modal-body"><p class="muted">مثلاً من سكرين شوت واتساب، وبموافقة العميلة.</p><div class="field"><label>الموديل</label><select id="raP"><option value="">عام</option>' + P.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>").join("") + '</select></div><div class="grid2"><div class="field"><label>اسم العميلة (أو أول اسم بس)</label><input id="raN"></div><div class="field"><label>التقييم</label><select id="raR"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div></div><div class="field"><label>الرأي</label><textarea id="raT"></textarea></div></div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="raOk">إضافة</button></div></div>');
      $("#raOk").onclick = async () => { if (!$("#raN").value.trim() || !$("#raT").value.trim()) return toast("اكتب الاسم والرأي", true); await DP("review", { productId: $("#raP").value, name: $("#raN").value, rating: $("#raR").value, text: $("#raT").value }); closeDlg(); VIEWS.customers(); };
    };
  }
};
async function custDrawer(c, redraw) {
  let orders = []; try { orders = (await D("customer_orders", { phone: c.phone })).orders; } catch (e) {}
  const ed = can("customers:edit");
  dialog('<div class="modal-head"><h2>' + esc(c.name || c.phone) + ' <span class="muted ltr">' + esc(c.phone) + '</span></h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<div class="kpis"><div class="kpi"><span>الطلبات</span><b>' + c.orders + '</b></div><div class="kpi" style="--c:#237a46"><span>مسلّمة</span><b>' + c.delivered + '</b></div><div class="kpi" style="--c:#b03a2e"><span>إلغاء/مرتجع</span><b>' + c.problems + '</b></div><div class="kpi" style="--c:#a87a58"><span>الشراء الفعلي</span><b>' + money(c.spent) + "</b></div></div>" +
    "<h3>العناوين</h3><ul>" + (c.addresses || []).slice(-3).map((a) => "<li>" + esc(a.gov || "") + " — " + esc(a.addr || "") + "</li>").join("") + "</ul>" +
    '<h3>الطلبات</h3><div class="tbl-wrap"><table class="tbl"><tbody>' + orders.map((o) => '<tr class="click" data-order="' + o.id + '"><td class="ltr">#' + o.id + "</td><td>" + dt(o.created) + '</td><td class="num">' + money(o.total) + "</td><td>" + stBadge(o.status) + "</td></tr>").join("") + "</tbody></table></div>" +
    '<div class="field"><label>التصنيفات</label><div class="checks">' + [["vip", "مميزة"], ["wholesale", "جملة"]].map(([k, l]) => '<label><input type="checkbox" data-tag="' + k + '"' + ((c.tags || []).includes(k) ? " checked" : "") + (ed ? "" : " disabled") + "> " + l + "</label>").join("") + '</div><input id="cuTags" placeholder="تصنيفات تانية مفصولة بفاصلة" value="' + esc((c.tags || []).filter((t) => !["vip", "wholesale"].includes(t)).join("، ")) + '"' + (ed ? "" : " disabled") + "></div>" +
    '<div class="field"><label>ملاحظات خدمة العملاء</label><textarea id="cuNote"' + (ed ? "" : " disabled") + ">" + esc(c.note || "") + '</textarea></div><label class="checks"><input type="checkbox" id="cuBlock"' + (c.blocked ? " checked" : "") + (ed ? "" : " disabled") + "> محظورة (طلبات وهمية أو بترفض الاستلام)</label></div>" +
    '<div class="modal-foot"><button class="btn btn-light" id="cuOrders">كل طلباتها في صفحة الطلبات</button><div><button class="btn btn-light" data-x>إغلاق</button>' + (ed ? '<button class="btn btn-dark" id="cuOk">حفظ</button>' : "") + "</div></div>", true);
  $("#dlgBox").addEventListener("click", (e) => { const o = e.target.closest("[data-order]"); if (o) { closeDlg(); openOrder(o.dataset.order); } });
  $("#cuOrders").onclick = () => { closeDlg(); OF = { status: "all", channel: "", gov: "", q: c.phone, from: "", to: "", offset: 0 }; goTab("orders"); };
  if ($("#cuOk")) $("#cuOk").onclick = async () => {
    const tags = $$("[data-tag]:checked").map((x) => x.dataset.tag).concat($("#cuTags").value.split(/[,،]/).map((s) => s.trim()).filter(Boolean));
    try { await DP("customer", { phone: c.phone, tags, note: $("#cuNote").value, blocked: $("#cuBlock").checked }); Object.assign(c, { tags, note: $("#cuNote").value, blocked: $("#cuBlock").checked, segment: tags.includes("wholesale") ? "wholesale" : tags.includes("vip") ? "vip" : c.segment === "vip" || c.segment === "wholesale" ? (c.orders > 1 ? "repeat" : "new") : c.segment }); closeDlg(); redraw(); }
    catch (e) { toast(errMsg(e), true); }
  };
}

/* ---------- coupons ---------- */
VIEWS.coupons = async function () {
  let d; try { d = await D("coupons"); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "coupons") return;
  const ed = can("marketing:edit"), s = d.stats;
  const TY = (c) => c.type === "fixed" ? money(c.value) : c.type === "shipping" ? "شحن مجاني" : c.type === "bxgy" ? "اشتري " + c.buy_qty + " واحصلي على " + c.get_qty : c.value + "%";
  $("#view").innerHTML = '<div class="page-head"><h1>الكوبونات والعروض</h1><div class="acts">' + (ed ? '<button class="btn btn-dark" id="cpNew">+ كوبون / عرض</button>' : "") + "</div></div>" +
    '<div class="kpis"><div class="kpi" style="--c:#237a46"><span>عروض سارية</span><b>' + s.active + '</b></div><div class="kpi" style="--c:#6a3fb5"><span>طلبات استخدمت كوبون</span><b>' + s.orders + '</b></div><div class="kpi" style="--c:#b03a2e"><span>إجمالي الخصومات</span><b>' + money(s.discounts) + '</b></div><div class="kpi" style="--c:#a87a58"><span>صافي إيراد طلبات العروض</span><b>' + money(s.net) + "</b></div></div>" +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الكود</th><th>العرض</th><th>على</th><th>الشروط</th><th>الاستخدام</th><th>الفترة</th><th>الحالة</th><th></th></tr></thead><tbody>' +
    (d.coupons.length ? d.coupons.map((c) => '<tr><td class="ltr"><b>' + esc(c.code) + "</b></td><td>" + TY(c) + (c.free_shipping && c.type !== "shipping" ? " + شحن مجاني" : "") + "</td><td>" + ((c.scope.products || []).length ? (c.scope.products.length + " منتج") : (c.scope.types || []).length ? c.scope.types.map(label).join("، ") : "كل القطع") + "</td><td>" + [c.min_total ? "من " + money(c.min_total) : "", c.max_discount ? "أقصى خصم " + money(c.max_discount) : "", c.once_per_customer ? "مرة لكل عميلة" : "", c.max_groups ? "أقصى " + c.max_groups + " مجموعات" : ""].filter(Boolean).join(" · ") + "</td><td>" + c.used + (c.max_uses ? " / " + c.max_uses : "") + "</td><td>" + (c.starts ? String(c.starts).slice(0, 10) : "—") + " ← " + (c.expires ? String(c.expires).slice(0, 10) : "—") + "</td><td>" + (c.active ? '<span class="st" style="--bg:#dff3e6;--fg:#237a46">شغال</span>' : '<span class="st" style="--bg:#eee;--fg:#666">موقوف</span>') + "</td><td>" + (ed ? '<button class="icon" data-ed="' + esc(c.code) + '">✎</button>' : "") + "</td></tr>").join("")
      : '<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">مفيش كوبونات لسه.</td></tr>') + "</tbody></table></div>";
  if ($("#cpNew")) $("#cpNew").onclick = () => couponDlg({ type: "percent", value: 10, active: true, scope: {} });
  $$("[data-ed]").forEach((b) => (b.onclick = () => couponDlg(d.coupons.find((c) => c.code === b.dataset.ed))));
};
function couponDlg(c) {
  const isNew = !c.code, sc = c.scope || {};
  dialog('<div class="modal-head"><h2>' + (isNew ? "كوبون / عرض جديد" : "كوبون " + esc(c.code)) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<div class="grid2"><div class="field"><label>الكود</label><input id="cCode" dir="ltr" value="' + esc(c.code || "") + '"' + (isNew ? "" : " disabled") + ' placeholder="EID20"></div>' +
    '<div class="field"><label>نوع العرض</label><select id="cType">' + [["percent", "نسبة %"], ["fixed", "مبلغ ثابت"], ["shipping", "شحن مجاني"], ["bxgy", "اشتري X واحصلي على Y"]].map(([v, l]) => '<option value="' + v + '"' + (c.type === v ? " selected" : "") + ">" + l + "</option>").join("") + "</select></div>" +
    '<div class="field" data-for="percent fixed"><label>قيمة الخصم</label><input id="cVal" type="number" min="0" value="' + (c.value ?? "") + '"></div><div class="field" data-for="percent bxgy"><label>أقصى خصم بالجنيه (اختياري)</label><input id="cCap" type="number" min="0" value="' + (c.max_discount || "") + '"></div>' +
    '<div class="field" data-for="bxgy"><label>اشتري (عدد)</label><input id="cBuy" type="number" min="1" value="' + (c.buy_qty || 1) + '"></div><div class="field" data-for="bxgy"><label>واحصلي على (ببلاش، الأرخص)</label><input id="cGet" type="number" min="1" value="' + (c.get_qty || 1) + '"></div><div class="field" data-for="bxgy"><label>أقصى عدد مجموعات في الطلب</label><input id="cGroups" type="number" min="0" value="' + (c.max_groups || "") + '"></div>' +
    '<div class="field"><label>أقل قيمة للطلب</label><input id="cMin" type="number" min="0" value="' + (c.min_total || "") + '"></div><div class="field"><label>أقصى عدد استخدام</label><input id="cMax" type="number" min="0" value="' + (c.max_uses || "") + '"></div>' +
    '<div class="field"><label>يبدأ</label><input id="cStart" type="date" value="' + esc(c.starts ? String(c.starts).slice(0, 10) : "") + '"></div><div class="field"><label>ينتهي</label><input id="cExp" type="date" value="' + esc(c.expires ? String(c.expires).slice(0, 10) : "") + '"></div></div>' +
    '<div class="field"><label>على أقسام معينة (اختياري)</label><div class="checks">' + types().map((t) => '<label><input type="checkbox" data-ct="' + esc(t) + '"' + ((sc.types || []).includes(t) ? " checked" : "") + "> " + esc(label(t)) + "</label>").join("") + "</div></div>" +
    '<div class="field"><label>على منتجات معينة (اختياري)</label><select id="cProds" multiple size="6">' + P.filter((p) => !p.archived).map((p) => '<option value="' + esc(p.id) + '"' + ((sc.products || []).includes(p.id) ? " selected" : "") + ">" + esc(p.name) + (p.code ? " — " + esc(p.code) : "") + "</option>").join("") + "</select></div>" +
    '<div class="checks"><label><input type="checkbox" id="cFree"' + (c.free_shipping ? " checked" : "") + '> + شحن مجاني</label><label><input type="checkbox" id="cOnce"' + (c.once_per_customer ? " checked" : "") + '> مرة واحدة لكل عميلة (برقم الموبايل)</label><label><input type="checkbox" id="cOn"' + (c.active !== false ? " checked" : "") + "> شغال</label></div>" +
    '</div><div class="modal-foot"><div>' + (isNew ? "" : '<button class="btn btn-danger" id="cDel">حذف</button>') + '</div><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="cOk">حفظ</button></div></div>', true);
  const vis = () => { const t = $("#cType").value; $$("[data-for]").forEach((el) => (el.hidden = !el.dataset.for.split(" ").includes(t))); }; $("#cType").onchange = vis; vis();
  $("#cOk").onclick = async () => {
    try { await DP("coupon", { code: $("#cCode").value, type: $("#cType").value, value: $("#cVal").value, maxDiscount: $("#cCap").value, buyQty: $("#cBuy").value, getQty: $("#cGet").value, maxGroups: $("#cGroups").value, minTotal: $("#cMin").value, maxUses: $("#cMax").value, starts: $("#cStart").value, expires: $("#cExp").value,
      scope: { types: $$("[data-ct]:checked").map((x) => x.dataset.ct), products: Array.from($("#cProds").selectedOptions).map((o) => o.value) }, freeShipping: $("#cFree").checked, oncePerCustomer: $("#cOnce").checked, active: $("#cOn").checked }); closeDlg(); toast("اتحفظ ✓"); VIEWS.coupons(); }
    catch (e) { toast(e.message === "code" ? "الكود لازم يكون حروف أو أرقام من غير مسافات" : errMsg(e), true); }
  };
  const d = $("#cDel"); if (d) d.onclick = async () => { if (!confirm("تمسح الكوبون؟")) return; await api("/api/data?a=coupon&code=" + encodeURIComponent(c.code), { method: "DELETE" }); closeDlg(); VIEWS.coupons(); };
}

/* ---- 70-content.js ---- */
  /* ---------- generic editors for settings ---------- */
  const field = (lbl, key, val, opts = {}) =>
    '<div class="field"><label>' + lbl + (opts.hint ? ' <span class="muted">' + opts.hint + "</span>" : "") + "</label>" +
    (opts.area ? '<textarea data-k="' + key + '">' + esc(val) + "</textarea>" : '<input data-k="' + key + '" value="' + esc(val) + '"' + (opts.ltr ? ' dir="ltr"' : "") + ">") + "</div>";
  const lines = (lbl, key, arr, hint) => field(lbl, key, (arr || []).join("\n"), { area: true, hint: hint || "(كل سطر لوحده)" });
  function get(path) { return path.split(".").reduce((o, k) => (o == null ? o : o[k]), S); }
  function set(path, v) { const ks = path.split("."); let o = S; ks.slice(0, -1).forEach((k) => (o = o[k] = o[k] || {})); o[ks.at(-1)] = v; }
  function bindFields(root, linesKeys = []) {
    $$("[data-k]", root).forEach((el) => el.addEventListener("input", () => {
      const k = el.dataset.k;
      set(k, linesKeys.includes(k) ? el.value.split("\n").map((s) => s.trim()).filter(Boolean) : el.value);
      markDirty();
    }));
  }
  // table editor: rows of objects
  function tableEditor(title, key, cols, blank) {
    const rows = get(key) || [];
    return '<div class="card"><h3>' + title + '</h3><div class="rows" data-table="' + key + '">' +
      rows.map((r, i) => '<div class="row" style="grid-template-columns:' + cols.map((c) => c.w || "1fr").join(" ") + ' auto">' +
        cols.map((c) => (c.area ? '<textarea data-t="' + i + '" data-c="' + c.k + '" rows="2" placeholder="' + esc(c.l) + '">' + esc(r[c.k]) + "</textarea>" : '<input data-t="' + i + '" data-c="' + c.k + '" value="' + esc(r[c.k]) + '" placeholder="' + esc(c.l) + '">')).join("") +
        '<button class="icon" data-del="' + i + '" title="حذف">✕</button></div>').join("") +
      '</div><button class="btn btn-light add-row" data-add="' + key + '" data-blank=\'' + esc(JSON.stringify(blank)) + "'>+ إضافة</button></div>";
  }
  function bindTables(root, rerender) {
    $$("[data-table]", root).forEach((box) => {
      const key = box.dataset.table;
      box.addEventListener("input", (e) => { const el = e.target; if (el.dataset.t == null) return; get(key)[+el.dataset.t][el.dataset.c] = el.value; markDirty(); });
      box.addEventListener("click", (e) => { const b = e.target.closest("[data-del]"); if (!b) return; get(key).splice(+b.dataset.del, 1); markDirty(); rerender(); });
    });
    $$("[data-add]", root).forEach((b) => (b.onclick = () => { const k = b.dataset.add; if (!get(k)) set(k, []); get(k).push(JSON.parse(b.dataset.blank)); markDirty(); rerender(); }));
  }

VIEWS.home = viewHome; VIEWS.store = viewStore; VIEWS.sizes = viewSizes; VIEWS.categories = viewCategories; VIEWS.advanced = viewAdvanced; VIEWS.shipping = viewShipping;
  function viewHome() {
    const H = S.hero || (S.hero = {});
    $("#view").innerHTML = '<div class="page-head"><h1>تعديل الواجهة</h1></div>' +
      '<div class="card"><h3>الشريط اللي فوق</h3>' + lines("الرسايل (بتتبدّل كل 4 ثواني)", "announcements", S.announcements) + "</div>" +
      '<div class="card"><h3>الواجهة</h3>' + field("كلمة صغيرة فوق العنوان", "hero.kicker", H.kicker) + field("العنوان", "hero.title", H.title, { area: true, hint: "(Enter = سطر جديد)" }) + field("الكلام تحت العنوان", "hero.text", H.text, { area: true }) +
        '<div class="grid2">' + field("زرار 1 — الكلام", "hero.cta1.label", (H.cta1 || {}).label) + field("زرار 1 — اللينك", "hero.cta1.href", (H.cta1 || {}).href, { ltr: true, hint: "#/c/عباية" }) +
        field("زرار 2 — الكلام", "hero.cta2.label", (H.cta2 || {}).label) + field("زرار 2 — اللينك", "hero.cta2.href", (H.cta2 || {}).href, { ltr: true }) + "</div>" +
        field("فيديو الواجهة", "hero.video", H.video, { ltr: true, hint: "مسار الملف، مثلاً videos/v1.mp4" }) + field("صورة الواجهة (لو مفيش فيديو)", "hero.image", H.image, { ltr: true }) + "</div>" +
      '<div class="card"><h3>قسم "الأم وبنتها"</h3>' + field("الصورة", "splitImage", S.splitImage, { ltr: true, hint: "مسار صورة، مثلاً images/p/sh87-1.jpg" }) + "</div>" +
      '<div class="card"><h3>فيديوهات "شوفي بالفيديو"</h3>' + lines("مسارات الفيديوهات", "videos", S.videos, "(كل فيديو في سطر، مثلاً videos/v2.mp4)") + "</div>" +
      '<div class="card"><h3>الموديلات المميزة</h3><p class="muted">بتختارها من صفحة تعديل كل موديل: "على الشماعة"، "القطع الجديدة"، "اختيارات الموسم".</p></div>';
    bindFields($("#view"), ["announcements", "videos"]);
  }
  function viewStore() {
    const T = S.theme || (S.theme = { navy: "#093d66", copper: "#a87a58", cream: "#f7f2ea" });
    const sw = (k, l) => '<div class="field"><label>' + l + '</label><div class="swatch"><input type="color" data-color="' + k + '" value="' + esc(T[k]) + '"><input data-k="theme.' + k + '" value="' + esc(T[k]) + '" dir="ltr" style="max-width:130px"></div></div>';
    $("#view").innerHTML = '<div class="page-head"><h1>الألوان وبيانات المتجر</h1></div>' +
      '<div class="card"><h3>ألوان المتجر</h3><div class="grid2">' + sw("navy", "اللون الأساسي (الكحلي)") + sw("copper", "لون الزراير (النحاسي)") + sw("cream", "لون الخلفية") + '</div><button class="btn btn-light" id="resetTheme">رجّع الألوان الأصلية</button></div>' +
      '<div class="card"><h3>اسم المتجر</h3><div class="grid2">' + field("الاسم", "name", S.name) + field("الجملة التعريفية", "tagline", S.tagline) + "</div></div>" +
      '<div class="card"><h3>التواصل</h3><div class="grid2">' +
        field("رقم الواتساب (دولي)", "whatsapp", S.whatsapp, { ltr: true, hint: "مثلاً 201501008189" }) + field("رقم الواتساب (للعرض)", "phoneDisplay", S.phoneDisplay, { ltr: true }) +
        field("الإيميل", "email", S.email, { ltr: true }) + field("العملة", "currency", S.currency) +
        field("لينك فيسبوك", "facebook", S.facebook, { ltr: true }) + field("لينك إنستجرام", "instagram", S.instagram, { ltr: true }) + "</div></div>" +
      '<div class="card"><h3>الدفع والسياسات</h3>' + lines("طرق الدفع", "payment", S.payment) + lines("الاستبدال والاسترجاع", "policy", S.policy) +
        '<label class="checks"><input type="checkbox" id="rvOn"' + (S.reviewsEnabled !== false ? " checked" : "") + '> إظهار آراء الزباين وفورم التقييم في صفحة الموديل</label></div>';
    bindFields($("#view"), ["payment", "policy"]);
    $$("[data-color]").forEach((el) => el.addEventListener("input", () => { S.theme[el.dataset.color] = el.value; $('[data-k="theme.' + el.dataset.color + '"]').value = el.value; markDirty(); }));
    $$('[data-k^="theme."]').forEach((el) => el.addEventListener("input", () => { if (/^#[0-9a-f]{6}$/i.test(el.value)) $('[data-color="' + el.dataset.k.slice(6) + '"]').value = el.value; }));
    $("#resetTheme").onclick = () => { S.theme = { navy: "#093d66", copper: "#a87a58", cream: "#f7f2ea" }; markDirty(); viewStore(); };
    $("#rvOn").onchange = (e) => { S.reviewsEnabled = e.target.checked; markDirty(); };
  }
  function viewSizes() {
    $("#view").innerHTML = '<div class="page-head"><h1>المقاسات والأسئلة</h1></div>' +
      '<div class="card"><h3>اختيارات المقاس</h3>' + lines("المقاسات اللي بتظهر للزبونة", "sizes", S.sizes) + "</div>" +
      tableEditor("جدول المقاسات", "sizeChart", [{ k: "size", l: "المقاس" }, { k: "weight", l: "الوزن" }, { k: "width", l: "العرض من الباط للباط" }, { k: "note", l: "ملاحظة" }], { size: "", weight: "", width: "", note: "" }) +
      tableEditor("الأسئلة الشائعة", "faq", [{ k: "q", l: "السؤال" }, { k: "a", l: "الإجابة", area: true, w: "2fr" }], { q: "", a: "" });
    bindFields($("#view"), ["sizes"]); bindTables($("#view"), viewSizes);
  }
  function viewCategories() {
    $("#view").innerHTML = '<div class="page-head"><h1>الأقسام</h1></div><p class="muted">"النوع" هو اللي بيتربط بيه المنتج، و"الاسم" هو اللي بيظهر في القائمة. القسم اللي عليه منتجات مقفول ضد الحذف 🔒، وتقدر تغيّر اسمه عادي.</p>' +
      tableEditor("الأقسام بالترتيب", "categories", [{ k: "type", l: "النوع (مثلاً عباية)" }, { k: "label", l: "الاسم في القائمة (مثلاً عبايات)" }, { k: "labelEn", l: "English name" }], { type: "", label: "", labelEn: "" });
    (S.categories || []).forEach((c, i) => { const n = P.filter((p) => p.type === c.type && !p.archived).length; const del = $('[data-table="categories"] [data-del="' + i + '"]'); const typ = $('[data-table="categories"] [data-t="' + i + '"][data-c="type"]');
      if (n) { if (del) { del.disabled = true; del.textContent = "🔒"; del.title = n + " منتج على القسم ده"; } if (typ) { typ.disabled = true; typ.title = "مقفول: عليه " + n + " منتج"; } } });
    bindTables($("#view"), viewCategories);
  }
  function viewAdvanced() {
    $("#view").innerHTML = '<div class="page-head"><h1>متقدم</h1></div>' +
      '<div class="card"><h3>الكود</h3><p>الكود كله على حسابك في GitHub وإنت صاحبه: <a href="https://github.com/' + OWNER + "/" + REPO + '" target="_blank" rel="noopener">github.com/' + OWNER + "/" + REPO + "</a>. المنتجات والطلبات والمخزون في قاعدة البيانات، وتصميم الموقع والصور في GitHub.</p></div>" +
      '<div class="card"><h3>إعدادات الموقع (JSON)</h3><p class="muted">للتعديلات الكبيرة. أي غلطة في الصيغة بتتمنع قبل التطبيق.</p><div class="field"><textarea class="code" id="rawS"></textarea></div>' +
      '<button class="btn btn-dark" id="applyRaw">تطبيق</button> <span class="err" id="rawErr" hidden></span></div>';
    $("#rawS").value = JSON.stringify(S, null, 1);
    $("#applyRaw").onclick = () => { try { const ns = JSON.parse($("#rawS").value); if (typeof ns !== "object" || Array.isArray(ns)) throw new Error("لازم يكون كائن { ... }"); S = ns; markDirty(); $("#rawErr").hidden = true; toast("اتطبق — دوس نشر"); } catch (e) { $("#rawErr").textContent = "في غلطة: " + e.message; $("#rawErr").hidden = false; } };
  }
  function viewShipping() {
    if (!S.governorates) S.governorates = []; if (!S.shippingCompanies) S.shippingCompanies = [];
    $("#view").innerHTML = '<div class="page-head"><h1>الشحن والمحافظات</h1></div>' +
      '<div class="alert blue">المصاريف دي بتظهر للزبونة في السلة أول ما تختار المحافظة والمدينة، والسيرفر بيحسبها تاني ساعة الطلب. لو الخانة فاضية، بيظهر "يتأكد على الواتساب".</div>' +
      '<div class="card"><h3>إعدادات عامة</h3><div class="grid2">' + field("شحن مجاني للطلبات من (ج.م، فاضي = مفيش)", "freeShippingOver", S.freeShippingOver ?? "") + field("مدة حجز المخزون للطلب الجديد (ساعات)", "reserveHours", S.reserveHours ?? 48) + "</div></div>" +
      '<div class="card"><h3>المحافظات والمدن</h3><div class="toolbar"><input id="allFee" type="number" min="0" placeholder="سعر واحد لكل المحافظات" style="max-width:240px;flex:0 1 auto"><button class="btn btn-light" id="applyAll">طبّق على الكل</button><button class="btn btn-light" id="addGov">+ محافظة</button></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>المحافظة</th><th>مصاريف الشحن (ج.م)</th><th>مدة التوصيل</th><th>المدن/المناطق (اختياري، سعر خاص: اسم=سعر)</th><th>متاحة</th></tr></thead><tbody>' +
      S.governorates.map((g, i) => "<tr><td><input data-g=\"" + i + "\" data-gk=\"name\" value=\"" + esc(g.name) + "\"></td><td><input type=\"number\" min=\"0\" data-g=\"" + i + "\" data-gk=\"fee\" value=\"" + esc(g.fee ?? "") + "\" placeholder=\"يتأكد\"></td><td><input data-g=\"" + i + "\" data-gk=\"days\" value=\"" + esc(g.days || "") + "\"></td><td><input data-g=\"" + i + "\" data-gk=\"cities\" value=\"" + esc((g.cities || []).map((c) => c.name + (c.fee !== "" && c.fee != null ? "=" + c.fee : "")).join("، ")) + "\" placeholder=\"مدينة نصر، التجمع=80\"></td><td><input type=\"checkbox\" data-g=\"" + i + "\" data-gk=\"active\"" + (g.active !== false ? " checked" : "") + " style=\"width:auto\"></td></tr>").join("") + "</tbody></table></div></div>" +
      tableEditor("شركات الشحن", "shippingCompanies", [{ k: "name", l: "اسم الشركة" }, { k: "phone", l: "رقم التواصل" }, { k: "track", l: "لينك تتبع (اختياري)" }, { k: "active", l: "شغالة (1/0)", w: "90px" }], { name: "", phone: "", track: "", active: "1" }) +
      '<div class="card"><h3>كلام الشحن في الموقع</h3>' + lines("سطور الشحن اللي بتظهر في صفحة المنتج والمعلومات", "shipping", S.shipping) + "</div>";
    $$("[data-g]").forEach((el) => el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
      const g = S.governorates[+el.dataset.g], k = el.dataset.gk;
      if (k === "active") g.active = el.checked; else if (k === "fee") g.fee = el.value === "" ? "" : Number(el.value);
      else if (k === "cities") g.cities = el.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean).map((x) => { const [n, f] = x.split("="); return { name: n.trim(), fee: f === undefined || f.trim() === "" ? "" : Number(f) }; });
      else g[k] = el.value;
      markDirty();
    }));
    $("#applyAll").onclick = () => { const v = $("#allFee").value; if (v === "") return; S.governorates.forEach((g) => (g.fee = Number(v))); markDirty(); viewShipping(); };
    $("#addGov").onclick = () => { S.governorates.push({ name: "محافظة جديدة", fee: "", days: "", active: true, cities: [] }); markDirty(); viewShipping(); };
    bindFields($("#view"), ["shipping"]); bindTables($("#view"), viewShipping);
    $$('[data-k="freeShippingOver"],[data-k="reserveHours"]').forEach((el) => el.addEventListener("input", () => { S[el.dataset.k] = el.value === "" ? null : Number(el.value); markDirty(); }));
  }

/* ---- 80-system.js ---- */
VIEWS.users = async function () {
  let d; try { d = await api("/api/login?a=users"); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "users") return;
  $("#view").innerHTML = '<div class="page-head"><h1>المستخدمين والأدوار</h1><div class="acts"><button class="btn btn-light" id="rNew">+ دور مخصص</button><button class="btn btn-dark" id="uNew">+ مستخدم</button></div></div>' +
    '<p class="muted">الصلاحيات بتتطبق على السيرفر نفسه، مش بس بتخفي الزراير. محدش يقدر يغيّر دوره بنفسه، وإدارة المستخدمين والنسخ الاحتياطي وسجل النشاط للمالك بس.</p>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الاسم</th><th>الإيميل</th><th>الدور</th><th>صلاحيات إضافية</th><th>الحالة</th><th></th></tr></thead><tbody>' +
    '<tr><td><b>المالك</b></td><td class="ltr">' + esc(ME.user.email) + '</td><td>Super Admin</td><td>كل الصلاحيات</td><td><span class="st" style="--bg:#dff3e6;--fg:#237a46">شغال</span></td><td></td></tr>' +
    d.users.map((u) => "<tr><td>" + esc(u.name || "—") + '</td><td class="ltr">' + esc(u.email) + "</td><td>" + esc(u.role_name || u.role) + "</td><td>" + ((u.extra_perms || []).length || "—") + "</td><td>" + (u.active ? '<span class="st" style="--bg:#dff3e6;--fg:#237a46">شغال</span>' : '<span class="st" style="--bg:#eee;--fg:#666">موقوف</span>') + '</td><td><button class="icon" data-u="' + esc(u.email) + '">✎</button></td></tr>').join("") + "</tbody></table></div>" +
    '<h2 style="margin:22px 0 10px;font-size:22px">الأدوار</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>الدور</th><th>عدد الصلاحيات</th><th></th></tr></thead><tbody>' +
    d.roles.map((r) => "<tr><td>" + esc(r.name) + (r.builtin ? ' <span class="bd">جاهز</span>' : "") + "</td><td>" + (r.perms || []).length + '</td><td><button class="icon" data-r="' + esc(r.id) + '">✎</button></td></tr>').join("") + "</tbody></table></div>";
  $("#uNew").onclick = () => userDlg({ role: "customer_service", active: true }, d);
  $("#rNew").onclick = () => roleDlg({ perms: ["dashboard:view"] });
  $$("[data-u]").forEach((b) => (b.onclick = () => userDlg(d.users.find((u) => u.email === b.dataset.u), d)));
  $$("[data-r]").forEach((b) => (b.onclick = () => roleDlg(d.roles.find((r) => r.id === b.dataset.r))));
};
function permMatrix(selected, prefix) {
  return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>القسم</th>' + ME.actions.map((a) => "<th>" + ACTION_LABEL[a] + "</th>").join("") + "</tr></thead><tbody>" +
    ME.modules.map((m) => "<tr><td>" + MODULE_LABEL[m] + "</td>" + ME.actions.map((a) => '<td><input type="checkbox" style="width:auto" data-' + prefix + '="' + m + ":" + a + '"' + (selected.includes(m + ":" + a) ? " checked" : "") + "></td>").join("") + "</tr>").join("") + "</tbody></table></div>";
}
function userDlg(u, d) {
  const isNew = !u.email;
  dialog('<div class="modal-head"><h2>' + (isNew ? "مستخدم جديد" : esc(u.name || u.email)) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
    '<div class="grid2"><div class="field"><label>الاسم</label><input id="uName" value="' + esc(u.name || "") + '"></div><div class="field"><label>الإيميل</label><input id="uEmail" dir="ltr" value="' + esc(u.email || "") + '"' + (isNew ? "" : " disabled") + "></div>" +
    '<div class="field"><label>الدور</label><select id="uRole">' + d.roles.map((r) => '<option value="' + esc(r.id) + '"' + (r.id === u.role ? " selected" : "") + ">" + esc(r.name) + "</option>").join("") + '</select></div><div class="field"><label>' + (isNew ? "الباسورد (10 حروف على الأقل)" : "باسورد جديد (فاضي = زي ما هو)") + '</label><input id="uPass" type="password" autocomplete="new-password" dir="ltr"></div></div>' +
    '<div class="field"><label>صلاحيات إضافية للمستخدم ده بس (فوق صلاحيات الدور)</label>' + permMatrix(u.extra_perms || [], "xp") + "</div>" +
    '<label class="checks"><input type="checkbox" id="uOn"' + (u.active !== false ? " checked" : "") + "> الحساب شغال</label></div>" +
    '<div class="modal-foot"><div>' + (isNew ? "" : '<button class="btn btn-danger" id="uDel">حذف</button>') + '</div><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="uOk">حفظ</button></div></div>', true);
  $("#uOk").onclick = async () => { try { await post("/api/login?a=user", { email: $("#uEmail").value, name: $("#uName").value, role: $("#uRole").value, password: $("#uPass").value, extra_perms: $$("[data-xp]:checked").map((x) => x.dataset.xp), active: $("#uOn").checked }); closeDlg(); toast("اتحفظ ✓"); VIEWS.users(); } catch (e) { toast(errMsg(e), true); } };
  const del = $("#uDel"); if (del) del.onclick = async () => { if (!confirm("تمسح المستخدم ده؟ هيخرج من كل الأجهزة.")) return; await api("/api/login?a=user&email=" + encodeURIComponent(u.email), { method: "DELETE" }); closeDlg(); VIEWS.users(); };
}
function roleDlg(r) {
  dialog('<div class="modal-head"><h2>' + (r.id ? "دور: " + esc(r.name) : "دور مخصص جديد") + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="field"><label>اسم الدور</label><input id="rName" value="' + esc(r.name || "") + '"></div>' + permMatrix(r.perms || [], "rp") + "</div>" +
    '<div class="modal-foot"><div>' + (r.id && !r.builtin ? '<button class="btn btn-danger" id="rDel">حذف</button>' : "") + '</div><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="rOk">حفظ</button></div></div>', true);
  $("#rOk").onclick = async () => { try { await post("/api/login?a=role", { id: r.id || "", name: $("#rName").value, perms: $$("[data-rp]:checked").map((x) => x.dataset.rp) }); closeDlg(); toast("اتحفظ ✓"); VIEWS.users(); } catch (e) { toast(errMsg(e), true); } };
  const del = $("#rDel"); if (del) del.onclick = async () => { try { await api("/api/login?a=role&id=" + encodeURIComponent(r.id), { method: "DELETE" }); closeDlg(); VIEWS.users(); } catch (e) { toast(errMsg(e), true); } };
}
VIEWS.account = async function () {
  const ua = (m) => { m = m || ""; const os = /iPhone|iPad/.test(m) ? "آيفون" : /Android/.test(m) ? "أندرويد" : /Windows/.test(m) ? "ويندوز" : /Mac/.test(m) ? "ماك" : "جهاز"; const br = /FBAN|FBAV/.test(m) ? "فيسبوك" : /Instagram/.test(m) ? "إنستجرام" : /Edg\//.test(m) ? "Edge" : /Chrome\//.test(m) ? "Chrome" : /Safari\//.test(m) ? "Safari" : /Firefox\//.test(m) ? "Firefox" : ""; return os + (br ? " · " + br : ""); };
  $("#view").innerHTML = '<div class="page-head"><h1>حسابي والجلسات</h1></div>' +
    '<div class="card"><h3>بياناتي</h3><p class="muted">' + esc(ME.user.email) + " — " + esc(ME.user.roleName) + "</p>" + (ME.db ? '<div class="grid2"><div class="field"><label>الاسم</label><input id="prName" value="' + esc(ME.user.name) + '"></div><div class="field"><label>رقم الموبايل</label><input id="prPhone" dir="ltr"></div></div><button class="btn btn-light" id="prOk">حفظ بياناتي</button>' : "") + "</div>" +
    (ME.db ? '<div class="card"><h3>تغيير الباسورد</h3><div class="grid2"><div class="field"><label>الباسورد الحالي</label><input id="pwCur" type="password" autocomplete="current-password" dir="ltr"></div><div class="field"><label>الباسورد الجديد (10 حروف على الأقل)</label><input id="pwNew" type="password" autocomplete="new-password" dir="ltr"></div></div><button class="btn btn-dark" id="pwOk">تغيير الباسورد</button> <span class="muted">هيخرّجك من كل الأجهزة التانية.</span></div>' +
      '<div class="card"><h3>الأجهزة الداخلة دلوقتي</h3><div id="sessBox" class="muted">جاري التحميل…</div></div>' + (isOwner() ? '<div class="card"><h3>محاولات الدخول الأخيرة</h3><div id="attBox" class="muted">جاري التحميل…</div></div>' : "")
      : '<div class="card"><p class="muted">الباسورد متسجل في إعدادات Vercel. لما توصّل قاعدة البيانات هتقدر تغيّره من هنا وتشوف الأجهزة الداخلة.</p></div>');
  if (!ME.db) return;
  $("#prOk").onclick = async () => { try { await post("/api/login?a=profile", { name: $("#prName").value, phone: $("#prPhone").value }); toast("اتحفظ ✓"); } catch (e) { toast(errMsg(e), true); } };
  $("#pwOk").onclick = async () => { try { await post("/api/login?a=password", { current: $("#pwCur").value, next: $("#pwNew").value }); $("#pwCur").value = $("#pwNew").value = ""; toast("الباسورد اتغير ✓"); loadSess(); } catch (e) { toast(e.message === "wrong" ? "الباسورد الحالي غلط" : errMsg(e), true); } };
  async function loadSess() {
    let list = []; try { list = (await api("/api/login?a=sessions")).sessions; } catch (e) { return; }
    const box = $("#sessBox"); if (!box) return; box.className = "";
    box.innerHTML = '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + (isOwner() ? "<th>الحساب</th>" : "") + "<th>الجهاز</th><th>آخر نشاط</th><th>دخل من</th><th></th></tr></thead><tbody>" +
      list.map((s) => "<tr>" + (isOwner() ? '<td class="ltr">' + esc(s.email) + "</td>" : "") + "<td>" + ua(s.ua) + (s.current ? ' <span class="st" style="--bg:#dff3e6;--fg:#237a46">الجهاز ده</span>' : "") + '<br><span class="muted ltr">' + esc(s.ip || "") + "</span></td><td>" + dt(s.seen) + "</td><td>" + dt(s.created) + "</td><td>" + (s.current ? "" : '<button class="btn btn-light" data-rev="' + esc(s.sid) + '">طرد</button>') + "</td></tr>").join("") + "</tbody></table></div>" +
      (list.length > 1 ? '<button class="btn btn-danger" id="revAll" style="margin-top:10px">خرّج كل الأجهزة التانية</button>' : "");
    $$("[data-rev]").forEach((b) => (b.onclick = async () => { await post("/api/login?a=revoke", { sid: b.dataset.rev }); loadSess(); }));
    const ra = $("#revAll"); if (ra) ra.onclick = async () => { if (!confirm("هتخرّج كل الأجهزة ما عدا الجهاز ده. متأكد؟")) return; await post("/api/login?a=revoke", { all: true }); loadSess(); };
  }
  loadSess();
  if (isOwner()) { try { const a = (await api("/api/login?a=attempts")).attempts; const box = $("#attBox"); if (box) { box.className = ""; box.innerHTML = '<div class="tbl-wrap" style="max-height:40vh"><table class="tbl"><thead><tr><th>الوقت</th><th>الإيميل</th><th>IP</th><th>النتيجة</th></tr></thead><tbody>' + a.map((x) => "<tr><td>" + dt(x.at) + '</td><td class="ltr">' + esc(x.email) + '</td><td class="ltr">' + esc(x.ip) + "</td><td>" + (x.ok ? '<span class="st" style="--bg:#dff3e6;--fg:#237a46">نجح</span>' : '<span class="st" style="--bg:#fbe1de;--fg:#b03a2e">فشل</span>') + "</td></tr>").join("") + "</tbody></table></div>"; } } catch (e) {} }
};
const ACT = { login: "دخول", logout: "خروج", password_change: "تغيير باسورد", session_revoke: "طرد جلسة", user_create: "إضافة مستخدم", user_update: "تعديل مستخدم/صلاحيات", user_delete: "حذف مستخدم", role_save: "تعديل دور", role_delete: "حذف دور",
  price_change: "تغيير سعر", product_update: "تعديل منتج", product_create: "إضافة منتج", product_duplicate: "نسخ منتج", products_import: "استيراد منتجات", order_update: "تحديث طلب", order_create_manual: "طلب يدوي", order_delete: "حذف طلب", orders_bulk_status: "تغيير حالة جماعي",
  export: "تصدير بيانات", return_update: "تحديث مرتجع", collection_update: "تحديث تحصيل", variant_update: "تعديل SKU", variants_sync: "تحديث المقاسات", coupon_create: "إضافة كوبون", coupon_update: "تعديل كوبون", coupon_delete: "حذف كوبون", customer_update: "تعديل عميلة", customers_delete: "حذف عملاء", backup_export: "نسخة احتياطية", publish_static: "نشر محتوى الموقع" };
VIEWS.audit = async function () {
  let logs = []; try { logs = (await D("audit")).logs; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "audit") return;
  const fmt = (o) => (o ? esc(JSON.stringify(o)).slice(0, 220) : "");
  $("#view").innerHTML = '<div class="page-head"><h1>سجل النشاط</h1><div class="acts"><button class="btn btn-light" id="auExp">تصدير CSV</button></div></div><p class="muted">مين عمل إيه وإمتى وعلى أنهي سجل، وقبل وبعد. الباسوردات والبيانات الشخصية مش بتتسجل.</p>' +
    '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الوقت</th><th>مين</th><th>العملية</th><th>على</th><th>قبل</th><th>بعد</th><th>IP</th></tr></thead><tbody>' +
    logs.map((l) => "<tr><td>" + dt(l.at) + '</td><td class="ltr">' + esc(l.actor || "") + "</td><td>" + esc(ACT[l.action] || l.action) + "</td><td>" + esc((l.entity || "") + (l.entity_id ? " " + l.entity_id : "")) + '</td><td class="muted ltr" style="font-size:11px;max-width:220px">' + fmt(l.before) + '</td><td class="muted ltr" style="font-size:11px;max-width:220px">' + fmt(l.after) + '</td><td class="ltr muted">' + esc(l.ip || "") + "</td></tr>").join("") + "</tbody></table></div>";
  $("#auExp").onclick = () => csvDownload("sham-audit", [["at", "actor", "action", "entity", "id", "before", "after", "ip"]].concat(logs.map((l) => [l.at, l.actor, l.action, l.entity, l.entity_id, JSON.stringify(l.before), JSON.stringify(l.after), l.ip])));
};
VIEWS.usage = async function () {
  let u; try { u = await D("usage"); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(errMsg(e)) + "</div>"; return; }
  if (tab !== "usage") return;
  const meter = (label, used, limit, unit, note) => { const pct = Math.min(100, (used / limit) * 100), col = pct >= 95 ? "#b03a2e" : pct >= 85 ? "#d35400" : pct >= 70 ? "#a8650f" : "#237a46";
    return '<div class="panel"><h3>' + label + ' <span class="pill" style="background:' + col + ';color:#fff">' + pct.toFixed(1) + '%</span></h3><div class="meter"><i style="width:' + pct + "%;background:" + col + '"></i></div><p class="muted">' + used.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " من " + limit.toLocaleString("en-US") + " " + unit + (pct >= 70 ? " — <b style=\"color:" + col + "\">" + (pct >= 95 ? "قربت جداً على الحد، هبلغك باقتراحات قبل أي ترقية" : pct >= 85 ? "تعدّت 85%" : "تعدّت 70%") + "</b>" : "") + (note ? "<br>" + note : "") + "</p></div>"; };
  const c = u.counts;
  $("#view").innerHTML = '<div class="page-head"><h1>الاستهلاك والنسخ الاحتياطي</h1></div><p class="muted">الحدود المجانية الحالية. التنبيه بيظهر عند 70% و85% و95%. مفيش أي ترقية أو فوترة بتتفعل لوحدها.</p>' +
    '<div class="grid-2">' + meter("قاعدة البيانات (Neon Free)", u.db.bytes / 1048576, 1024, "MB", "ساعات التشغيل الشهرية (100 CU-hour) بتتشاف من لوحة Neon نفسها، لأنها مش متاحة من جوه القاعدة.") +
      (u.repo ? meter("مساحة الكود والصور على GitHub", u.repo.sizeKB / 1024, 1024, "MB", "الحد ده إرشادي: GitHub بينصح يفضل المستودع أقل من 1 جيجا. لو قربنا منه، الصور هتتنقل لتخزين منفصل (Cloudinary أو R2) بخطة ترحيل وتكلفة واضحة قبل أي تنفيذ.") : '<div class="panel"><h3>GitHub</h3><p class="muted">مفتاح GitHub مش متحط.</p></div>') + "</div>" +
    '<div class="panel"><h3>الأعداد</h3>' + [["المنتجات", c.products], ["الصور المربوطة بمنتجات", u.images], ["ألوان×مقاسات", c.variants], ["الطلبات", c.orders], ["طلبات الشهر ده", c.orders_month], ["العملاء", c.customers], ["حركات المخزون", c.movements], ["سجل النشاط", c.audit]].map(([l, v]) => '<div class="lrow"><span>' + l + '</span><span class="pill">' + (v ?? "—") + "</span></div>").join("") + "</div>" +
    (u.neon && !u.neon.error ? meter("ساعات تشغيل Neon (الشهر الحالي، من Neon API)", (u.neon.computeSeconds || 0) / 3600, u.limits.neonComputeHours, "CU-hour", "آخر قراءة: " + dt(u.neon.at)) :
      '<div class="panel"><h3>ساعات تشغيل Neon</h3><p class="muted">' + (u.neon && u.neon.error ? "مقدرتش أقرا من Neon API (" + esc(u.neon.error) + ")." : "مش متاحة: محتاجة <code>NEON_API_KEY</code> و<code>NEON_PROJECT_ID</code> في إعدادات الاستضافة.") + " مش هيظهر هنا أي رقم تقديري.</p></div>") +
    '<div class="panel" id="readyBox"><h3>جاهزية الطلبات الإنتاجية</h3><p class="muted">جاري الفحص…</p></div>' +
    '<div class="panel"><h3>التحقق من الترحيل</h3><p class="muted">مقارنة كل منتج حقل بحقل (الكود، الاسم، القسم، السعر، الألوان، الوصف، الصور، العلامات) بين products.js وقاعدة البيانات. أي تعديل عملته بعد النقل هيظهر هنا كفرق طبيعي.</p><button class="btn btn-light" id="vmBtn">افحص الترحيل</button><div id="vmOut"></div></div>' +
    '<div class="panel"><h3>الترافيك وVercel</h3><p class="muted">Vercel مابيدّيش أرقام الاستهلاك من غير مفتاح خاص بيه. هتلاقيها في لوحة Vercel، تحت Usage. الموقع بيخفّف الحمل: الكتالوج بيتخزّن مؤقتاً 60 ثانية، ومفيش أي تحديث شغال في الخلفية.</p></div>' +
    '<div class="panel"><h3>النسخ الاحتياطي والتصدير</h3><p>نسخة كاملة من قاعدة البيانات (منتجات، مخزون وحركاته، طلبات، عملاء، مرتجعات، كوبونات، تقييمات، أدوار، سجل النشاط) بصيغة JSON، ومن غير باسوردات.</p><div class="qa"><button id="bkJson">تنزيل نسخة JSON كاملة</button><button data-go="orders">تصدير الطلبات (من صفحة الطلبات)</button><button data-go="products">تصدير المنتجات</button><button data-go="inventory">تصدير المخزون</button><button data-go="customers">تصدير العملاء</button></div>' +
      '<p class="muted">Neon نفسه بيحتفظ بنقطة استرجاع لآخر فترة (Point-in-time restore) حسب خطته.</p>' + (u.counts.products === 0 ? '<button class="btn btn-dark" id="impStatic2">نقل المنتجات الحالية من products.js</button>' : "") + "</div>";
  $("#vmBtn").onclick = async () => { try { const r = await D("verify_migration"); $("#vmOut").innerHTML = '<p>' + r.source + " منتج في الملف، " + r.db + " في القاعدة. ناقص: " + r.missing.length + "، زيادة: " + r.extra.length + "، فروق حقول: " + r.diffCount + "</p>" + (r.diffs.length ? '<div class="tbl-wrap" style="max-height:40vh"><table class="tbl"><thead><tr><th>المنتج</th><th>الحقل</th><th>في الملف</th><th>في القاعدة</th></tr></thead><tbody>' + r.diffs.map((x) => '<tr><td class="ltr">' + esc(x.id) + "</td><td>" + esc(x.field) + '</td><td class="ltr" style="font-size:12px">' + esc(JSON.stringify(x.source)) + '</td><td class="ltr" style="font-size:12px">' + esc(JSON.stringify(x.db)) + "</td></tr>").join("") + "</tbody></table></div>" : '<p style="color:#237a46">✓ مطابق حقل بحقل</p>'); } catch (e) { toast(errMsg(e), true); } };
  (async () => { try { const r = await D("readiness"); const box = $("#readyBox"); if (!box) return;
    box.innerHTML = "<h3>جاهزية الطلبات الإنتاجية " + (r.live ? '<span class="st" style="--bg:#dff3e6;--fg:#237a46">الطلبات شغالة</span>' : '<span class="st" style="--bg:#fff1dc;--fg:#a8650f">الطلبات بالواتساب بس</span>') + '</h3><p class="muted">البيئة دي: <b>' + (r.env === "production" ? "الإنتاج" : r.env === "preview" ? "نسخة التجربة (الطلبات متاحة للاختبار ومش بتتحسب)" : "تطوير") + "</b>. في الإنتاج، الطلبات مش بتتسجل في النظام غير لما الشروط دي تكمل وتفعّلها، ولحد كده بتوصل على الواتساب زي ما هي دلوقتي.</p>" +
      r.checks.map((c) => '<div class="lrow"><span>' + (c.ok ? "✅ " : "⛔ ") + esc(c.label) + '<br><small class="muted">' + esc(c.detail) + "</small></span></div>").join("") + (r.warnings.length ? '<p class="muted">⚠️ ' + r.warnings.map(esc).join("<br>") + "</p>" : "") +
      (r.env === "production" ? (r.live ? '<button class="btn btn-danger" id="liveOff">إيقاف الطلبات (رجوع للواتساب بس)</button>' : '<button class="btn btn-dark" id="liveOn"' + (r.checks.every((c) => c.ok) ? "" : " disabled") + ">تفعيل الطلبات الإنتاجية</button>") : "");
    const on = $("#liveOn"), off = $("#liveOff");
    if (on) on.onclick = async () => { if (!confirm("تفعيل تسجيل الطلبات الحقيقية وحجز المخزون؟")) return; try { await DP("orders_mode", { live: true }); toast("الطلبات اتفعلت ✓"); VIEWS.usage(); } catch (e) { toast(errMsg(e), true); } };
    if (off) off.onclick = async () => { try { await DP("orders_mode", { live: false }); toast("الطلبات رجعت للواتساب بس"); VIEWS.usage(); } catch (e) { toast(errMsg(e), true); } };
  } catch (e) {} })();
  $("#bkJson").onclick = async () => { try { jsonDownload("sham-backup", await D("backup")); toast("اتنزلت ✓"); } catch (e) { toast(errMsg(e), true); } };
  if ($("#impStatic2")) $("#impStatic2").onclick = async () => { try { const r = await DP("products_import", { source: "static" }); toast("اتنقل " + r.after + " من " + r.source); VIEWS.usage(); } catch (e) { toast(errMsg(e), true); } };
};

/* ---- 99-boot.js ---- */
start();

})();
