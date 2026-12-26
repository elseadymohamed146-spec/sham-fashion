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
