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
