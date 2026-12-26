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
