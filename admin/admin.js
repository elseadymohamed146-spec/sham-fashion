(function () {
  "use strict";
  const OWNER = "elseadymohamed146-spec", REPO = "sham-fashion"; let BRANCH = "main";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const money = (n) => (n == null ? "—" : Math.round(n).toLocaleString("en-US") + " ج.م");
  const dt = (t) => new Date(t).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  const day = (t) => new Date(t).toLocaleDateString("ar-EG", { day: "numeric", month: "short", year: "numeric" });
  try { localStorage.removeItem("sham_admin_token"); } catch (e) {}

  const STATUS = {
    new: { l: "جديد", bg: "#e6f0fb", fg: "#1f5fa8" },
    confirmed: { l: "تم التأكيد", bg: "#efe8fb", fg: "#6a3fb5" },
    preparing: { l: "قيد التجهيز", bg: "#fff1dc", fg: "#a8650f" },
    shipped: { l: "مع شركة الشحن", bg: "#e3f4f6", fg: "#127481" },
    onway: { l: "في الطريق للعميلة", bg: "#e1f1ff", fg: "#0b62a8" },
    delivered: { l: "تم التسليم", bg: "#dff3e6", fg: "#237a46" },
    cancelled: { l: "ملغي", bg: "#fbe1de", fg: "#b03a2e" },
    returned: { l: "مرتجع", bg: "#f2e6e6", fg: "#7e3b3b" }
  };
  const CHANNEL = { website: "الموقع", facebook: "فيسبوك", instagram: "إنستجرام", whatsapp: "واتساب", tiktok: "تيك توك", telegram: "تليجرام", shop: "المحل", phone: "تليفون" };
  const PERM_LABEL = { dashboard: "لوحة المؤشرات", orders: "الطلبات", catalog: "الموديلات والأقسام والمقاسات", customers: "العملاء والتقييمات", marketing: "الكوبونات", shipping: "الشحن والمحافظات", content: "الواجهة والألوان وبيانات المتجر", advanced: "متقدم" };
  const stBadge = (s) => { const x = STATUS[s] || { l: s, bg: "#eee", fg: "#333" }; return '<span class="st" style="--bg:' + x.bg + ";--fg:" + x.fg + '">' + x.l + "</span>"; };

  const I = (d) => '<svg viewBox="0 0 24 24">' + d + "</svg>";
  const ICONS = {
    dashboard: I('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    orders: I('<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),
    products: I('<path d="m12 3 8 4v10l-8 4-8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/>'),
    categories: I('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
    sizes: I('<path d="M3 17 17 3l4 4L7 21H3z"/><path d="m13 7 2 2M10 10l2 2M7 13l2 2"/>'),
    coupons: I('<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z"/><path d="M14 4v16"/>'),
    customers: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
    shipping: I('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    home: I('<path d="M4 20h4l11-11-4-4L4 16z"/><path d="m13 7 4 4"/>'),
    store: I('<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16" cy="10" r="1.3"/><path d="M12 21a3 3 0 0 1 0-6h2"/>'),
    users: I('<path d="M12 3 4 6v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V6z"/>'),
    account: I('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    advanced: I('<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>')
  };
  const NAV = [
    { id: "dashboard", label: "لوحة المؤشرات", perm: "dashboard" },
    { id: "orders", label: "الطلبات", perm: "orders" },
    { id: "products", label: "الموديلات", perm: "catalog", gh: 1 },
    { id: "categories", label: "الأقسام", perm: "catalog", gh: 1 },
    { id: "sizes", label: "المقاسات والأسئلة", perm: "catalog", gh: 1 },
    { id: "coupons", label: "الكوبونات والعروض", perm: "marketing" },
    { id: "customers", label: "العملاء والتقييمات", perm: "customers" },
    { id: "shipping", label: "الشحن والمحافظات", perm: "shipping", gh: 1 },
    { sep: 1 },
    { id: "home", label: "تعديل الواجهة", perm: "content", gh: 1 },
    { id: "store", label: "الألوان وبيانات المتجر", perm: "content", gh: 1 },
    { sep: 1 },
    { id: "users", label: "المشرفين والصلاحيات", perm: "users" },
    { id: "account", label: "حسابي والجلسات", perm: "*" },
    { id: "advanced", label: "متقدم", perm: "advanced", gh: 1 }
  ];
  let ME = null; // {user, db, github, perms, sid}
  const can = (perm) => perm === "*" || (ME && (ME.user.role === "owner" || ME.user.perms.includes(perm)));

  async function api(path, opts = {}) {
    const res = await fetch(path, { ...opts, credentials: "same-origin", headers: opts.body ? { "Content-Type": "application/json" } : {} });
    let data = {}; try { data = await res.json(); } catch (e) {}
    if (res.status === 401 && !path.startsWith("/api/login")) { showLogin("انتهت الجلسة، ادخل تاني."); throw new Error("login"); }
    if (!res.ok) { const e = new Error(data.error || data.message || res.status); e.status = res.status; throw e; }
    return data;
  }
  const post = (path, body) => api(path, { method: "POST", body: JSON.stringify(body) });
  /* ---------- GitHub ---------- */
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


  /* ---------- state ---------- */
  let P = [], S = {}, P0 = "", S0 = "";
  let pending = {};          // path -> {b64, url}  new images waiting to be saved
  let deleted = new Set();   // image paths to delete on save
  let tab = "dashboard";
  let contentErr = "";

  const dirty = () => !!P0 && (JSON.stringify(P) !== P0 || JSON.stringify(S) !== S0 || Object.keys(pending).length || deleted.size);
  function markDirty() { $("#savebar").hidden = !dirty(); }
  function toast(m, bad) { const t = $("#toast"); t.textContent = m; t.className = "toast" + (bad ? " bad" : ""); t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 3500); }
  const imgUrl = (path) => (pending[path] ? pending[path].url : "/" + path);

  /* ---------- login ---------- */
  async function loadContent() {
    contentErr = "";
    if (!ME.github) { contentErr = "github"; return; }
    try {
      const [pt, st] = await Promise.all([readFile("products.js"), readFile("config.js")]);
      P = parseData(pt); S = parseData(st); P0 = JSON.stringify(P); S0 = JSON.stringify(S);
    } catch (e) { contentErr = e.message || "load"; }
  }
  async function start() {
    try {
      const s = await fetch("/api/login", { credentials: "same-origin" });
      if (s.status === 503) return showLogin("لسه الإيميل والباسورد ماتظبطوش في إعدادات Vercel.");
      if (s.status !== 200) return showLogin();
      ME = await s.json(); BRANCH = ME.branch || "main";
      await loadContent();
      $("#login").hidden = true; $("#app").hidden = false;
      $("#repoLink").href = "https://github.com/" + OWNER + "/" + REPO;
      $("#meEmail").textContent = ME.user.email;
      $("#roleBadge").textContent = (ME.user.role === "owner" ? "المالك" : "مشرف") + (BRANCH !== "main" ? " · نسخة تجربة (" + BRANCH + ")" : "");
      const first = NAV.find((n) => n.id && can(n.perm));
      if (!can((NAV.find((n) => n.id === tab) || {}).perm)) tab = first.id;
      const h = location.hash.slice(1); if (NAV.some((n) => n.id === h && can(n.perm))) tab = h;
      drawNav(); render();
      clearInterval(start.t); start.t = setInterval(refreshBadge, 60e3);
    } catch (e) {
      showLogin("حصلت مشكلة في الاتصال: " + e.message);
    }
  }
  function showLogin(msg) {
    $("#app").hidden = true; $("#login").hidden = false;
    $("#loginErr").hidden = !msg; $("#loginErr").textContent = msg || "";
  }
  $("#loginForm").onsubmit = async (e) => {
    e.preventDefault();
    const email = $("#emailInput").value.trim(), password = $("#passInput").value;
    if (!email || !password) return;
    $("#loginBtn").disabled = true; $("#loginErr").hidden = true;
    try {
      const r = await fetch("/api/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
      if (r.status === 200) { $("#passInput").value = ""; await start(); }
      else showLogin(r.status === 401 ? "الإيميل أو الباسورد غلط." : r.status === 429 ? "محاولات كتير. استنى 10 دقايق وجرب تاني." : r.status === 503 ? "لسه الإيميل والباسورد ماتظبطوش في إعدادات Vercel." : "حصلت مشكلة، جرب تاني.");
    } catch (err) { showLogin("مفيش اتصال، جرب تاني."); }
    finally { $("#loginBtn").disabled = false; }
  };
  $("#logoutBtn").onclick = () => {
    if (dirty() && !confirm("فيه تغييرات ماتحفظتش. تخرج برضه؟")) return;
    fetch("/api/login", { method: "DELETE", credentials: "same-origin" }).finally(() => { P0 = ""; ME = null; showLogin(); });
  };
  $("#refreshBtn").onclick = async () => {
    if (dirty() && !confirm("فيه تغييرات ماتحفظتش هتضيع. تحدّث برضه؟")) return;
    pending = {}; deleted = new Set(); await loadContent(); render(); toast("اتحدّث");
  };
  addEventListener("beforeunload", (e) => { if (dirty()) { e.preventDefault(); e.returnValue = ""; } });

  /* ---------- save (content → GitHub → Vercel) ---------- */
  $("#saveBtn").onclick = async () => {
    const btn = $("#saveBtn"); btn.disabled = true; $("#saveMsg").textContent = "جاري الحفظ…";
    try {
      const used = new Set(P.flatMap((p) => p.images || []));
      const files = Object.keys(pending).filter((p) => used.has(p)).map((p) => ({ path: p, b64: pending[p].b64 }));
      const dels = [...deleted].filter((p) => !used.has(p) && !pending[p]);
      P.forEach((p) => { p.image = (p.images || [])[0] || ""; p.image2 = (p.images || [])[1] || ""; });
      files.push({ path: "products.js", b64: textToB64("// بيانات الموديلات — بتتعدل من لوحة التحكم /admin\nwindow.PRODUCTS = " + JSON.stringify(P, null, 1) + ";\n") });
      files.push({ path: "config.js", b64: textToB64("// إعدادات المتجر — بتتعدل من لوحة التحكم /admin (أو يدوياً هنا بنفس الصيغة)\nwindow.STORE = " + JSON.stringify(S, null, 1) + ";\n") });
      await commit("تعديل من لوحة التحكم — " + ME.user.name, files, dels);
      Object.values(pending).forEach((x) => URL.revokeObjectURL(x.url));
      pending = {}; deleted = new Set(); P0 = JSON.stringify(P); S0 = JSON.stringify(S);
      markDirty(); render();
      toast("اتحفظ ✓ الموقع هيتحدث خلال دقيقة تقريباً");
    } catch (e) {
      toast(e.status === 403 ? "مالكش صلاحية تعدّل محتوى الموقع" : "الحفظ ماتمش: " + e.message, true);
    } finally { btn.disabled = false; $("#saveMsg").textContent = "فيه تغييرات على محتوى الموقع لسه ماتحفظتش"; }
  };
  $("#discardBtn").onclick = () => {
    if (!confirm("هترجّع كل التغييرات اللي ماتحفظتش. متأكد؟")) return;
    P = JSON.parse(P0); S = JSON.parse(S0);
    Object.values(pending).forEach((x) => URL.revokeObjectURL(x.url)); pending = {}; deleted = new Set();
    markDirty(); render();
  };

  /* ---------- navigation ---------- */
  function drawNav() {
    $("#tabs").innerHTML = NAV.filter((n) => n.sep || can(n.perm)).map((n) => n.sep ? '<div class="sep"></div>' :
      '<button data-tab="' + n.id + '" class="' + (n.id === tab ? "on" : "") + '">' + ICONS[n.id] + "<span>" + n.label + "</span>" + (n.id === "orders" ? '<span class="cnt" id="newCnt" hidden></span>' : "") + "</button>").join("")
      .replace(/(<div class="sep"><\/div>)+$/, "");
    refreshBadge();
  }
  async function refreshBadge() {
    if (!ME.db || !can("orders")) return;
    try { const d = await api("/api/data?a=orders"); const n = d.orders.filter((o) => o.status === "new").length; const b = $("#newCnt"); if (b) { b.textContent = n; b.hidden = !n; } } catch (e) {}
  }
  $("#tabs").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tab = b.dataset.tab; history.replaceState(null, "", "#" + tab);
    $$("#tabs button").forEach((x) => x.classList.toggle("on", x === b)); closeSide(); render(); scrollTo(0, 0);
  };
  const closeSide = () => { $("#side").classList.remove("open"); $("#scrimA").hidden = true; };
  $("#burger").onclick = () => { $("#side").classList.add("open"); $("#scrimA").hidden = false; };
  $("#scrimA").onclick = closeSide;

  const VIEWS = {};
  function render() {
    const nav = NAV.find((n) => n.id === tab);
    if (nav.gh && contentErr) { $("#view").innerHTML = contentErr === "github" ? setupGithub() : '<div class="alert">مقدرتش أحمّل محتوى الموقع: ' + esc(contentErr) + "</div>"; return markDirty(); }
    VIEWS[tab]();
    markDirty();
  }
  const types = () => (S.categories || []).map((c) => c.type);
  const label = (t) => ((S.categories || []).find((c) => c.type === t) || { label: t }).label;

  function setupDb() {
    return '<div class="setup"><h3>محتاجين نوصّل قاعدة البيانات الأول</h3><p>الطلبات والعملاء والتقييمات والكوبونات والمشرفين بيتخزنوا في قاعدة بيانات مجانية على Vercel. توصيلها بياخد دقيقتين:</p><ol>' +
      "<li>افتح Vercel، وبعدين مشروع <b>sham-fashion</b>، وبعدين تبويب <b>Storage</b>.</li>" +
      "<li>اختار <b>Upstash for Redis</b> (أو Redis)، ودوس <b>Create</b>، واختار الخطة المجانية Free، والمنطقة Frankfurt.</li>" +
      "<li>لما يسألك تربطها بمشروع، اختار <b>sham-fashion</b> ودوس <b>Connect</b>.</li>" +
      "<li>روح <b>Deployments</b> واعمل <b>Redeploy</b> لآخر نسخة، وبعدين ارجع هنا ودوس تحديث.</li></ol>" +
      '<p class="muted">لحد ما تتوصل، المتجر شغال عادي والطلبات بتوصل على الواتساب، بس مش هتتسجل هنا.</p></div>';
  }
  function setupGithub() {
    return '<div class="setup"><h3>محتاجين مفتاح GitHub عشان تعدّل محتوى الموقع</h3><ol>' +
      '<li>افتح <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">github.com/settings/personal-access-tokens/new</a>.</li>' +
      "<li>Repository access: <b>Only select repositories</b>، وبعدين <b>sham-fashion</b>. Permissions، وبعدين Contents: <b>Read and write</b>.</li>" +
      "<li>انسخ المفتاح، وحطه في Vercel، وبعدين Settings، وبعدين Environment Variables، باسم <code>GITHUB_TOKEN</code>، وبعدين اعمل Redeploy.</li></ol></div>";
  }
  const needDb = () => { if (ME.db) return false; $("#view").innerHTML = setupDb(); return true; };

  /* ---------- generic dialog ---------- */
  function dialog(html, wide) {
    const old = $("#dlgBox"), box = old.cloneNode(false); old.replaceWith(box); box.innerHTML = html; box.style.width = wide ? "min(980px,100%)" : "";
    $("#dlg").hidden = false;
    return box;
  }
  const closeDlg = () => { $("#dlg").hidden = true; $("#dlgBox").innerHTML = ""; };
  $("#dlg").addEventListener("click", (e) => { if (e.target.id === "dlg" || e.target.closest("[data-x]")) closeDlg(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!$("#dlg").hidden) closeDlg(); else if (!$("#editor").hidden) $("#editor").hidden = true; } });

  /* ---------- products ---------- */
  let q = "", fType = "", fState = "";
  function viewProducts() {
    const list = P.map((p, i) => ({ p, i })).filter(({ p }) =>
      (!fType || p.type === fType) &&
      (!fState || (fState === "nophoto" ? !(p.images || []).length : fState === "noprice" ? p.price == null : fState === "sold" ? p.soldOut : fState === "hidden" ? p.hidden : true)) &&
      (!q || (p.name + " " + p.code + " " + p.id).includes(q)));
    $("#view").innerHTML =
      '<div class="page-head"><h1>الموديلات <span class="muted">(' + P.length + ")</span></h1><button class=\"btn btn-dark\" id=\"addP\">+ موديل جديد</button></div>" +
      '<div class="toolbar"><input id="q" placeholder="بحث بالاسم أو الكود" value="' + esc(q) + '">' +
        '<select id="fType"><option value="">كل الأقسام</option>' + types().map((t) => "<option" + (t === fType ? " selected" : "") + ' value="' + esc(t) + '">' + esc(label(t)) + "</option>").join("") + "</select>" +
        '<select id="fState"><option value="">الكل</option>' + [["nophoto", "من غير صور"], ["noprice", "من غير سعر"], ["sold", "نفدت"], ["hidden", "مخفي"]].map(([v, l]) => "<option" + (v === fState ? " selected" : "") + ' value="' + v + '">' + l + "</option>").join("") + "</select></div>" +
      '<div class="plist">' + (list.length ? list.map(({ p, i }) => {
        const img = (p.images || [])[0];
        return '<div class="prow' + (p.hidden ? " off" : "") + '">' +
          (img ? '<img src="' + esc(imgUrl(img)) + '" alt="" loading="lazy">' : '<div class="noimg">مفيش صورة</div>') +
          "<div><b>" + esc(p.name) + '</b><div class="meta">' + esc(label(p.type)) + (p.code ? " · كود " + esc(p.code) : "") + " · " + (p.images || []).length + " صورة</div>" +
            '<div class="badges">' + (p.isNew ? '<span class="bd">جديد</span>' : "") + (p.soldOut ? '<span class="bd r">نفدت</span>' : "") + (p.hidden ? '<span class="bd r">مخفي</span>' : "") +
            ((S.rack || []).includes(p.id) ? '<span class="bd g">الشماعة</span>' : "") + ((S.newArrivals || []).includes(p.id) ? '<span class="bd g">القطع الجديدة</span>' : "") + ((S.seasonPicks || []).includes(p.id) ? '<span class="bd g">الموسم</span>' : "") + "</div></div>" +
          '<span class="price">' + (p.price == null ? '<span class="muted">على الواتساب</span>' : p.price.toLocaleString("en-US") + " ج.م") + "</span>" +
          '<div class="acts"><button class="icon" data-up="' + i + '" title="لفوق">▲</button><button class="icon" data-down="' + i + '" title="لتحت">▼</button><button class="icon" data-edit="' + i + '" title="تعديل">✎</button></div></div>';
      }).join("") : '<p class="muted">مفيش موديلات بالبحث ده.</p>') + "</div>";
    $("#q").oninput = (e) => { q = e.target.value.trim(); viewProducts(); const el = $("#q"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); };
    $("#fType").onchange = (e) => { fType = e.target.value; viewProducts(); };
    $("#fState").onchange = (e) => { fState = e.target.value; viewProducts(); };
    $("#addP").onclick = () => openEditor(-1);
    $(".plist").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.edit) openEditor(Number(b.dataset.edit));
      const move = (i, d) => { const j = i + d; if (j < 0 || j >= P.length) return; [P[i], P[j]] = [P[j], P[i]]; markDirty(); viewProducts(); };
      if (b.dataset.up) move(Number(b.dataset.up), -1);
      if (b.dataset.down) move(Number(b.dataset.down), 1);
    };
  }

  /* ---------- editor ---------- */
  let edIdx = -1, ed = null;
  const ed$ = (id) => $("#" + id);
  function openEditor(i) {
    edIdx = i;
    ed = i < 0 ? { id: "n" + Date.now().toString(36), code: "", name: "", type: types()[0] || "عباية", colors: [], price: null, note: "", images: [], isNew: true } : clone(P[i]);
    ed.images = ed.images || [];
    ed$("edTitle").textContent = i < 0 ? "موديل جديد" : "تعديل: " + ed.name;
    ed$("fName").value = ed.name; ed$("fCode").value = ed.code || "";
    ed$("fType").innerHTML = types().map((t) => '<option value="' + esc(t) + '">' + esc(label(t)) + "</option>").join("");
    ed$("fType").value = ed.type;
    ed$("fPrice").value = ed.price == null ? "" : ed.price;
    ed$("fColors").value = (ed.colors || []).join(" - ");
    ed$("fNote").value = ed.note || "";
    ed$("fNew").checked = !!ed.isNew; ed$("fSold").checked = !!ed.soldOut; ed$("fHidden").checked = !!ed.hidden;
    ed$("fRack").checked = (S.rack || []).includes(ed.id);
    ed$("fNewArr").checked = (S.newArrivals || []).includes(ed.id);
    ed$("fSeason").checked = (S.seasonPicks || []).includes(ed.id);
    ed$("edDelete").hidden = i < 0; ed$("edErr").hidden = true;
    drawImgs();
    $("#editor").hidden = false;
  }
  function closeEditor() { $("#editor").hidden = true; ed = null; }
  $("#editor").addEventListener("click", (e) => { if (e.target.closest("[data-close]") || e.target.id === "editor") closeEditor(); });
  function drawImgs() {
    ed$("fImgs").innerHTML = ed.images.map((p, k) =>
      '<div class="img' + (k === 0 ? " main" : "") + '"><img src="' + esc(imgUrl(p)) + '" alt="">' + (k === 0 ? '<span class="lbl">الأساسية</span>' : "") + (pending[p] ? '<span class="new">جديدة</span>' : "") +
      '<div class="tools"><button data-l="' + k + '" title="قدّام">→</button><button data-main="' + k + '" title="خليها الأساسية">★</button><button data-rm="' + k + '" title="حذف">🗑</button><button data-r="' + k + '" title="ورا">←</button></div></div>').join("") || '<p class="muted">مفيش صور لسه.</p>';
  }
  ed$("fImgs").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const a = ed.images, sw = (i, j) => { if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; };
    if (b.dataset.l) sw(+b.dataset.l, +b.dataset.l - 1);
    if (b.dataset.r) sw(+b.dataset.r, +b.dataset.r + 1);
    if (b.dataset.main) a.unshift(a.splice(+b.dataset.main, 1)[0]);
    if (b.dataset.rm) a.splice(+b.dataset.rm, 1);
    drawImgs();
  };
  async function resize(file) {
    const url = URL.createObjectURL(file);
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
    const k = Math.min(1, 1000 / img.width, 1300 / img.height);
    const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.82));
    const b64 = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
    return { b64, url: URL.createObjectURL(blob) };
  }
  async function addFiles(files) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!list.length) return;
    toast("بجهّز " + list.length + " صورة…");
    for (const f of list) {
      try {
        const r = await resize(f);
        const path = "images/p/" + ed.id + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + ".jpg";
        pending[path] = r; ed.images.push(path);
      } catch (e) { toast("الصورة " + f.name + " مش مقروءة", true); }
    }
    drawImgs();
  }
  ed$("fFiles").onchange = (e) => { addFiles(e.target.files); e.target.value = ""; };
  const drop = ed$("drop");
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));

  function setIn(list, id, on) {
    S[list] = (S[list] || []).filter((x) => x !== id); if (on) S[list].push(id);
  }
  ed$("edOk").onclick = () => {
    const name = ed$("fName").value.trim();
    if (!name) { ed$("edErr").textContent = "اكتب اسم الموديل"; ed$("edErr").hidden = false; return; }
    const pr = ed$("fPrice").value.trim();
    const before = edIdx >= 0 ? P[edIdx].images || [] : [];
    Object.assign(ed, {
      name, code: ed$("fCode").value.trim(), type: ed$("fType").value,
      price: pr === "" ? null : Math.max(0, Math.round(Number(pr))),
      colors: ed$("fColors").value.split(/[-،,]/).map((s) => s.trim()).filter(Boolean),
      note: ed$("fNote").value.trim(), isNew: ed$("fNew").checked, soldOut: ed$("fSold").checked, hidden: ed$("fHidden").checked
    });
    ["isNew", "soldOut", "hidden"].forEach((k) => { if (!ed[k]) delete ed[k]; });
    ed.image = ed.images[0] || ""; ed.image2 = ed.images[1] || "";
    before.filter((p) => !ed.images.includes(p)).forEach((p) => deleted.add(p));
    setIn("rack", ed.id, ed$("fRack").checked); setIn("newArrivals", ed.id, ed$("fNewArr").checked); setIn("seasonPicks", ed.id, ed$("fSeason").checked);
    if (edIdx < 0) P.unshift(ed); else P[edIdx] = ed;
    closeEditor(); markDirty(); viewProducts();
    toast("اتعدّل — دوس \"حفظ ونشر\" فوق عشان ينزل على الموقع");
  };
  ed$("edDelete").onclick = () => {
    if (!confirm("هتمسح الموديل \"" + P[edIdx].name + "\" وصوره من الموقع بعد الحفظ. متأكد؟")) return;
    (P[edIdx].images || []).forEach((p) => deleted.add(p));
    ["rack", "newArrivals", "seasonPicks"].forEach((l) => setIn(l, P[edIdx].id, false));
    P.splice(edIdx, 1); closeEditor(); markDirty(); viewProducts();
  };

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
    $("#view").innerHTML = '<div class="page-head"><h1>الأقسام</h1></div><p class="muted">"النوع" هو اللي بيتربط بيه الموديل، و"الاسم" هو اللي بيظهر في القائمة. لو غيّرت النوع، غيّره كمان في الموديلات.</p>' +
      tableEditor("الأقسام بالترتيب", "categories", [{ k: "type", l: "النوع (مثلاً عباية)" }, { k: "label", l: "الاسم في القائمة (مثلاً عبايات)" }], { type: "", label: "" });
    bindTables($("#view"), viewCategories);
  }
  function viewAdvanced() {
    $("#view").innerHTML = '<div class="page-head"><h1>متقدم</h1></div>' +
      '<div class="card"><h3>الكود</h3><p>الكود كله على حسابك في GitHub، وانت صاحبه والأدمن عليه: <a href="https://github.com/' + OWNER + "/" + REPO + '" target="_blank" rel="noopener">github.com/' + OWNER + "/" + REPO + "</a>. أي تعديل في الملفات هناك بينزل على الموقع لوحده.</p></div>" +
      '<div class="card"><h3>تعديل البيانات مباشرة</h3><p class="muted">للتعديلات الكبيرة مرة واحدة. أي غلطة في الصيغة هتتمنع قبل الحفظ.</p>' +
      '<div class="field"><label>الموديلات (JSON)</label><textarea class="code" id="rawP"></textarea></div>' +
      '<div class="field"><label>الإعدادات (JSON)</label><textarea class="code" id="rawS"></textarea></div>' +
      '<button class="btn btn-dark" id="applyRaw">تطبيق</button> <span class="err" id="rawErr" hidden></span></div>';
    $("#rawP").value = JSON.stringify(P, null, 1); $("#rawS").value = JSON.stringify(S, null, 1);
    $("#applyRaw").onclick = () => {
      try {
        const np = JSON.parse($("#rawP").value), ns = JSON.parse($("#rawS").value);
        if (!Array.isArray(np)) throw new Error("الموديلات لازم تكون قائمة [ ... ]");
        P = np; S = ns; markDirty(); $("#rawErr").hidden = true; toast("اتطبق — دوس \"حفظ ونشر\"");
      } catch (e) { $("#rawErr").textContent = "في غلطة: " + e.message; $("#rawErr").hidden = false; }
    };
  }


  /* ================= DASHBOARD ================= */
  async function viewDashboard() {
    if (needDb()) return;
    $("#view").innerHTML = '<div class="page-head"><h1>لوحة المؤشرات والإحصائيات</h1></div><p class="muted">جاري التحميل…</p>';
    let d; try { d = await api("/api/data?a=stats"); } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(e.message) + "</div>"; return; }
    if (tab !== "dashboard") return;
    const nb = $("#newCnt"); if (nb) { nb.textContent = d.newOrders; nb.hidden = !d.newOrders; }
    const kpi = (l, v, c, sub) => '<div class="kpi" style="--c:' + c + '"><span>' + l + "</span><b>" + v + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</div>";
    const maxSt = Math.max(1, ...Object.values(d.byStatus)), maxCh = Math.max(1, ...Object.values(d.byChannel));
    const maxO = Math.max(1, ...d.series.map((x) => x.orders));
    const W = 600, H = 150, bw = W / d.series.length;
    const bars = d.series.map((x, i) => { const h = (x.orders / maxO) * (H - 22); return '<rect x="' + (i * bw + 2) + '" y="' + (H - 16 - h) + '" width="' + (bw - 4) + '" height="' + Math.max(h, x.orders ? 2 : 0) + '" rx="2" fill="#a87a58"><title>' + x.day + ": " + x.orders + " طلب — " + money(x.revenue) + "</title></rect>"; }).join("") +
      d.series.map((x, i) => (i % 5 === 0 ? '<text class="lbl" x="' + (i * bw + bw / 2) + '" y="' + (H - 3) + '" text-anchor="middle">' + x.day.slice(8) + "/" + x.day.slice(5, 7) + "</text>" : "")).join("");
    $("#view").innerHTML = '<div class="page-head"><h1>لوحة المؤشرات والإحصائيات</h1><div class="acts"><a class="btn btn-light" href="#orders" data-go="orders">كل الطلبات</a></div></div>' +
      (d.newOrders ? '<div class="alert blue">🛍️ فيه <b>' + d.newOrders + "</b> طلب جديد لسه ماتأكدش. <a href=\"#orders\" data-go=\"orders\">افتح الطلبات</a></div>" : "") +
      (d.pendingReviews ? '<div class="alert">⭐ فيه <b>' + d.pendingReviews + '</b> تقييم مستني موافقتك. <a href="#customers" data-go="customers">راجعهم</a></div>' : "") +
      '<div class="kpis">' + kpi("إجمالي العملاء", d.customers, "#093d66") + kpi("إجمالي الطلبات", d.orders, "#6a3fb5", "النهارده: " + d.today) + kpi("طلبات جديدة", d.newOrders, "#1f5fa8") +
        kpi("الطلبات المكتملة", d.delivered, "#237a46") + kpi("الطلبات الملغاة", d.cancelled, "#b03a2e") + kpi("إيرادات المكتملة", money(d.revenue), "#a87a58", "متوسط الطلب: " + money(d.avg)) + kpi("طلبات تحت التنفيذ", money(d.pipeline), "#a8650f") + "</div>" +
      '<div class="panel chart"><h3>الطلبات آخر 30 يوم</h3><svg viewBox="0 0 ' + W + " " + H + '">' + bars + "</svg></div>" +
      '<div class="grid-2"><div class="panel"><h3>الطلبات حسب الحالة</h3>' + Object.entries(d.byStatus).map(([k, v]) => '<div class="lrow"><span>' + STATUS[k].l + '</span><span class="pill" style="background:' + STATUS[k].bg + ";color:" + STATUS[k].fg + '">' + v + '</span><div class="bar" style="--c:' + STATUS[k].fg + '"><i style="width:' + (v / maxSt) * 100 + '%"></i></div></div>').join("") + "</div>" +
        '<div class="panel"><h3>الطلبات حسب مصدر الزبونة</h3>' + Object.entries(d.byChannel).map(([k, v]) => '<div class="lrow"><span>' + CHANNEL[k] + '</span><span class="pill">' + v + '</span><div class="bar"><i style="width:' + (v / maxCh) * 100 + '%"></i></div></div>').join("") +
        '<p class="muted">عشان تعرف الإعلان جاب كام طلب، حط اللينك في الإعلان كده: <span class="ltr">sham-fashion.vercel.app/?src=fb</span> (ig لإنستجرام، tt لتيك توك).</p></div></div>' +
      '<div class="grid-2"><div class="panel"><h3>الأكتر طلباً</h3><div class="top-list">' + (d.top.length ? d.top.map((t) => '<div class="top-item">' + (t.image ? '<img src="/' + esc(t.image) + '" alt="">' : '<div class="ph"></div>') + "<span>" + esc(t.name) + '</span><span class="pill">' + t.qty + " قطعة</span></div>").join("") : '<p class="muted">لسه مفيش طلبات.</p>') + "</div></div>" +
        '<div class="panel"><h3>آخر الطلبات</h3>' + (d.recent.length ? d.recent.map((o) => '<div class="lrow click" data-order="' + o.id + '" style="cursor:pointer"><span><b class="ltr">#' + o.id + "</b> · " + esc(o.customer.name || "—") + ' <span class="muted">' + dt(o.created) + "</span></span>" + stBadge(o.status) + "</div>").join("") : '<p class="muted">لسه مفيش طلبات.</p>') + "</div></div>";
    $("#view").onclick = (e) => {
      const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); goTab(g.dataset.go); }
      const o = e.target.closest("[data-order]"); if (o) openOrder(o.dataset.order);
    };
  }
  function goTab(id) { tab = id; history.replaceState(null, "", "#" + id); drawNav(); render(); scrollTo(0, 0); }

  /* ================= ORDERS ================= */
  let ORDERS = [], oFilter = "all", oQ = "", oCh = "";
  async function viewOrders() {
    if (needDb()) return;
    $("#view").innerHTML = '<div class="page-head"><h1>الطلبات</h1></div><p class="muted">جاري التحميل…</p>';
    try { ORDERS = (await api("/api/data?a=orders")).orders; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(e.message) + "</div>"; return; }
    if (tab === "orders") drawOrders();
    refreshBadge();
  }
  function drawOrders() {
    const cnt = (s) => ORDERS.filter((o) => o.status === s).length;
    const list = ORDERS.filter((o) => (oFilter === "all" || o.status === oFilter) && (!oCh || o.channel === oCh) &&
      (!oQ || ("#" + o.id + " " + (o.customer.name || "") + " " + (o.customer.phone || "")).includes(oQ)));
    $("#view").innerHTML = '<div class="page-head"><h1>الطلبات <span class="muted">(' + ORDERS.length + ')</span></h1><div class="acts"><button class="btn btn-light" id="csvBtn">تصدير Excel</button><button class="btn btn-dark" id="manualBtn">+ طلب يدوي</button></div></div>' +
      '<div class="chips"><button class="chip' + (oFilter === "all" ? " on" : "") + '" data-f="all">الكل<b>' + ORDERS.length + "</b></button>" + Object.keys(STATUS).map((s) => '<button class="chip' + (oFilter === s ? " on" : "") + '" data-f="' + s + '">' + STATUS[s].l + "<b>" + cnt(s) + "</b></button>").join("") + "</div>" +
      '<div class="toolbar"><input id="oQ" placeholder="بحث برقم الطلب أو الاسم أو الموبايل" value="' + esc(oQ) + '"><select id="oCh"><option value="">كل المصادر</option>' + Object.entries(CHANNEL).map(([k, v]) => '<option value="' + k + '"' + (oCh === k ? " selected" : "") + ">" + v + "</option>").join("") + "</select></div>" +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>رقم</th><th>التاريخ</th><th>العميلة</th><th>المحافظة</th><th>القطع</th><th>الإجمالي</th><th>المصدر</th><th>الحالة</th></tr></thead><tbody>' +
      (list.length ? list.map((o) => '<tr class="click" data-order="' + o.id + '"><td class="ltr"><b>#' + o.id + "</b></td><td>" + dt(o.created) + "</td><td>" + esc(o.customer.name || "—") + '<br><span class="muted ltr">' + esc(o.customer.phone || "") + "</span></td><td>" + esc(o.customer.gov || "—") + "</td><td>" + o.items.reduce((s, l) => s + l.qty, 0) + "</td><td>" + money(o.total) + (o.hasAsk ? ' <span class="muted">+ سعر يتأكد</span>' : "") + "</td><td>" + (CHANNEL[o.channel] || o.channel) + "</td><td>" + stBadge(o.status) + "</td></tr>").join("")
        : '<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">مفيش طلبات هنا.</td></tr>') + "</tbody></table></div>";
    $$(".chip").forEach((b) => (b.onclick = () => { oFilter = b.dataset.f; drawOrders(); }));
    $("#oQ").oninput = (e) => { oQ = e.target.value.trim(); drawOrders(); const el = $("#oQ"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); };
    $("#oCh").onchange = (e) => { oCh = e.target.value; drawOrders(); };
    $(".tbl tbody").onclick = (e) => { const r = e.target.closest("[data-order]"); if (r) openOrder(r.dataset.order); };
    $("#csvBtn").onclick = () => exportCsv(list);
    $("#manualBtn").onclick = manualOrder;
  }
  function exportCsv(list) {
    const rows = [["رقم الطلب", "التاريخ", "الحالة", "المصدر", "الاسم", "الموبايل", "المحافظة", "العنوان", "الدفع", "القطع", "المجموع", "الخصم", "الشحن", "الإجمالي", "شركة الشحن", "رقم الشحنة", "ملاحظات"]];
    for (const o of list) rows.push([o.id, new Date(o.created).toLocaleString("en-GB"), STATUS[o.status].l, CHANNEL[o.channel] || o.channel, o.customer.name, o.customer.phone, o.customer.gov, o.customer.addr, o.customer.pay,
      o.items.map((l) => l.name + (l.code ? " (" + l.code + ")" : "") + " " + [l.color, l.size].filter(Boolean).join("/") + " ×" + l.qty).join(" | "), o.sub, o.discount || 0, o.shipping ?? "", o.total, o.company || "", o.tracking || "", [o.customer.notes, o.note].filter(Boolean).join(" — ")]);
    const csv = "\ufeff" + rows.map((r) => r.map((c) => '"' + String(c ?? "").replace(/"/g, '""') + '"').join(",")).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "sham-orders-" + new Date().toISOString().slice(0, 10) + ".csv"; a.click();
  }
  const waTo = (phone, text) => "https://wa.me/2" + String(phone || "").replace(/^\+?2?/, "") + "?text=" + encodeURIComponent(text);
  function waTemplate(o) {
    const n = (o.customer.name || "").split(" ")[0], tot = money(o.total) + (o.hasAsk ? " + قطع سعرها هيتأكد" : "");
    const T = {
      new: "أهلاً " + n + "، استلمنا طلبك رقم #" + o.id + " من شام فاشون. هنأكده معاكي حالاً.",
      confirmed: "أهلاً " + n + "، طلبك رقم #" + o.id + " من شام فاشون اتأكد. الإجمالي " + tot + ". هنبلغك أول ما يتشحن.",
      preparing: "أهلاً " + n + "، طلبك رقم #" + o.id + " بيتجهز دلوقتي.",
      shipped: "أهلاً " + n + "، طلبك رقم #" + o.id + " اتسلم لشركة الشحن" + (o.company ? " (" + o.company + ")" : "") + (o.tracking ? "، رقم الشحنة " + o.tracking : "") + ".",
      onway: "أهلاً " + n + "، طلبك رقم #" + o.id + " في الطريق ليكي. خلي موبايلك جنبك عشان المندوب.",
      delivered: "أهلاً " + n + "، نتمنى الطلب يكون عجبك. يسعدنا تكتبي رأيك في الموديل على الموقع.",
      cancelled: "أهلاً " + n + "، طلبك رقم #" + o.id + " اتلغى. لو حابة تطلبي تاني إحنا موجودين.",
      returned: "أهلاً " + n + "، استلمنا المرتجع الخاص بطلب #" + o.id + "."
    };
    return T[o.status] || T.new;
  }
  function openOrder(id) {
    const o = ORDERS.find((x) => x.id === id);
    if (!o) { api("/api/data?a=orders").then((d) => { ORDERS = d.orders; if (ORDERS.find((x) => x.id === id)) openOrder(id); }); return; }
    const companies = S.shippingCompanies || [];
    const box = dialog('<div class="modal-head"><h2>طلب <span class="ltr">#' + o.id + "</span> " + stBadge(o.status) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
      '<p class="muted">' + dt(o.created) + " · المصدر: " + (CHANNEL[o.channel] || o.channel) + (o.coupon ? " · كوبون " + esc(o.coupon) : "") + "</p>" +
      '<div class="grid-2"><div class="panel" style="margin:0"><h3>العميلة</h3><div class="field"><label>الاسم</label><input id="oName" value="' + esc(o.customer.name) + '"></div><div class="field"><label>الموبايل</label><input id="oPhone" dir="ltr" value="' + esc(o.customer.phone) + '"></div>' +
        '<div class="grid2"><div class="field"><label>المحافظة</label><input id="oGov" value="' + esc(o.customer.gov) + '"></div><div class="field"><label>الدفع</label><input id="oPay" value="' + esc(o.customer.pay) + '"></div></div><div class="field"><label>العنوان</label><textarea id="oAddr" rows="2">' + esc(o.customer.addr) + "</textarea></div>" +
        (o.customer.notes ? '<p><b>ملاحظات العميلة:</b> ' + esc(o.customer.notes) + "</p>" : "") + "</div>" +
      '<div class="panel" style="margin:0"><h3>الحالة والشحن</h3><div class="field"><label>الحالة</label><select id="oStatus">' + Object.entries(STATUS).map(([k, v]) => '<option value="' + k + '"' + (k === o.status ? " selected" : "") + ">" + v.l + "</option>").join("") + "</select></div>" +
        '<div class="grid2"><div class="field"><label>شركة الشحن</label><select id="oCompany"><option value="">—</option>' + companies.map((c) => "<option" + (c.name === o.company ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") + (o.company && !companies.some((c) => c.name === o.company) ? "<option selected>" + esc(o.company) + "</option>" : "") + '</select></div><div class="field"><label>رقم الشحنة</label><input id="oTrack" dir="ltr" value="' + esc(o.tracking || "") + '"></div></div>' +
        '<div class="field"><label>ملاحظة داخلية</label><textarea id="oNote" rows="2">' + esc(o.note || "") + "</textarea></div>" +
        '<ul class="timeline">' + (o.history || []).map((h) => "<li>" + STATUS[h.status].l + ' <span class="muted">' + dt(h.at) + " · " + esc(h.by) + "</span></li>").join("") + "</ul></div></div>" +
      '<h3 style="margin-top:16px">القطع</h3><div class="ord-items">' + o.items.map((l, i) => '<div class="ord-item">' + (l.image ? '<img src="/' + esc(l.image) + '" alt="">' : '<div class="ph"></div>') + "<div><b>" + esc(l.name) + "</b>" + (l.code ? ' <span class="muted">كود ' + esc(l.code) + "</span>" : "") + '<div class="muted">' + [l.color, l.size, l.age && "سن " + l.age, "عدد " + l.qty].filter(Boolean).map(esc).join(" · ") + '</div></div><div><input type="number" min="0" data-price="' + i + '" value="' + (l.price ?? "") + '" placeholder="السعر"><span class="muted"> للقطعة</span></div></div>').join("") + "</div>" +
      '<div class="sum"><div><span>المجموع</span><span id="sSub"></span></div><div><span>الخصم</span><input id="oDisc" type="number" min="0" value="' + (o.discount || 0) + '" style="width:110px"></div><div><span>الشحن</span><input id="oShip" type="number" min="0" value="' + (o.shipping ?? "") + '" placeholder="يتأكد" style="width:110px"></div><div class="t"><span>الإجمالي</span><span id="sTot"></span></div></div>' +
      '</div><div class="modal-foot"><div>' + (ME.user.role === "owner" ? '<button class="btn btn-danger" id="oDel">حذف</button>' : "") + '<button class="btn btn-light" id="oPrint">طباعة الفاتورة</button></div><div><a class="btn wa-btn" id="oWa" target="_blank" rel="noopener">رسالة واتساب للعميلة</a><button class="btn btn-dark" id="oSave">حفظ</button></div></div>', true);
    const calc = () => {
      const prices = $$("[data-price]", box).map((el) => el.value === "" ? null : Number(el.value));
      const sub = o.items.reduce((s, l, i) => s + (prices[i] || 0) * l.qty, 0), disc = Number($("#oDisc").value) || 0, ship = $("#oShip").value === "" ? 0 : Number($("#oShip").value);
      $("#sSub").textContent = money(sub); $("#sTot").textContent = money(sub - disc + ship) + (prices.some((p) => p == null) ? " +" : "");
      const tmp = { ...o, status: $("#oStatus").value, company: $("#oCompany").value, tracking: $("#oTrack").value, total: sub - disc + ship, hasAsk: prices.some((p) => p == null), customer: { ...o.customer, name: $("#oName").value } };
      $("#oWa").href = waTo($("#oPhone").value, waTemplate(tmp));
    };
    box.addEventListener("input", calc); calc();
    $("#oSave").onclick = async () => {
      const btn = $("#oSave"); btn.disabled = true;
      try {
        const r = await post("/api/data?a=order", { id: o.id, status: $("#oStatus").value, company: $("#oCompany").value, tracking: $("#oTrack").value, note: $("#oNote").value,
          discount: $("#oDisc").value, shipping: $("#oShip").value, prices: $$("[data-price]", box).map((el) => el.value),
          customer: { name: $("#oName").value, phone: $("#oPhone").value, gov: $("#oGov").value, addr: $("#oAddr").value, pay: $("#oPay").value, notes: o.customer.notes } });
        const k = ORDERS.findIndex((x) => x.id === o.id); ORDERS[k] = r.order;
        toast("اتحفظ ✓"); closeDlg(); if (tab === "orders") drawOrders(); else render(); refreshBadge();
      } catch (e) { toast("ماتحفظش: " + e.message, true); btn.disabled = false; }
    };
    $("#oPrint").onclick = () => printInvoice(o);
    const del = $("#oDel"); if (del) del.onclick = async () => {
      if (!confirm("هتمسح الطلب #" + o.id + " نهائياً. متأكد؟")) return;
      await api("/api/data?a=order&id=" + o.id, { method: "DELETE" }); ORDERS = ORDERS.filter((x) => x.id !== o.id); closeDlg(); toast("اتمسح"); render(); refreshBadge();
    };
  }
  function printInvoice(o) {
    const w = window.open("", "_blank"); if (!w) return toast("المتصفح منع فتح نافذة الطباعة", true);
    const rows = o.items.map((l) => "<tr><td>" + esc(l.name) + (l.code ? " — كود " + esc(l.code) : "") + "<br><small>" + [l.color, l.size, l.age && "سن " + l.age].filter(Boolean).map(esc).join(" · ") + "</small></td><td>" + l.qty + "</td><td>" + (l.price == null ? "يتأكد" : money(l.price)) + "</td><td>" + (l.price == null ? "—" : money(l.price * l.qty)) + "</td></tr>").join("");
    w.document.write('<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>فاتورة #' + o.id + '</title><style>body{font-family:Tajawal,Arial,sans-serif;padding:28px;color:#1b1b1d}h1{color:#093d66;margin:0}table{width:100%;border-collapse:collapse;margin:16px 0}td,th{border-bottom:1px solid #ddd;padding:8px;text-align:right}th{background:#f7f2ea}.top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #a87a58;padding-bottom:12px}.tot{max-width:280px;margin-inline-start:auto}.tot div{display:flex;justify-content:space-between;padding:3px 0}.big{font-weight:700;font-size:18px;border-top:1px solid #333}</style></head><body>' +
      '<div class="top"><div><h1>' + esc(S.name || "شام فاشون") + "</h1><div>واتساب " + esc(S.phoneDisplay || "") + '</div></div><img src="' + location.origin + '/images/logo-navy.png" height="60"></div>' +
      "<p><b>فاتورة رقم #" + o.id + "</b> — " + day(o.created) + "</p><p><b>العميلة:</b> " + esc(o.customer.name) + " — " + esc(o.customer.phone) + "<br><b>العنوان:</b> " + esc(o.customer.gov) + " — " + esc(o.customer.addr) + "<br><b>الدفع:</b> " + esc(o.customer.pay) + "</p>" +
      "<table><thead><tr><th>الموديل</th><th>العدد</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      '<div class="tot"><div><span>المجموع</span><span>' + money(o.sub) + "</span></div>" + (o.discount ? "<div><span>الخصم</span><span>− " + money(o.discount) + "</span></div>" : "") + "<div><span>الشحن</span><span>" + (o.shipping == null ? "يتأكد" : money(o.shipping)) + '</span></div><div class="big"><span>الإجمالي</span><span>' + money(o.total) + "</span></div></div>" +
      "<p style=\"margin-top:30px;color:#777\">شكراً لاختيارك " + esc(S.name || "شام فاشون") + "</p><script>onload=()=>print()<\/script></body></html>");
    w.document.close();
  }
  function manualOrder() {
    const govs = (S.governorates || []).map((g) => g.name);
    const opts = P.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.name) + (p.code ? " — " + esc(p.code) : "") + "</option>").join("");
    const box = dialog('<div class="modal-head"><h2>طلب يدوي</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
      '<p class="muted">لطلب جالك على الواتساب أو التليفون أو من المحل، عشان يتسجل في الإحصائيات.</p>' +
      '<div class="grid2"><div class="field"><label>الاسم</label><input id="mName"></div><div class="field"><label>الموبايل</label><input id="mPhone" dir="ltr"></div>' +
      '<div class="field"><label>المحافظة</label><select id="mGov"><option value="">—</option>' + govs.map((g) => "<option>" + esc(g) + "</option>").join("") + '</select></div><div class="field"><label>المصدر</label><select id="mCh">' + Object.entries(CHANNEL).map(([k, v]) => '<option value="' + k + '"' + (k === "whatsapp" ? " selected" : "") + ">" + v + "</option>").join("") + "</select></div></div>" +
      '<div class="field"><label>العنوان</label><input id="mAddr"></div>' +
      '<h3>القطع</h3><div id="mItems" class="rows"></div><button class="btn btn-light add-row" id="mAdd">+ قطعة</button>' +
      '<div class="grid2"><div class="field"><label>الشحن</label><input id="mShip" type="number" min="0"></div><div class="field"><label>الخصم</label><input id="mDisc" type="number" min="0" value="0"></div></div>' +
      '</div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="mSave">تسجيل الطلب</button></div></div>');
    const addRow = () => { const d = document.createElement("div"); d.className = "row"; d.style.gridTemplateColumns = "2fr 1fr 1fr 70px 90px auto";
      d.innerHTML = '<select data-m="id"><option value="">اختار موديل</option>' + opts + '</select><input data-m="color" placeholder="اللون"><input data-m="size" placeholder="المقاس"><input data-m="qty" type="number" min="1" value="1"><input data-m="price" type="number" min="0" placeholder="السعر"><button class="icon" type="button">✕</button>';
      $("button", d).onclick = () => d.remove();
      $('[data-m="id"]', d).onchange = (e) => { const p = P.find((x) => x.id === e.target.value); if (p && p.price != null) $('[data-m="price"]', d).value = p.price; };
      $("#mItems").appendChild(d); };
    addRow(); $("#mAdd").onclick = addRow;
    $("#mSave").onclick = async () => {
      const items = $$("#mItems .row").map((r) => { const g = (k) => $('[data-m="' + k + '"]', r).value; const p = P.find((x) => x.id === g("id")) || {}; return { id: p.id || "", name: p.name || "", code: p.code || "", image: p.image || "", color: g("color"), size: g("size"), qty: g("qty"), price: g("price") }; }).filter((l) => l.name);
      if (!items.length) return toast("اختار موديل واحد على الأقل", true);
      try {
        await post("/api/data?a=order", { channel: $("#mCh").value, items, shipping: $("#mShip").value, discount: $("#mDisc").value, customer: { name: $("#mName").value, phone: $("#mPhone").value, gov: $("#mGov").value, addr: $("#mAddr").value, pay: "", notes: "" } });
        closeDlg(); toast("الطلب اتسجل ✓"); viewOrders();
      } catch (e) { toast("ماتسجلش: " + e.message, true); }
    };
  }

  /* ================= COUPONS ================= */
  async function viewCoupons() {
    if (needDb()) return;
    let list = []; try { list = (await api("/api/data?a=coupons")).coupons; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(e.message) + "</div>"; return; }
    if (tab !== "coupons") return;
    list.sort((a, b) => (b.created || 0) - (a.created || 0));
    $("#view").innerHTML = '<div class="page-head"><h1>الكوبونات والعروض</h1><div class="acts"><button class="btn btn-dark" id="cpNew">+ كوبون جديد</button></div></div>' +
      '<p class="muted">الزبونة بتكتب الكود في السلة، والخصم بيتحسب لوحده ويتسجل مع الطلب. ممكن تحط الكود في بوست أو إعلان.</p>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الكود</th><th>الخصم</th><th>أقل طلب</th><th>الاستخدام</th><th>ينتهي</th><th>الحالة</th><th></th></tr></thead><tbody>' +
      (list.length ? list.map((c) => '<tr><td class="ltr"><b>' + esc(c.code) + "</b></td><td>" + (c.type === "fixed" ? money(c.value) : c.value + "%") + (c.freeShipping ? " + شحن مجاني" : "") + "</td><td>" + (c.minTotal ? money(c.minTotal) : "—") + "</td><td>" + (c.used || 0) + (c.maxUses ? " / " + c.maxUses : "") + "</td><td>" + (c.expires || "—") + "</td><td>" + (c.active ? '<span class="st" style="--bg:#dff3e6;--fg:#237a46">شغال</span>' : '<span class="st" style="--bg:#eee;--fg:#666">موقوف</span>') + '</td><td><button class="icon" data-ed="' + esc(c.code) + '">✎</button></td></tr>').join("")
        : '<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">مفيش كوبونات لسه.</td></tr>') + "</tbody></table></div>";
    $("#cpNew").onclick = () => couponDlg({ type: "percent", value: 10, active: true });
    $$("[data-ed]").forEach((b) => (b.onclick = () => couponDlg(list.find((c) => c.code === b.dataset.ed))));
  }
  function couponDlg(c) {
    const isNew = !c.code;
    dialog('<div class="modal-head"><h2>' + (isNew ? "كوبون جديد" : "كوبون " + esc(c.code)) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
      '<div class="grid2"><div class="field"><label>الكود</label><input id="cCode" dir="ltr" value="' + esc(c.code || "") + '"' + (isNew ? "" : " disabled") + ' placeholder="RAMADAN10"></div>' +
      '<div class="field"><label>نوع الخصم</label><select id="cType"><option value="percent"' + (c.type !== "fixed" ? " selected" : "") + '>نسبة %</option><option value="fixed"' + (c.type === "fixed" ? " selected" : "") + ">مبلغ ثابت ج.م</option></select></div>" +
      '<div class="field"><label>قيمة الخصم</label><input id="cVal" type="number" min="0" value="' + (c.value ?? "") + '"></div><div class="field"><label>أقل قيمة للطلب (اختياري)</label><input id="cMin" type="number" min="0" value="' + (c.minTotal || "") + '"></div>' +
      '<div class="field"><label>أقصى عدد استخدام (اختياري)</label><input id="cMax" type="number" min="0" value="' + (c.maxUses || "") + '"></div><div class="field"><label>تاريخ الانتهاء (اختياري)</label><input id="cExp" type="date" value="' + esc(c.expires || "") + '"></div></div>' +
      '<div class="checks"><label><input type="checkbox" id="cFree"' + (c.freeShipping ? " checked" : "") + '> شحن مجاني كمان</label><label><input type="checkbox" id="cOn"' + (c.active !== false ? " checked" : "") + "> شغال</label></div>" +
      '</div><div class="modal-foot"><div>' + (isNew ? "" : '<button class="btn btn-danger" id="cDel">حذف</button>') + '</div><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="cOk">حفظ</button></div></div>');
    $("#cOk").onclick = async () => {
      try { await post("/api/data?a=coupon", { code: $("#cCode").value, type: $("#cType").value, value: $("#cVal").value, minTotal: $("#cMin").value, maxUses: $("#cMax").value, expires: $("#cExp").value, freeShipping: $("#cFree").checked, active: $("#cOn").checked }); closeDlg(); toast("اتحفظ ✓"); viewCoupons(); }
      catch (e) { toast(e.message === "code" ? "الكود لازم يكون حروف أو أرقام من غير مسافات" : "ماتحفظش: " + e.message, true); }
    };
    const d = $("#cDel"); if (d) d.onclick = async () => { if (!confirm("تمسح الكوبون؟")) return; await api("/api/data?a=coupon&code=" + encodeURIComponent(c.code), { method: "DELETE" }); closeDlg(); viewCoupons(); };
  }

  /* ================= CUSTOMERS & REVIEWS ================= */
  let cSub = "customers";
  async function viewCustomers() {
    if (needDb()) return;
    const head = '<div class="page-head"><h1>العملاء والتقييمات</h1></div><div class="chips"><button class="chip' + (cSub === "customers" ? " on" : "") + '" data-c="customers">العملاء</button><button class="chip' + (cSub === "reviews" ? " on" : "") + '" data-c="reviews">التقييمات</button></div>';
    $("#view").innerHTML = head + '<p class="muted">جاري التحميل…</p>';
    const bind = () => $$("[data-c]").forEach((b) => (b.onclick = () => { cSub = b.dataset.c; viewCustomers(); }));
    bind();
    if (cSub === "customers") {
      let list = []; try { list = (await api("/api/data?a=customers")).customers; } catch (e) { return; }
      if (tab !== "customers") return;
      let q = "";
      const draw = () => {
        const f = list.filter((c) => !q || (c.name + " " + c.phone).includes(q));
        $("#view").innerHTML = head + '<div class="toolbar"><input id="cuQ" placeholder="بحث بالاسم أو الموبايل" value="' + esc(q) + '"></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>العميلة</th><th>المحافظة</th><th>الطلبات</th><th>المستلمة</th><th>الملغية/المرتجعة</th><th>إجمالي الشراء</th><th>آخر طلب</th><th></th></tr></thead><tbody>' +
          (f.length ? f.map((c) => "<tr><td>" + esc(c.name || "—") + (c.blocked ? ' <span class="st" style="--bg:#fbe1de;--fg:#b03a2e">محظورة</span>' : "") + (c.orders > 1 ? ' <span class="st" style="--bg:#f4eee4;--fg:#8a5f40">عميلة متكررة</span>' : "") + '<br><span class="muted ltr">' + esc(c.phone) + "</span>" + (c.note ? '<br><span class="muted">' + esc(c.note) + "</span>" : "") + "</td><td>" + esc(c.gov || "—") + "</td><td>" + c.orders + "</td><td>" + c.delivered + "</td><td>" + c.cancelled + "</td><td>" + money(c.spent) + "</td><td>" + day(c.last) + '</td><td style="white-space:nowrap"><a class="icon" style="display:inline-grid" target="_blank" rel="noopener" href="' + waTo(c.phone, "أهلاً " + (c.name || "").split(" ")[0] + "، معاكي شام فاشون") + '" title="واتساب">💬</a> <button class="icon" style="display:inline-grid" data-cu="' + esc(c.phone) + '" title="ملاحظة">✎</button></td></tr>').join("")
            : '<tr><td colspan="8" class="muted" style="text-align:center;padding:30px">لسه مفيش عملاء. العملاء بيتسجلوا لوحدهم مع أول طلب.</td></tr>') + "</tbody></table></div>";
        bind();
        $("#cuQ").oninput = (e) => { q = e.target.value.trim(); draw(); const el = $("#cuQ"); el.focus(); el.setSelectionRange(el.value.length, el.value.length); };
        $$("[data-cu]").forEach((b) => (b.onclick = () => {
          const c = list.find((x) => x.phone === b.dataset.cu);
          dialog('<div class="modal-head"><h2>' + esc(c.name || c.phone) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="field"><label>ملاحظة داخلية</label><textarea id="cuNote">' + esc(c.note || "") + '</textarea></div><label class="checks"><input type="checkbox" id="cuBlock"' + (c.blocked ? " checked" : "") + '> علّمها كمحظورة (طلبات وهمية أو بترفض الاستلام)</label></div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="cuOk">حفظ</button></div></div>');
          $("#cuOk").onclick = async () => { await post("/api/data?a=customer", { phone: c.phone, note: $("#cuNote").value, blocked: $("#cuBlock").checked }); c.note = $("#cuNote").value; c.blocked = $("#cuBlock").checked; closeDlg(); draw(); };
        }));
      };
      draw();
    } else {
      let list = []; try { list = (await api("/api/data?a=reviews")).reviews; } catch (e) { return; }
      if (tab !== "customers") return;
      const pname = (id) => (P.find((p) => p.id === id) || {}).name || "—";
      const stars = (n) => '<span class="stars">' + "★".repeat(n) + '<span style="color:#e2d9cb">' + "★".repeat(5 - n) + "</span></span>";
      const RS = { pending: ["مستني موافقة", "#fff1dc", "#a8650f"], approved: ["ظاهر على الموقع", "#dff3e6", "#237a46"], hidden: ["مخفي", "#eee", "#666"] };
      $("#view").innerHTML = head + '<div class="page-head" style="margin-top:-6px"><p class="muted" style="margin:0">التقييمات اللي الزباين بيكتبوها بتستنى موافقتك قبل ما تظهر. ممكن كمان تضيف تقييم من سكرين شوت واتساب.</p><button class="btn btn-dark" id="rvAdd">+ إضافة تقييم</button></div>' +
        '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الموديل</th><th>الاسم</th><th>التقييم</th><th>الرأي</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead><tbody>' +
        (list.length ? list.map((r) => "<tr><td>" + esc(pname(r.productId)) + "</td><td>" + esc(r.name) + "</td><td>" + stars(r.rating) + '</td><td style="max-width:320px">' + esc(r.text) + "</td><td>" + day(r.created) + '</td><td><span class="st" style="--bg:' + RS[r.status][1] + ";--fg:" + RS[r.status][2] + '">' + RS[r.status][0] + '</span></td><td style="white-space:nowrap">' +
          (r.status !== "approved" ? '<button class="btn btn-light" data-rv="' + r.id + '" data-s="approved">إظهار</button> ' : '<button class="btn btn-light" data-rv="' + r.id + '" data-s="hidden">إخفاء</button> ') + '<button class="icon" style="display:inline-grid" data-rvdel="' + r.id + '">🗑</button></td></tr>').join("")
          : '<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">لسه مفيش تقييمات.</td></tr>') + "</tbody></table></div>";
      bind();
      $$("[data-rv]").forEach((b) => (b.onclick = async () => { await post("/api/data?a=review", { id: b.dataset.rv, status: b.dataset.s }); viewCustomers(); }));
      $$("[data-rvdel]").forEach((b) => (b.onclick = async () => { if (!confirm("تمسح التقييم؟")) return; await api("/api/data?a=review&id=" + b.dataset.rvdel, { method: "DELETE" }); viewCustomers(); }));
      $("#rvAdd").onclick = () => {
        dialog('<div class="modal-head"><h2>إضافة تقييم</h2><button class="x" data-x>✕</button></div><div class="modal-body"><div class="field"><label>الموديل</label><select id="raP"><option value="">عام (مش على موديل معين)</option>' + P.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>").join("") + '</select></div><div class="grid2"><div class="field"><label>اسم العميلة</label><input id="raN"></div><div class="field"><label>التقييم</label><select id="raR"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div></div><div class="field"><label>الرأي</label><textarea id="raT"></textarea></div></div><div class="modal-foot"><span></span><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="raOk">إضافة</button></div></div>');
        $("#raOk").onclick = async () => { if (!$("#raN").value.trim() || !$("#raT").value.trim()) return toast("اكتب الاسم والرأي", true); await post("/api/data?a=review", { productId: $("#raP").value, name: $("#raN").value, rating: $("#raR").value, text: $("#raT").value }); closeDlg(); viewCustomers(); };
      };
    }
  }

  /* ================= SHIPPING ================= */
  function viewShipping() {
    if (!S.governorates) S.governorates = [];
    if (!S.shippingCompanies) S.shippingCompanies = [];
    $("#view").innerHTML = '<div class="page-head"><h1>الشحن والمحافظات</h1></div>' +
      '<div class="alert blue">مصاريف الشحن هنا بتظهر للزبونة في السلة أول ما تختار المحافظة، وبتتحسب في الإجمالي. لو سبت الخانة فاضية، هيظهر لها "يتأكد على الواتساب".</div>' +
      '<div class="card"><h3>المحافظات</h3><div class="toolbar"><input id="allFee" type="number" min="0" placeholder="سعر واحد لكل المحافظات" style="max-width:240px;flex:0 1 auto"><button class="btn btn-light" id="applyAll">طبّق على الكل</button></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>المحافظة</th><th>مصاريف الشحن (ج.م)</th><th>مدة التوصيل</th><th>متاحة</th></tr></thead><tbody>' +
      S.governorates.map((g, i) => '<tr><td><b>' + esc(g.name) + '</b></td><td><input type="number" min="0" data-g="' + i + '" data-gk="fee" value="' + esc(g.fee ?? "") + '" placeholder="يتأكد"></td><td><input data-g="' + i + '" data-gk="days" value="' + esc(g.days || "") + '"></td><td><input type="checkbox" data-g="' + i + '" data-gk="active"' + (g.active !== false ? " checked" : "") + ' style="width:auto"></td></tr>').join("") + "</tbody></table></div></div>" +
      tableEditor("شركات الشحن", "shippingCompanies", [{ k: "name", l: "اسم الشركة" }, { k: "phone", l: "رقم التواصل" }, { k: "track", l: "لينك تتبع الشحنات (اختياري)" }], { name: "", phone: "", track: "" }) +
      '<div class="card"><h3>كلام الشحن في الموقع</h3>' + lines("سطور الشحن اللي بتظهر في صفحة الموديل والمعلومات", "shipping", S.shipping) + "</div>";
    $$("[data-g]").forEach((el) => el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
      const g = S.governorates[+el.dataset.g], k = el.dataset.gk;
      g[k] = k === "active" ? el.checked : k === "fee" ? (el.value === "" ? "" : Number(el.value)) : el.value; markDirty();
    }));
    $("#applyAll").onclick = () => { const v = $("#allFee").value; if (v === "") return; S.governorates.forEach((g) => (g.fee = Number(v))); markDirty(); viewShipping(); };
    bindFields($("#view"), ["shipping"]); bindTables($("#view"), viewShipping);
  }

  /* ================= USERS ================= */
  async function viewUsers() {
    if (needDb()) return;
    let list = []; try { list = (await api("/api/login?a=users")).users; } catch (e) { $("#view").innerHTML = '<div class="alert">' + esc(e.message) + "</div>"; return; }
    if (tab !== "users") return;
    $("#view").innerHTML = '<div class="page-head"><h1>المشرفين والصلاحيات</h1><div class="acts"><button class="btn btn-dark" id="uNew">+ مشرف جديد</button></div></div>' +
      '<p class="muted">كل مشرف بيدخل بإيميله وباسورده، وبيشوف الأقسام اللي اخترتها له بس. حذف الطلبات وإدارة المشرفين ليك إنت بس.</p>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الاسم</th><th>الإيميل</th><th>الصلاحيات</th><th>الحالة</th><th></th></tr></thead><tbody>' +
      '<tr><td><b>' + esc(ME.user.name) + '</b></td><td class="ltr">' + esc(ME.user.email) + '</td><td>كل الصلاحيات</td><td><span class="st" style="--bg:#dff3e6;--fg:#237a46">المالك</span></td><td></td></tr>' +
      list.map((u) => "<tr><td>" + esc(u.name || "—") + '</td><td class="ltr">' + esc(u.email) + "</td><td>" + (u.perms || []).map((p) => PERM_LABEL[p]).join("، ") + "</td><td>" + (u.active ? '<span class="st" style="--bg:#dff3e6;--fg:#237a46">شغال</span>' : '<span class="st" style="--bg:#eee;--fg:#666">موقوف</span>') + '</td><td><button class="icon" data-u="' + esc(u.email) + '">✎</button></td></tr>').join("") + "</tbody></table></div>";
    $("#uNew").onclick = () => userDlg({ perms: ["dashboard", "orders"], active: true });
    $$("[data-u]").forEach((b) => (b.onclick = () => userDlg(list.find((u) => u.email === b.dataset.u))));
  }
  function userDlg(u) {
    const isNew = !u.email;
    dialog('<div class="modal-head"><h2>' + (isNew ? "مشرف جديد" : esc(u.name || u.email)) + '</h2><button class="x" data-x>✕</button></div><div class="modal-body">' +
      '<div class="grid2"><div class="field"><label>الاسم</label><input id="uName" value="' + esc(u.name || "") + '"></div><div class="field"><label>الإيميل</label><input id="uEmail" dir="ltr" value="' + esc(u.email || "") + '"' + (isNew ? "" : " disabled") + "></div></div>" +
      '<div class="field"><label>' + (isNew ? "الباسورد (10 حروف على الأقل)" : "باسورد جديد (سيبه فاضي لو مش هتغيره)") + '</label><input id="uPass" type="password" autocomplete="new-password" dir="ltr"></div>' +
      '<div class="field"><label>الأقسام اللي يقدر يدخلها</label><div class="perm-grid">' + ME.perms.map((p) => '<label><input type="checkbox" data-perm="' + p + '"' + ((u.perms || []).includes(p) ? " checked" : "") + "> " + PERM_LABEL[p] + "</label>").join("") + "</div></div>" +
      '<label class="checks"><input type="checkbox" id="uOn"' + (u.active !== false ? " checked" : "") + "> الحساب شغال</label>" +
      '</div><div class="modal-foot"><div>' + (isNew ? "" : '<button class="btn btn-danger" id="uDel">حذف المشرف</button>') + '</div><div><button class="btn btn-light" data-x>إلغاء</button><button class="btn btn-dark" id="uOk">حفظ</button></div></div>');
    $("#uOk").onclick = async () => {
      try { await post("/api/login?a=user", { email: $("#uEmail").value, name: $("#uName").value, password: $("#uPass").value, perms: $$("[data-perm]:checked").map((x) => x.dataset.perm), active: $("#uOn").checked }); closeDlg(); toast("اتحفظ ✓"); viewUsers(); }
      catch (e) { toast(e.message === "short" ? "الباسورد لازم يكون 10 حروف على الأقل" : e.message === "email" ? "الإيميل مش صحيح" : "ماتحفظش: " + e.message, true); }
    };
    const d = $("#uDel"); if (d) d.onclick = async () => { if (!confirm("تمسح المشرف ده؟ هيخرج من كل الأجهزة.")) return; await api("/api/login?a=user&email=" + encodeURIComponent(u.email), { method: "DELETE" }); closeDlg(); viewUsers(); };
  }

  /* ================= ACCOUNT & SESSIONS ================= */
  async function viewAccount() {
    const ua = (s) => { const m = s.ua || ""; const os = /iPhone|iPad/.test(m) ? "آيفون" : /Android/.test(m) ? "أندرويد" : /Windows/.test(m) ? "ويندوز" : /Mac/.test(m) ? "ماك" : "جهاز"; const br = /Edg\//.test(m) ? "Edge" : /Chrome\//.test(m) ? "Chrome" : /Safari\//.test(m) ? "Safari" : /Firefox\//.test(m) ? "Firefox" : ""; return os + (br ? " · " + br : ""); };
    $("#view").innerHTML = '<div class="page-head"><h1>حسابي والجلسات</h1></div>' +
      '<div class="card"><h3>بياناتي</h3><p>' + esc(ME.user.name) + ' — <span class="ltr">' + esc(ME.user.email) + "</span> — " + (ME.user.role === "owner" ? "المالك" : "مشرف") + "</p></div>" +
      (ME.db ? '<div class="card"><h3>تغيير الباسورد</h3><div class="grid2"><div class="field"><label>الباسورد الحالي</label><input id="pwCur" type="password" autocomplete="current-password" dir="ltr"></div><div class="field"><label>الباسورد الجديد (10 حروف على الأقل)</label><input id="pwNew" type="password" autocomplete="new-password" dir="ltr"></div></div><button class="btn btn-dark" id="pwOk">تغيير الباسورد</button> <span class="muted">هيخرّجك من كل الأجهزة التانية.</span></div>' +
        '<div class="card"><h3>الأجهزة الداخلة دلوقتي</h3><div id="sessBox" class="muted">جاري التحميل…</div></div>'
        : '<div class="card"><h3>تغيير الباسورد والجلسات</h3><p class="muted">الباسورد دلوقتي متسجل في إعدادات Vercel (ADMIN_PASSWORD) وبيتغير من هناك. لما توصّل قاعدة البيانات، هتقدر تغيره من هنا وتشوف الأجهزة الداخلة وتخرّجها.</p></div>');
    if (!ME.db) return;
    $("#pwOk").onclick = async () => {
      try { await post("/api/login?a=password", { current: $("#pwCur").value, next: $("#pwNew").value }); $("#pwCur").value = $("#pwNew").value = ""; toast("الباسورد اتغير ✓"); loadSess(); }
      catch (e) { toast(e.message === "short" ? "الباسورد الجديد لازم يكون 10 حروف على الأقل" : e.message === "wrong" ? "الباسورد الحالي غلط" : "ماتغيرش: " + e.message, true); }
    };
    async function loadSess() {
      let list = []; try { list = (await api("/api/login?a=sessions")).sessions; } catch (e) { return; }
      const box = $("#sessBox"); if (!box) return;
      box.className = "";
      box.innerHTML = '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + (ME.user.role === "owner" ? "<th>الحساب</th>" : "") + "<th>الجهاز</th><th>آخر نشاط</th><th>دخل من</th><th></th></tr></thead><tbody>" +
        list.map((s) => "<tr>" + (ME.user.role === "owner" ? '<td class="ltr">' + esc(s.email) + "</td>" : "") + "<td>" + ua(s) + (s.current ? ' <span class="st" style="--bg:#dff3e6;--fg:#237a46">الجهاز ده</span>' : "") + '<br><span class="muted ltr">' + esc(s.ip || "") + "</span></td><td>" + dt(s.seen) + "</td><td>" + dt(s.created) + "</td><td>" + (s.current ? "" : '<button class="btn btn-light" data-rev="' + esc(s.sid) + '">خروج</button>') + "</td></tr>").join("") + "</tbody></table></div>" +
        (list.length > 1 ? '<button class="btn btn-danger" id="revAll" style="margin-top:10px">خرّج كل الأجهزة التانية</button>' : "");
      $$("[data-rev]").forEach((b) => (b.onclick = async () => { await post("/api/login?a=revoke", { sid: b.dataset.rev }); loadSess(); }));
      const ra = $("#revAll"); if (ra) ra.onclick = async () => { if (!confirm("هتخرّج كل الأجهزة ما عدا الجهاز ده. متأكد؟")) return; await post("/api/login?a=revoke", { all: true }); loadSess(); };
    }
    loadSess();
  }

  Object.assign(VIEWS, { dashboard: viewDashboard, orders: viewOrders, products: viewProducts, categories: viewCategories, sizes: viewSizes, coupons: viewCoupons, customers: viewCustomers, shipping: viewShipping, home: viewHome, store: viewStore, users: viewUsers, account: viewAccount, advanced: viewAdvanced });
  start();
})();
