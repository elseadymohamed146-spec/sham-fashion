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
