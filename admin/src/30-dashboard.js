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
