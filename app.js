function shamBoot() {
  "use strict";
  const S = window.STORE, P = (window.PRODUCTS || []).filter((p) => !p.hidden);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => (n == null ? "السعر على الواتساب" : n.toLocaleString("en-US") + " " + S.currency);
  const byId = (id) => P.find((p) => p.id === id);
  const pick = (ids) => (ids || []).map(byId).filter(Boolean);
  const isKids = (p) => p.type === "أطفالي";
  const catLabel = (t) => (S.categories.find((c) => c.type === t) || { label: t }).label;
  const waUrl = (text) => "https://wa.me/" + S.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  const norm = (s) => String(s).replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  // ألوان المتجر من لوحة التحكم
  if (S.theme) { const r = document.documentElement.style; if (S.theme.navy) r.setProperty("--navy", S.theme.navy); if (S.theme.copper) r.setProperty("--copper", S.theme.copper); if (S.theme.cream) r.setProperty("--cream", S.theme.cream); }
  // الزبونة جاية منين (فيسبوك/إنستجرام/...) — بيتسجل مع الطلب
  const SRC = (() => {
    try {
      const q = new URLSearchParams(location.search), raw = (q.get("src") || q.get("utm_source") || "").toLowerCase(), ref = document.referrer.toLowerCase();
      const pickSrc = (s) => /fb|facebook/.test(s) ? "facebook" : /ig|instagram/.test(s) ? "instagram" : /wa|whatsapp/.test(s) ? "whatsapp" : /tiktok|tt/.test(s) ? "tiktok" : /telegram|t\.me|tg/.test(s) ? "telegram" : "";
      const found = pickSrc(raw) || (ref && !ref.includes(location.host) ? pickSrc(ref) : "");
      if (found) sessionStorage.setItem("sham_src", found);
      return sessionStorage.getItem("sham_src") || "website";
    } catch (e) { return "website"; }
  })();
  const GOVS0 = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];
  const GOVS = (S.governorates || GOVS0.map((name) => ({ name, fee: "" }))).filter((g) => g.active !== false);
  const govFee = (name, city) => { const g = GOVS.find((x) => x.name === name); if (!g) return null; const c = city && (g.cities || []).find((x) => x.name === city); if (c && c.fee !== "" && c.fee != null) return Number(c.fee); return g.fee !== "" && g.fee != null ? Number(g.fee) : null; };
  const ICON = {
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    needle: '<svg viewBox="0 0 24 24"><path d="M19 5 7 17l-2 2M15 5.5a2.5 2.5 0 1 1 3.5 3.5"/><path d="M4 20c3-1 6-4 6-7"/></svg>',
    hanger: '<svg viewBox="0 0 24 24"><path d="M12 7a2 2 0 1 1 2-2c0 1.2-2 1.6-2 3l8.5 6.3a1.5 1.5 0 0 1-.9 2.7H4.4a1.5 1.5 0 0 1-.9-2.7L12 8"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4v10l-8 4-8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    hook: '<svg viewBox="0 0 44 44"><path d="M22 30V24c0-3 5-4 5-9a5 5 0 0 0-10 0"/><path d="M4 42 22 30l18 12" stroke-width="3"/></svg>'
  };

  /* ---------- garment illustration used until real photos are added ---------- */
  let uid = 0;
  function garmentSVG(p, view) {
    const id = "g" + (++uid);
    const red = p.colors.some((c) => /أحمر|زهري/.test(c));
    const thread = red ? "#a3242b" : "#c8a27a";
    const thread2 = red ? "#d9b38f" : "#7b2430";
    const base = /بيج/.test(p.colors[0] || "") && p.type === "بيزك" ? "#d9c6aa" : "#16181d";
    const pat = '<pattern id="' + id + '" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="' + base + '"/><path d="M4 0 8 4 4 8 0 4Z" fill="' + thread + '"/><circle cx="4" cy="4" r="1.2" fill="' + thread2 + '"/></pattern>';
    let body, emb = "";
    if (["شال", "كاب"].includes(p.type)) {
      body = '<path d="M62 10q23 10 46 0l52 92-30 18-8-14 6 120H42l6-120-8 14-30-18Z" fill="' + base + '"/>';
      emb = '<path d="M14 100 40 116l-6 0 0 8-24-16Z" fill="url(#' + id + ')"/><path d="M156 100 130 116h6v8l24-16Z" fill="url(#' + id + ')"/><rect x="62" y="22" width="46" height="60" fill="url(#' + id + ')"/><rect x="42" y="226" width="86" height="10" fill="url(#' + id + ')"/>';
    } else {
      const w = isKids(p) ? 0.86 : 1;
      body = '<g transform="translate(' + (85 - 85 * w) + ',0) scale(' + w + ',1)"><path d="M58 8q27 12 54 0l40 34-12 20-12-8 26 214H16l26-214-12 8-12-20Z" fill="' + base + '"/></g>';
      if (p.type === "فستان" || isKids(p)) {
        emb = '<rect x="64" y="22" width="42" height="66" fill="url(#' + id + ')"/><rect x="78" y="88" width="14" height="174" fill="url(#' + id + ')"/><rect x="26" y="246" width="118" height="14" fill="url(#' + id + ')"/><rect x="132" y="50" width="14" height="10" fill="url(#' + id + ')" transform="rotate(38 139 55)"/><rect x="24" y="50" width="14" height="10" fill="url(#' + id + ')" transform="rotate(-38 31 55)"/>';
      } else if (p.type !== "بيزك") {
        emb = '<path d="M74 12 79 262h-9Z" fill="url(#' + id + ')"/><path d="M96 12 91 262h9Z" fill="url(#' + id + ')"/><rect x="18" y="250" width="134" height="10" fill="url(#' + id + ')"/><path d="M84 13v249" stroke="#0c0d10" stroke-width="2"/>';
      }
    }
    const bg = view === "full" ? '<rect width="170" height="270" fill="#efe6d8"/>' : "";
    return '<svg viewBox="0 0 170 270" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>' + pat + "</defs>" + bg + body + emb + "</svg>";
  }
  // photo with graceful fallback to the illustration
  const thumb = (s) => (/\.webp$/.test(s || "") && !/-t\.webp$/.test(s) ? s.replace(/\.webp$/, "-t.webp") : s);
  const priceHtml = (p) => money(p.price) + (p.comparePrice > p.price && p.price != null ? ' <s class="was">' + money(p.comparePrice) + "</s>" : "");
  const isOut = (p, color, size) => !!(p.stock && p.stock.some((s) => s.out && (!color || s.color === color) && (!size || s.size === size)) && !p.stock.some((s) => !s.out && (!color || s.color === color) && (!size || s.size === size)));
  const sizesOf = (p) => (p.freeSize ? ["فري سايز"] : S.sizes);
  function media(p, cls, which) {
    const src = thumb(which === 2 ? p.image2 : p.image);
    if (!src) return '<div class="gph">' + garmentSVG(p, "full") + "</div>";
    return '<div class="gph">' + garmentSVG(p, "full") + '</div><img class="im ' + (cls || "") + '" src="/' + esc(src) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.remove()">';
  }

  /* ---------- shell ---------- */
  function shell() {
    const navLinks = '<a href="#/c/all">كل الموديلات</a>' + S.categories.filter((c) => P.some((p) => p.type === c.type)).slice(0, 6).map((c) => '<a href="#/c/' + encodeURIComponent(c.type) + '">' + esc(c.label) + "</a>").join("");
    $("#nav").innerHTML = navLinks;
    $("#mobileNav").innerHTML = '<a href="#/">الرئيسية</a><a href="#/c/all">كل الموديلات</a>' + S.categories.map((c) => '<a href="#/c/' + encodeURIComponent(c.type) + '">' + esc(c.label) + "</a>").join("") + '<a href="#/info">الشحن والاستبدال</a>';
    $("#footShop").innerHTML = S.categories.slice(0, 6).map((c) => '<li><a href="#/c/' + encodeURIComponent(c.type) + '">' + esc(c.label) + "</a></li>").join("");
    $("#fbLink").href = S.facebook; $("#igLink").href = S.instagram;
    const hi = waUrl("أهلاً شام فاشون، عايزة أسأل عن موديل");
    $("#waLink").href = hi; $("#waFloat").href = hi; $("#footWa").href = hi;
    $("#footPhone").textContent = "واتساب: " + S.phoneDisplay;
    $("#footMail").textContent = S.email;
    $("#year").textContent = new Date().getFullYear();
    $("#payTags").innerHTML = S.payment.map((p) => "<span>" + esc(p) + "</span>").join("");
    $("#cGov").innerHTML = '<option value="">اختاري المحافظة</option>' + GOVS.map((g) => "<option>" + esc(g.name) + "</option>").join("");
    $("#cPay").innerHTML = S.payment.map((p) => "<option>" + esc(p) + "</option>").join("");

    // rotating announcement
    const box = $("#announce");
    box.innerHTML = S.announcements.map((a, i) => '<div class="announce-item' + (i ? "" : " on") + '">' + esc(a) + "</div>").join("");
    let ai = 0; const items = $$(".announce-item", box);
    if (items.length > 1) setInterval(() => {
      const cur = items[ai]; cur.classList.remove("on"); cur.classList.add("out");
      setTimeout(() => cur.classList.remove("out"), 650);
      ai = (ai + 1) % items.length; items[ai].classList.add("on");
    }, 3800);

    // header shrink + back-to-top
    const onScroll = () => {
      $("#header").classList.toggle("scrolled", scrollY > 30);
      $("#toTop").classList.toggle("show", scrollY > 700);
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    $("#toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

    // menu + search
    $("#menuBtn").onclick = () => { $("#mobileMenu").hidden = false; };
    $("#mobileMenu").addEventListener("click", (e) => { if (e.target.closest("a,[data-close-menu]")) $("#mobileMenu").hidden = true; });
    $("#searchBtn").onclick = () => { const b = $("#searchBar"); b.hidden = !b.hidden; if (!b.hidden) $("#searchInput").focus(); };
    $("#searchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") { location.hash = "#/c/all?q=" + encodeURIComponent(e.target.value.trim()); $("#searchBar").hidden = true; }
    });
  }

  /* ---------- reveal on scroll ---------- */
  let io;
  function observe(root) {
    if (!("IntersectionObserver" in window)) { $$(".reveal, .rack", root).forEach((el) => el.classList.add("in")); return; }
    io = io || new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.15 });
    $$(".reveal, .rack", root).forEach((el) => io.observe(el));
  }

  /* ---------- pieces ---------- */
  function card(p) {
    const hand = /يدوي/.test(p.note || "");
    return '<article class="card"><div class="card-top">' +
      '<a class="card-media" href="#/p/' + p.id + '" aria-label="' + esc(p.name) + '">' +
        (p.soldOut ? '<span class="tag sold">نفدت</span>' : hand ? '<span class="tag copper">تطريز يدوي</span>' : p.isNew ? '<span class="tag">جديد</span>' : "") +
        media(p, "im1", 1) + (p.image2 ? '<img class="im im2" src="/' + esc(thumb(p.image2)) + '" alt="" loading="lazy" onerror="this.remove()">' : "") +
      "</a>" +
      '<div class="quick"><button class="btn" data-quick="' + p.id + '">اختاري المقاس</button></div></div>' +
      '<div class="card-body"><a href="#/p/' + p.id + '" class="card-name">' + esc(p.name) + "</a>" +
        '<span class="card-desc">' + esc(catLabel(p.type)) + (p.code ? " · كود " + esc(p.code) : "") + (p.note && !hand ? " · " + esc(p.note) : "") + "</span>" +
        swatches(p) +
        '<span class="card-price' + (p.price == null ? ' ask-price' : '') + '">' + priceHtml(p) + "</span>" +
      "</div></article>";
  }
  const SW = { "أحمر": "#9b1f2a", "بيج": "#d8c3a2", "زهري": "#d98ca5", "زيتي": "#6b6a3a", "فضي": "#bfc3c7", "فيروزي": "#2aa6a0", "أسود": "#16181d", "أبيض": "#f5f2ec" };
  function swatches(p) {
    const s = p.colors.filter((c) => SW[c]);
    return s.length ? '<div class="swatches">' + s.map((c) => '<span class="sw" title="' + esc(c) + '" style="background:' + SW[c] + '"></span>').join("") + "</div>" : "";
  }
  function slider(items) {
    return '<div class="slider"><button class="rack-arrow prev" aria-label="السابق">' + ICON.arrowR + '</button>' +
      '<div class="slider-track">' + items.map(card).join("") + '</div>' +
      '<button class="rack-arrow next" aria-label="التالي">' + ICON.arrowL + '</button><div class="dots"></div></div>';
  }
  function wireSlider(root) {
    $$(".slider", root).forEach((sl) => {
      const tr = $(".slider-track", sl), dots = $(".dots", sl);
      const pages = () => Math.max(1, Math.ceil((tr.scrollWidth - 4) / tr.clientWidth));
      const draw = () => {
        const n = pages(), i = Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth);
        dots.innerHTML = n > 1 ? Array.from({ length: n }, (_, k) => '<button class="' + (k === i ? "on" : "") + '" aria-label="صفحة ' + (k + 1) + '"></button>').join("") : "";
      };
      const go = (dir) => tr.scrollBy({ left: -dir * tr.clientWidth * 0.9 });
      $(".next", sl).onclick = () => go(1); $(".prev", sl).onclick = () => go(-1);
      dots.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const k = $$("button", dots).indexOf(b); tr.scrollTo({ left: -k * tr.clientWidth }); };
      tr.addEventListener("scroll", () => requestAnimationFrame(draw), { passive: true });
      addEventListener("resize", draw); draw();
    });
  }
  function rack(items) {
    return '<div class="rack"><div class="rail"></div>' +
      '<button class="rack-arrow prev" aria-label="السابق">' + ICON.arrowR + '</button>' +
      '<div class="rack-viewport"><div class="rack-track">' + items.map((p, i) =>
        '<a class="hanger" href="#/p/' + p.id + '" style="transition-delay:' + (i * 70) + 'ms" draggable="false">' +
          '<span class="hook">' + ICON.hook + "</span>" +
          '<span class="garment"><span class="gph" style="display:block">' + garmentSVG(p) + "</span></span>" +
          '<span class="h-name">' + esc(p.name) + "</span></a>").join("") +
      '</div></div><button class="rack-arrow next" aria-label="التالي">' + ICON.arrowL + "</button></div>" +
      '<div class="rack-floor"></div>';
  }
  function wireRack(root) {
    const r = $(".rack", root); if (!r) return;
    // swap illustration for real photo when it exists
    $$(".hanger", r).forEach((h, i) => {
      const p = byId(h.getAttribute("href").split("/").pop());
      const img = new Image(); img.alt = p.name; img.draggable = false;
      img.onload = () => { const g = $(".garment", h); g.innerHTML = ""; g.appendChild(img); };
      if (p.image) img.src = "/" + p.image;
    });
    const vp = $(".rack-viewport", r);
    let down = false, sx = 0, sl = 0, moved = false;
    vp.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = vp.scrollLeft; vp.classList.add("dragging"); });
    addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; vp.scrollLeft = sl - dx; });
    addEventListener("pointerup", () => { down = false; vp.classList.remove("dragging"); });
    vp.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
    $(".next", r).onclick = () => vp.scrollBy({ left: -360, behavior: "smooth" });
    $(".prev", r).onclick = () => vp.scrollBy({ left: 360, behavior: "smooth" });
  }

  /* ---------- pages ---------- */
  function home() {
    const H = S.hero;
    const counts = S.categories.map((c) => ({ ...c, items: P.filter((p) => p.type === c.type) })).filter((c) => c.items.length);
    const view = $("#view");
    view.innerHTML =
      '<section class="hero"><div class="hero-copy"><p class="kicker anim">' + esc(H.kicker) + '</p><h1 class="anim">' + esc(H.title) + '</h1><p class="anim">' + esc(H.text) + "</p>" +
        '<div class="hero-ctas anim"><a class="btn btn-dark" href="' + H.cta1.href + '">' + esc(H.cta1.label) + '</a><a class="btn btn-outline" href="' + H.cta2.href + '">' + esc(H.cta2.label) + '</a></div></div><div class="hero-media" id="heroMedia"><div class="hero-art"><img src="/images/logo-mark.png" alt=""></div></div></section>' +
      '<section class="trust"><div class="wrap trust-in">' +
        trust(ICON.truck, "الشحن لكل المحافظات", "القاهرة والجيزة خلال 72 ساعة") + trust(ICON.cash, "الدفع عند الاستلام", "أو إنستاباي وفودافون كاش") +
        trust(ICON.needle, "تطريز يدوي", "تراث سيناوي وفلسطيني") + trust(ICON.swap, "استبدال 14 يوم", "من تاريخ الاستلام") + "</div></section>" +
      '<section class="rack-sec"><div class="s-head reveal"><p class="kicker">على الشماعة</p><h2>وصل جديد</h2></div>' + rack(pick(S.rack)) +
        '<p class="rack-hint">' + ICON.arrowR + "اسحبي يمين وشمال وشوفي باقي القطع" + ICON.arrowL + '</p><div style="text-align:center"><a class="btn btn-pill" href="#/c/all">تسوقي كل الموديلات</a></div></section>' +
      '<section class="section"><div class="wrap"><div class="s-head side reveal"><div><h2>تسوقي القطع الجديدة</h2><p>أحدث الموديلات، جاهزة للشحن لكل المحافظات.</p></div><a class="link-arrow" href="#/c/all">شوفي الكل ←</a></div><div class="reveal">' + slider(pick(S.newArrivals)) + "</div></div></section>" +
      '<section class="section" style="padding-top:20px"><div class="wrap"><div class="s-head side reveal"><div><p class="kicker">تسوقي حسب القسم</p><h2>اختاري اللي يناسبك</h2></div></div><div class="cats">' +
        counts.slice(0, 5).map((c, i) => '<a class="cat reveal" style="transition-delay:' + i * 80 + 'ms" href="#/c/' + encodeURIComponent(c.type) + '"><div class="cat-media">' + media(c.items.find((x) => x.image) || c.items[0], "", 1) + '<span class="chip">قسم · ' + esc(c.label) + "</span></div><b>" + esc(c.label) + "</b><span>" + c.items.length + " قطعة</span></a>").join("") +
      "</div></div></section>" +
      '<section class="section band"><div class="wrap"><div class="s-head side reveal"><div><p class="kicker">موسم رمضان والعيد</p><h2>اختيارات الموسم</h2></div><a class="link-arrow" href="#/c/فستان">كل الفساتين ←</a></div><div class="grid">' +
        pick(S.seasonPicks).map((p, i) => '<div class="reveal" style="transition-delay:' + (i % 4) * 90 + 'ms">' + card(p) + "</div>").join("") + "</div></div></section>" +
      '<section class="split"><div class="split-copy reveal"><p class="kicker">طقم الأم وبنتها</p><h2>نفس التطريز…<br>للأم وبنتها</h2><p>موديلات أطفالي متطرزة بنفس روح العبايات الكبيرة. اختاري الطقم واتصوروا سوا في العيد.</p><a class="btn" href="#/c/أطفالي">شوفي الأطفالي</a></div>' +
        '<div class="split-media" id="splitMedia"><div class="hero-art"><img src="/images/logo-mark.png" alt=""></div></div></section>' +
      ((S.videos || []).length ? '<section class="section reels-sec"><div class="wrap"><div class="s-head reveal"><p class="kicker">من المحل</p><h2>شوفي بالفيديو</h2></div></div><div class="reels">' +
        S.videos.map((v) => '<div class="reel reveal"><video src="/' + esc(v) + '" poster="/' + esc(v.replace(".mp4", ".jpg")) + '" muted loop playsinline preload="none"></video></div>').join("") +
        '</div><p class="rack-hint">اسحبي يمين وشمال</p></section>' : "") +
      '<section class="section"><div class="wrap"><div class="s-head reveal"><p class="kicker">الطلب سهل</p><h2>اطلبي في 4 خطوات</h2></div><div class="steps">' +
        step(1, ICON.hanger, "اختاري الموديل", "اختاري الموديل واللون والمقاس وضيفيه للسلة.") +
        step(2, ICON.chat, "ابعتي الطلب", "اكتبي بياناتك والطلب يوصلنا على الواتساب. من غير حساب.") +
        step(3, ICON.box, "نأكد ونشحن", "نأكد معاكي المقاس ومصاريف الشحن ونبعت الأوردر.") +
        step(4, ICON.swap, "استلمي براحتك", "ادفعي عند الاستلام، والاستبدال متاح خلال 14 يوم.") +
      "</div></div></section>";
    // optional hero / split media from images folder
    loadMedia($("#heroMedia"), H.video, H.image);
    loadMedia($("#splitMedia"), null, S.splitImage);
    wireVideos(view);
    wireRack(view); wireSlider(view); observe(view);
  }
  function loadMedia(box, video, image) {
    if (video) {
      const v = document.createElement("video");
      Object.assign(v, { muted: true, autoplay: true, loop: true, playsInline: true }); v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.onloadeddata = () => { box.innerHTML = ""; box.appendChild(v); };
      v.onerror = () => tryImg();
      v.src = "/" + video; return;
    }
    tryImg();
    function tryImg() { if (!image) return; const i = new Image(); i.alt = ""; i.onload = () => { box.innerHTML = ""; box.appendChild(i); }; i.src = "/" + image; }
  }
  function wireVideos(root) {
    const vids = $$(".reel video", root); if (!vids.length) return;
    if (!("IntersectionObserver" in window)) return;
    const vo = new IntersectionObserver((ents) => ents.forEach((en) => {
      const v = en.target; if (en.isIntersecting) { v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.6 });
    vids.forEach((v) => { vo.observe(v); v.addEventListener("click", () => { v.muted = !v.muted; v.parentElement.classList.toggle("sound", !v.muted); }); });
  }
  const trust = (ic, b, s) => '<div class="trust-item">' + ic + "<div><b>" + b + "</b><span>" + s + "</span></div></div>";
  const step = (n, ic, b, t) => '<div class="step reveal" style="transition-delay:' + (n - 1) * 90 + 'ms"><span class="n">0' + n + '</span><div class="ic">' + ic + "</div><b>" + b + "</b><p>" + t + "</p></div>";

  function collection(type, params) {
    const q = params.get("q") || "";
    const sort = params.get("s") || "";
    let list = P.filter((p) => type === "all" || p.type === type);
    if (q) { const nq = norm(q); list = list.filter((p) => norm(p.name + " " + p.code + " " + p.type).includes(nq)); }
    const pv = (x, d) => (x.price == null ? d : x.price);
    if (sort === "low") list = list.slice().sort((a, b) => pv(a, 1e9) - pv(b, 1e9));
    if (sort === "high") list = list.slice().sort((a, b) => pv(b, -1) - pv(a, -1));
    if (!sort) list = list.filter((x) => x.image).concat(list.filter((x) => !x.image));
    const title = q ? "نتايج البحث: " + q : type === "all" ? "كل الموديلات" : catLabel(type);
    const view = $("#view");
    view.innerHTML = '<div class="wrap"><div class="page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / ' + esc(title) + "</div><h1>" + esc(title) + "</h1></div>" +
      '<div class="toolbar"><div class="chips"><a href="#/c/all" class="' + (type === "all" ? "on" : "") + '">الكل</a>' +
        S.categories.filter((c) => P.some((p) => p.type === c.type)).map((c) => '<a href="#/c/' + encodeURIComponent(c.type) + '" class="' + (type === c.type ? "on" : "") + '">' + esc(c.label) + "</a>").join("") + "</div>" +
        '<label class="muted small">' + list.length + ' قطعة · <select id="sortSel" aria-label="ترتيب"><option value="">الترتيب: المميز</option><option value="low">السعر: من الأقل</option><option value="high">السعر: من الأعلى</option></select></label></div>' +
      '<div class="grid" style="padding-bottom:80px">' + (list.length ? list.map((p, i) => '<div class="reveal" style="transition-delay:' + (i % 4) * 70 + 'ms">' + card(p) + "</div>").join("") : '<p class="empty">مفيش موديل بالاسم ده. جربي اسم تاني أو اسألينا على الواتساب.</p>') + "</div></div>";
    $("#sortSel").value = sort;
    $("#sortSel").onchange = (e) => { const p2 = new URLSearchParams(params); e.target.value ? p2.set("s", e.target.value) : p2.delete("s"); location.hash = "#/c/" + encodeURIComponent(type) + (p2.toString() ? "?" + p2 : ""); };
    observe(view);
  }

  function product(id) {
    const p = byId(id);
    if (!p) { $("#view").innerHTML = '<div class="wrap"><p class="empty">الموديل ده مش موجود. <a href="#/c/all">شوفي كل الموديلات</a></p></div>'; return; }
    const kids = isKids(p);
    const rel0 = P.filter((x) => x.type === p.type && x.id !== p.id);
    const related = rel0.filter((x) => x.image).concat(rel0.filter((x) => !x.image)).slice(0, 8);
    const view = $("#view");
    view.innerHTML = '<div class="wrap"><div class="crumbs" style="padding-top:26px"><a href="#/">الرئيسية</a> / <a href="#/c/' + encodeURIComponent(p.type) + '">' + esc(catLabel(p.type)) + "</a> / " + esc(p.name) + "</div>" +
      '<div class="pdp"><div class="gallery"><div class="thumbs"><button class="on" data-src="1"><div class="gph">' + garmentSVG(p, "full") + '</div></button><button data-src="2" hidden></button></div>' +
        '<div class="main-img" id="mainImg"><div class="gph">' + garmentSVG(p, "full") + "</div></div></div>" +
      '<div class="pinfo"><span class="type">' + esc(catLabel(p.type)) + "</span><h1>" + esc(p.name) + '</h1><span class="code">' + (p.code ? "كود " + esc(p.code) : "") + "</span>" +
        '<p class="price">' + priceHtml(p) + "</p>" + (p.note ? '<p class="note">' + esc(p.note) + "</p>" : "") +
        (p.colors.length ? '<div class="field"><label>اللون</label><div class="opts" id="optColor">' + p.colors.map((c) => '<button type="button" class="opt" aria-pressed="false">' + esc(c) + "</button>").join("") + "</div></div>" : "") +
        (kids ? '<div class="field"><label for="age">سن البنت</label><input id="age" inputmode="numeric" placeholder="مثلاً 8 سنين"></div>'
              : '<div class="field"><div class="lbl-row"><label>المقاس</label><button type="button" class="guide-link" id="sizeGuideBtn">📏 دليل المقاسات</button></div><div class="opts" id="optSize">' + sizesOf(p).map((s) => '<button type="button" class="opt" aria-pressed="false">' + esc(s) + "</button>").join("") + "</div></div>") +
        '<div class="buy-row"><div class="qty"><button data-q="1" aria-label="أكتر">+</button><span id="qty">1</span><button data-q="-1" aria-label="أقل">−</button></div><button class="btn btn-outline" id="addBtn">أضيفي للسلة</button></div>' +
        '<button class="btn btn-dark btn-block buy-now" id="buyNow">اطلبي دلوقتي</button>' +
        '<div class="mini-trust"><span>' + ICON.cash + 'الدفع عند الاستلام</span><span>' + ICON.truck + 'شحن لكل المحافظات</span><span>' + ICON.swap + 'استبدال 14 يوم</span></div>' +
        '<p class="err" id="pErr" hidden></p>' +
        '<a class="ask" target="_blank" rel="noopener" href="' + waUrl("أهلاً، عايزة أسأل عن موديل " + p.name + (p.code ? " كود " + p.code : "")) + '">' + ICON.chat + "اسألي عن الموديل ده على الواتساب</a>" +
        (() => { const A = p.attrs || {}, L = { material: "الخامة", embroidery: "نوع التطريز", occasion: "المناسبة", length: "طول القطعة", extras: "البطانة والإكسسوارات" }; const rows = Object.keys(L).filter((k) => A[k]).map((k) => "<li><b>" + L[k] + ":</b> " + esc(A[k]) + "</li>").join("");
          return rows || A.care ? '<div class="acc">' + (rows ? "<details open><summary>تفاصيل القطعة</summary><ul>" + rows + "</ul></details>" : "") + (A.care ? "<details><summary>الغسيل والعناية</summary><p class=\"faq-a\">" + esc(A.care) + "</p></details>" : "") + "</div>" : ""; })() +
        '<div class="acc"><details open><summary>الشحن</summary><ul>' + S.shipping.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ul></details>" +
        "<details><summary>الدفع</summary><ul>" + S.payment.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ul></details>" +
        "<details><summary>الاستبدال والاسترجاع</summary><ul>" + S.policy.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ul></details>" +
        "<details><summary>جدول المقاسات</summary>" + sizeTable() + "</details>" + (S.faq || []).map((f) => "<details><summary>" + esc(f.q) + "</summary><p class=\"faq-a\">" + esc(f.a) + "</p></details>").join("") + "</div></div>" +
      (S.reviewsEnabled !== false ? '<section class="reviews" id="reviews"><div class="rv-head"><h2>آراء الزباين</h2><button class="btn btn-outline" id="rvOpen">اكتبي رأيك</button></div>' +
        '<form class="rv-form" id="rvForm" hidden><div class="stars-in" id="rvStars">' + [1,2,3,4,5].map((n) => '<button type="button" data-s="' + n + '" aria-label="' + n + ' نجوم">★</button>').join("") + '</div>' +
        '<input id="rvName" placeholder="اسمك" maxlength="40"><textarea id="rvText" rows="3" placeholder="رأيك في الموديل والخامة والتوصيل" maxlength="600"></textarea><button class="btn btn-dark" type="submit">ابعتي رأيك</button><p class="small muted" id="rvMsg"></p></form>' +
        '<div id="rvList" class="rv-list"><p class="muted small">جاري التحميل…</p></div></section>' : "") +
      '<div class="sticky-buy" id="stickyBuy"><div><b>' + esc(p.name) + '</b><span>' + money(p.price) + '</span></div><button class="btn btn-dark" id="stickyBtn">اطلبي دلوقتي</button></div>' +
      (related.length ? '<div class="s-head side"><div><h2 style="font-size:30px">ممكن يعجبك كمان</h2></div></div><div style="padding-bottom:80px">' + slider(related) + "</div>" : "") + "</div>";

    if (S.reviewsEnabled !== false) loadReviews(p);
    // real photos
    const main = $("#mainImg"), tbox = $(".thumbs", view);
    if (p.images && p.images.length) {
      tbox.innerHTML = p.images.map((src, i) => '<button class="' + (i ? "" : "on") + '" data-i="' + i + '"><img src="/' + esc(src) + '" alt="" loading="lazy"></button>').join("");
      main.innerHTML = '<img src="/' + esc(p.images[0]) + '" alt="' + esc(p.name) + '">';
      if (p.images.length < 2) tbox.style.display = "none";
    } else tbox.style.display = "none";
    let cur = 0; const n = (p.images || []).length;
    const show = (i) => {
      if (!n) return; cur = (i + n) % n;
      $$("button", tbox).forEach((t, k) => t.classList.toggle("on", k === cur));
      main.classList.remove("zoom");
      main.innerHTML = '<img src="/' + esc(p.images[cur]) + '" alt="' + esc(p.name) + '">' + (n > 1 ? '<span class="g-count">' + (cur + 1) + " / " + n + '</span><button class="g-nav g-prev" aria-label="السابقة">' + ICON.arrowR + '</button><button class="g-nav g-next" aria-label="التالية">' + ICON.arrowL + "</button>" : "");
    };
    show(0);
    tbox.onclick = (e) => { const b = e.target.closest("button"); if (b) show(Number(b.dataset.i)); };
    main.addEventListener("click", (e) => {
      if (e.target.closest(".g-next")) { e.stopPropagation(); show(cur + 1); }
      else if (e.target.closest(".g-prev")) { e.stopPropagation(); show(cur - 1); }
    }, true);
    let tx = null;
    main.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(cur + (dx > 0 ? 1 : -1)); tx = null; });
    main.onclick = () => main.classList.toggle("zoom");
    main.onmousemove = (e) => { const im = $("img", main); if (!im || !main.classList.contains("zoom")) return; const r = main.getBoundingClientRect(); im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%"; };

    const sel = { qty: 1 };
    const opts = (box, key) => { if (!box) return; const bs = $$(".opt", box); if (bs.length === 1) { bs[0].setAttribute("aria-pressed", "true"); sel[key] = bs[0].textContent; }
      box.onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; bs.forEach((o) => o.setAttribute("aria-pressed", o === b)); sel[key] = b.textContent; $("#pErr").hidden = true; box.closest(".field").classList.remove("need"); }; };
    opts($("#optColor"), "color"); opts($("#optSize"), "size");
    const paintStock = () => { // المقاسات اللي خلصت بتتقفل (من المخزون الفعلي بس)
      $$("#optSize .opt").forEach((b) => { const o = isOut(p, sel.color, b.textContent); b.disabled = o; b.classList.toggle("out", o); if (o && sel.size === b.textContent) { sel.size = null; b.setAttribute("aria-pressed", "false"); } });
      $$("#optColor .opt").forEach((b) => { const o = isOut(p, b.textContent, null); b.disabled = o; b.classList.toggle("out", o); });
    };
    if (p.stock) { paintStock(); view.addEventListener("click", (e) => { if (e.target.closest("#optColor .opt")) setTimeout(paintStock); }); }
    $(".qty", view).onclick = (e) => { const b = e.target.closest("button"); if (!b) return; sel.qty = Math.max(1, Math.min(20, sel.qty + Number(b.dataset.q))); $("#qty").textContent = sel.qty; };
    const tryAdd = (go) => {
      if (p.soldOut) { window.open(waUrl("أهلاً، الموديل " + p.name + (p.code ? " كود " + p.code : "") + " هيرجع إمتى؟"), "_blank", "noopener"); return; }
      const err = (m, box) => {
        $("#pErr").textContent = m; $("#pErr").hidden = false; toast(m);
        const f = box && box.closest(".field");
        if (f) { f.classList.remove("need"); void f.offsetWidth; f.classList.add("need"); f.scrollIntoView({ behavior: "smooth", block: "center" }); }
      };
      if (p.colors.length && !sel.color) return err("اختاري اللون الأول", $("#optColor"));
      if (kids) { const a = $("#age").value.trim(); if (!a) return err("اكتبي سن البنت الأول", $("#age")); sel.size = "سن " + a; }
      else if (!sel.size) return err("اختاري المقاس الأول", $("#optSize"));
      addToCart(p, sel.color || "", sel.size, sel.qty); openCart(); if (go) showStep(true);
    };
    if (p.soldOut) { $("#addBtn").textContent = "نفدت الكمية"; $("#addBtn").disabled = true; $("#buyNow").textContent = "اسألي هيرجع إمتى على الواتساب"; }
    $("#addBtn").onclick = () => tryAdd(false);
    $("#buyNow").onclick = () => tryAdd(true);
    $("#stickyBtn").onclick = () => { if ((p.colors.length && !sel.color) || (!kids && !sel.size) || (kids && !$("#age").value.trim())) { $("#buyNow").scrollIntoView({ behavior: "smooth", block: "center" }); tryAdd(true); } else tryAdd(true); };
    const sg = $("#sizeGuideBtn"); if (sg) sg.onclick = openSizeGuide;
    const sb = $("#stickyBuy"), bn = $("#buyNow");
    if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { const on = !en.isIntersecting && en.boundingClientRect.top < 0; sb.classList.toggle("show", on); document.body.classList.toggle("sticky-on", on); }).observe(bn);
    wireSlider(view);
  }

  function sizeTable() {
    return '<table class="size-table"><thead><tr><th>المقاس</th><th>الوزن</th><th>العرض من الباط للباط</th></tr></thead><tbody>' +
      (S.sizeChart || []).map((r) => "<tr><td><b>" + esc(r.size) + "</b></td><td>" + esc(r.weight) + "</td><td>" + esc(r.width) + (r.note ? '<small>' + esc(r.note) + "</small>" : "") + "</td></tr>").join("") + "</tbody></table>";
  }
  function openSizeGuide() {
    let m = $("#sizeModal");
    if (!m) {
      m = document.createElement("div"); m.id = "sizeModal"; m.className = "modal-wrap";
      m.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-label="دليل المقاسات"><button class="icon-btn modal-x" aria-label="إغلاق">✕</button>' +
        '<h3>دليل المقاسات</h3>' + sizeTable() +
        '<div class="measure"><svg viewBox="0 0 120 150" aria-hidden="true"><path d="M40 10q20 10 40 0l26 22-9 14-9-6 10 104H22l10-104-9 6-9-14Z" fill="#efe6d8" stroke="#093d66" stroke-width="1.5"/><path d="M30 46h60" stroke="#a87a58" stroke-width="2" stroke-dasharray="3 3"/><path d="M30 42v8M90 42v8" stroke="#a87a58" stroke-width="2"/></svg>' +
        '<div><b>إزاي تقيسي؟</b><p>افردي عباية بتلبسيها على سطح مستوي، وقيسي العرض من الباط للباط. قارني الرقم بالجدول، ولو بين مقاسين اختاري الأكبر.</p><p>محتارة؟ ابعتيلنا الطول والوزن على الواتساب ونختارلك المقاس.</p></div></div></div>';
      document.body.appendChild(m);
      m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".modal-x")) m.classList.remove("on"); });
    }
    requestAnimationFrame(() => m.classList.add("on"));
  }

  function info() {
    const box = (t, arr) => '<div class="info-card reveal"><h3>' + t + "</h3><ul>" + arr.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ul></div>";
    $("#view").innerHTML = '<div class="wrap"><div class="page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / الشحن والاستبدال</div><h1>الشحن والدفع والاستبدال</h1></div><div class="info-grid" style="padding-top:20px">' +
      box("الشحن", S.shipping) + box("الدفع", S.payment) + box("الاستبدال والاسترجاع", S.policy) + "</div></div>";
    observe($("#view"));
  }

  function loadReviews(p) {
    const box = $("#rvList"); let rating = 5;
    const stars = (n) => "★★★★★".slice(0, n) + '<span class="off">' + "★★★★★".slice(n) + "</span>";
    fetch("/api/shop?a=reviews&p=" + encodeURIComponent(p.id)).then((r) => r.ok ? r.json() : { reviews: [] }).then((d) => {
      if (!$("#rvList")) return;
      const list = d.reviews || [];
      box.innerHTML = list.length ? list.map((r) => '<div class="rv"><div class="rv-top"><b>' + esc(r.name) + '</b><span class="stars">' + stars(r.rating) + "</span></div><p>" + esc(r.text) + "</p></div>").join("")
        : '<p class="muted small">لسه مفيش آراء على الموديل ده. كوني أول واحدة تكتب رأيها.</p>';
    }).catch(() => { box.innerHTML = '<p class="muted small">لسه مفيش آراء على الموديل ده.</p>'; });
    const paint = () => $$("#rvStars button").forEach((b) => b.classList.toggle("on", +b.dataset.s <= rating));
    paint();
    $("#rvStars").onclick = (e) => { const b = e.target.closest("button"); if (b) { rating = +b.dataset.s; paint(); } };
    $("#rvOpen").onclick = () => { $("#rvForm").hidden = !$("#rvForm").hidden; };
    $("#rvForm").onsubmit = async (e) => {
      e.preventDefault();
      const name = $("#rvName").value.trim(), text = $("#rvText").value.trim(), msg = $("#rvMsg");
      if (!name || text.length < 3) { msg.textContent = "اكتبي اسمك ورأيك"; return; }
      msg.textContent = "بنبعت…";
      try {
        const r = await fetch("/api/shop?a=review", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ p: p.id, name, text, rating }) });
        if (!r.ok) throw 0;
        $("#rvForm").reset(); msg.textContent = "شكراً! رأيك هيظهر بعد المراجعة.";
      } catch (err) { msg.textContent = "مقدرناش نبعت دلوقتي. ممكن تبعتي رأيك على الواتساب."; }
    };
  }
  function toast(m) { const t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2600); }

  /* ---------- router ---------- */
  function route() {
    document.body.classList.remove("sticky-on");
    if (typeof closeCart === "function" && !$("#drawer").hidden) closeCart();
    const h = decodeURIComponent(location.hash.slice(1) || "/");
    const [path, qs] = h.split("?"); const params = new URLSearchParams(qs || "");
    const parts = path.split("/").filter(Boolean);
    $$(".nav a").forEach((a) => a.classList.toggle("active", decodeURIComponent(a.getAttribute("href").slice(1)) === path));
    if (parts[0] === "c") collection(parts[1] || "all", params);
    else if (parts[0] === "p") product(parts[1]);
    else if (parts[0] === "info") info();
    else home();
    scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
  addEventListener("hashchange", route);

  /* ---------- quick add from cards ---------- */
  document.addEventListener("click", (e) => { const q = e.target.closest("[data-quick]"); if (q) location.hash = "#/p/" + q.dataset.quick; });

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("sham_cart") || "[]"); } catch (e) { cart = []; }
  cart = cart.filter((l) => byId(l.id));
  const save = () => { try { localStorage.setItem("sham_cart", JSON.stringify(cart)); } catch (e) {} };
  function addToCart(p, color, size, qty) {
    const ex = cart.find((l) => l.id === p.id && l.color === color && l.size === size);
    if (ex) ex.qty += qty; else cart.push({ id: p.id, color, size, qty });
    save(); drawCart();
    const b = $("#cartCount"); b.classList.add("bump"); setTimeout(() => b.classList.remove("bump"), 300);
  }
  const total = () => cart.reduce((s, l) => s + (byId(l.id).price || 0) * l.qty, 0);
  const hasAsk = () => cart.some((l) => byId(l.id).price == null);
  function drawCart() {
    $("#cartCount").textContent = cart.reduce((s, l) => s + l.qty, 0);
    $("#cartEmpty").hidden = cart.length > 0;
    $("#toCheckout").disabled = !cart.length;
    $("#drawerFoot").style.display = cart.length ? "" : "none";
    $("#cartItems").innerHTML = cart.map((l, i) => {
      const p = byId(l.id);
      return '<div class="line"><div class="lt">' + media(p, "", 1) + "</div>" +
        "<div><b>" + esc(p.name) + "</b><small>" + [p.code && "كود " + p.code, l.color, l.size].filter(Boolean).map(esc).join(" · ") + "</small>" +
        '<div class="qty"><button data-i="' + i + '" data-d="1" aria-label="أكتر">+</button><span>' + l.qty + '</span><button data-i="' + i + '" data-d="-1" aria-label="أقل">−</button></div></div>' +
        '<div class="lp">' + (p.price == null ? '<span class="small muted">السعر على الواتساب</span>' : money(p.price * l.qty)) + '<br><button class="rm" data-rm="' + i + '">حذف</button></div></div>';
    }).join("");
    drawTotals();
  }
  let coupon = null; // {code, discount, freeShipping}
  function drawTotals() {
    const sub = total(), co = !$("#checkoutView").hidden, gov = $("#cGov").value;
    let ship = co && gov ? govFee(gov, $("#cCity").value) : null;
    if (ship != null && S.freeShippingOver && sub >= Number(S.freeShippingOver)) ship = 0;
    if (coupon && coupon.freeShipping) ship = 0;
    const disc = coupon ? coupon.discount : 0;
    $("#subRow").hidden = !co || !(disc || ship != null);
    $("#cartSub").textContent = money(sub);
    $("#discRow").hidden = !disc; $("#cartDisc").textContent = "− " + money(disc);
    $("#shipRow").hidden = !co; $("#cartShip").textContent = ship == null ? (gov ? "يتأكد على الواتساب" : "اختاري المحافظة") : ship === 0 ? "مجاناً" : money(ship);
    $("#shipNote").hidden = co;
    $("#cartTotal").textContent = money(sub - disc + (ship || 0)) + (hasAsk() ? " +" : "");
  }
  $("#cartItems").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.rm !== undefined) cart.splice(Number(b.dataset.rm), 1);
    else { const l = cart[Number(b.dataset.i)]; l.qty = Math.max(1, Math.min(20, l.qty + Number(b.dataset.d))); }
    save(); drawCart(); if (!cart.length) showStep(false);
  });
  const drawer = $("#drawer"), scrim = $("#scrim");
  function showStep(co) {
    $("#cartView").hidden = co; $("#checkoutView").hidden = !co;
    $("#toCheckout").hidden = co; $("#sendOrder").hidden = !co; $("#backToCart").hidden = !co;
    $("#drawerTitle").textContent = co ? "بيانات التوصيل" : "السلة";
    $("#doneView").hidden = true; $("#drawerFoot").style.display = cart.length ? "" : "none";
    drawTotals();
  }
  function openCart() {
    showStep(false); drawer.hidden = false; scrim.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(() => { drawer.classList.add("on"); scrim.classList.add("on"); });
  }
  function closeCart() {
    drawer.classList.remove("on"); scrim.classList.remove("on"); document.body.style.overflow = "";
    setTimeout(() => { drawer.hidden = true; scrim.hidden = true; }, 420);
  }
  $("#cartBtn").onclick = openCart; scrim.onclick = closeCart; $("#drawerClose").onclick = closeCart;
  drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close-drawer]")) closeCart(); });
  $("#toCheckout").onclick = () => { if (cart.length) showStep(true); };
  $("#backToCart").onclick = () => showStep(false);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const sm = $("#sizeModal"); if (sm) sm.classList.remove("on"); if (!drawer.hidden) closeCart(); $("#mobileMenu").hidden = true; } });

  $("#cGov").addEventListener("change", () => {
    const g = GOVS.find((x) => x.name === $("#cGov").value), cs = (g && g.cities) || [];
    $("#cityField").hidden = !cs.length; $("#cCity").innerHTML = '<option value="">' + (cs.length ? "اختاري المنطقة" : "") + "</option>" + cs.map((c) => "<option>" + esc(c.name) + "</option>").join("");
    drawTotals();
  });
  $("#cCity").addEventListener("change", drawTotals);
  $("#cpApply").onclick = async () => {
    const code = $("#cpCode").value.trim(), m = $("#cpMsg");
    if (!code) { coupon = null; m.textContent = ""; return drawTotals(); }
    m.textContent = "بنتأكد…"; m.className = "small muted";
    try {
      const r = await fetch("/api/shop?a=coupon&code=" + encodeURIComponent(code) + "&sub=" + total() + "&items=" + encodeURIComponent(JSON.stringify(cart.map((l) => { const p = byId(l.id); return { id: p.id, type: p.type, price: p.price, qty: l.qty }; }))));
      const d = await r.json();
      if (d.ok) { coupon = { code: d.code, discount: d.discount, freeShipping: d.freeShipping }; m.textContent = "تم تطبيق الكوبون ✓"; m.className = "small ok"; }
      else { coupon = null; m.textContent = d.why || "الكوبون مش صالح"; m.className = "small err-t"; }
    } catch (e) { coupon = null; m.textContent = "مقدرناش نتأكد من الكوبون دلوقتي"; m.className = "small err-t"; }
    drawTotals();
  };
  $("#sendOrder").onclick = async () => {
    const v = (id) => $(id).value.trim();
    const err = (m) => { $("#cErr").textContent = m; $("#cErr").hidden = false; };
    $("#cErr").hidden = true;
    if (!v("#cName")) return err("اكتبي الاسم");
    if (!/^01[0125]\d{8}$/.test(v("#cPhone").replace(/[\s-]/g, ""))) return err("اكتبي رقم موبايل مصري صحيح (11 رقم)");
    if (!v("#cGov")) return err("اختاري المحافظة");
    if (!v("#cAddr")) return err("اكتبي العنوان");
    const lines = cart.map((l, i) => { const p = byId(l.id);
      return (i + 1) + ") " + p.name + (p.code ? " — كود " + p.code : "") + (l.color ? " — " + l.color : "") + " — " + l.size + " — عدد " + l.qty + " — " + (p.price == null ? "السعر يتأكد" : money(p.price * l.qty)); });
    const msg = ["طلب جديد من موقع شام فاشون", "", ...lines, "", "الإجمالي: " + money(total()) + (hasAsk() ? " + موديلات سعرها يتأكد" : "") + " + الشحن", "",
      "الاسم: " + v("#cName"), "الموبايل: " + v("#cPhone"), "المحافظة: " + v("#cGov") + ($("#cCity").value ? " — " + $("#cCity").value : ""), "العنوان: " + v("#cAddr"), "الدفع: " + v("#cPay"),
      v("#cNotes") ? "ملاحظات: " + v("#cNotes") : null].filter((x) => x !== null).join("\n");
    const btn = $("#sendOrder"); btn.disabled = true; btn.textContent = "بنسجل طلبك…";
    let num = "", res = null;
    // مفتاح ثابت للمحاولة دي: لو الزرار اتداس مرتين أو النت قطع وعادت، الطلب بيتسجل مرة واحدة بس
    const sig = JSON.stringify([cart, v("#cPhone")]); let idem;
    try { const k = JSON.parse(sessionStorage.getItem("sham_idem") || "{}"); idem = k.sig === sig ? k.id : (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); sessionStorage.setItem("sham_idem", JSON.stringify({ sig, id: idem })); } catch (e) { idem = Date.now().toString(36); }
    // نتيجة التسجيل: ok = اتسجل برقم، whatsapp = الموقع لسه على الطلب بالواتساب بس (قرار إداري)، fail = مشكلة اتصال/قاعدة بيانات
    let outcome = "fail";
    const payload = JSON.stringify({
      idem, utm: location.search.slice(0, 200), ref: document.referrer.slice(0, 200),
      items: cart.map((l) => ({ id: l.id, color: l.color, size: /^سن /.test(l.size) ? "" : l.size, age: /^سن /.test(l.size) ? l.size.slice(3) : "", qty: l.qty })), coupon: coupon && coupon.code, src: SRC,
      customer: { name: v("#cName"), phone: v("#cPhone").replace(/[\s-]/g, ""), gov: v("#cGov"), city: $("#cCity").value, addr: v("#cAddr"), pay: v("#cPay"), notes: v("#cNotes") } });
    for (let attempt = 0; attempt < 2 && outcome === "fail"; attempt++) { // إعادة محاولة واحدة تلقائية بنفس المفتاح = مفيش تكرار
      try {
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
        const r = await fetch("/api/shop?a=order", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload, signal: ctl.signal });
        clearTimeout(to);
        const d = await r.json().catch(() => ({}));
        if (r.ok && d.id) { res = d; num = d.id; outcome = "ok"; }
        else if (r.status === 503 && d.error === "orders_disabled") outcome = "whatsapp";
        else if ([400, 409, 429].includes(r.status)) {
          btn.disabled = false; btn.textContent = "ابعتي الطلب على الواتساب";
          return err(d.error === "out_of_stock" || d.error === "sold_out" ? "للأسف " + (d.product || "قطعة في السلة") + " خلصت. شيليها أو غيّري المقاس/اللون، والسلة محفوظة." : d.error === "coupon_exhausted" ? "الكوبون خلص. شيليه وجربي تاني." : r.status === 429 ? "محاولات كتير، استني دقايق وجربي تاني." : "راجعي البيانات وجربي تاني.");
        }
      } catch (e) {}
      if (outcome === "fail" && attempt === 0) await new Promise((ok) => setTimeout(ok, 1500));
    }
    if (outcome === "fail") { // مانقدرش نأكد إن الطلب اتسجل: السلة بتفضل، وإعادة المحاولة بنفس المفتاح آمنة
      btn.disabled = false; btn.textContent = "جربي تسجيل الطلب تاني";
      err("مقدرناش نسجل طلبك دلوقتي بسبب مشكلة في الاتصال. السلة وبياناتك محفوظة، وتقدري تجربي تاني بأمان، الطلب مش هيتكرر.");
      $("#cErr").insertAdjacentHTML("beforeend", '<br><a class="btn-link" target="_blank" rel="noopener" href="' + waUrl("(طلب ماتسجلش على الموقع بسبب مشكلة اتصال)\n" + msg) + '">أو ابعتي الطلب على الواتساب</a>');
      return;
    }
    if (num) try { sessionStorage.removeItem("sham_idem"); } catch (e) {}
    btn.disabled = false; btn.textContent = "ابعتي الطلب على الواتساب";
    let full = msg;
    if (num) {
      full = msg.replace("طلب جديد من موقع شام فاشون", "طلب جديد من موقع شام فاشون — رقم #" + num);
      if (res.discount) full = full.replace(/الإجمالي: .*/, "الإجمالي بعد الخصم (" + coupon.code + "): " + money(res.total) + (hasAsk() ? " + موديلات سعرها يتأكد" : "") + (res.shipping == null ? " + الشحن" : " شامل الشحن"));
      else if (res.shipping != null) full = full.replace(/الإجمالي: .*/, "الإجمالي: " + money(res.total) + (hasAsk() ? " + موديلات سعرها يتأكد" : "") + " شامل الشحن");
    }
    const link = waUrl(full);
    $("#doneNum").textContent = num ? "رقم طلبك #" + num : "الطلب هيتأكد معاكي على الواتساب";
    $("#doneWa").href = link;
    $("#cartView").hidden = true; $("#checkoutView").hidden = true; $("#doneView").hidden = false; $("#drawerFoot").style.display = "none";
    $("#drawerTitle").textContent = "خلاص تقريباً!";
    cart = []; coupon = null; save(); $("#cartCount").textContent = "0"; $("#cpCode").value = ""; $("#cpMsg").textContent = "";
    window.open(link, "_blank", "noopener");
    if (num) { const p4 = v("#cPhone").replace(/\D/g, "").slice(-4); const ping = () => fetch("/api/shop?a=wa", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: num, p4 }), keepalive: true }).catch(() => {}); ping(); $("#doneWa").onclick = ping; }
  };

  shell(); drawCart(); route();
}
// الكتالوج من قاعدة البيانات (متخزّن مؤقتاً على الـ CDN)، ولو فيه مشكلة بنستخدم products.js الاحتياطي
(function () {
  let done = false; const go = () => { if (!done) { done = true; shamBoot(); } };
  const t = setTimeout(go, 3500);
  fetch("/api/shop?a=catalog").then((r) => (r.ok ? r.json() : null)).then((d) => { if (d && d.products && d.products.length) window.PRODUCTS = d.products; }).catch(() => {}).finally(() => { clearTimeout(t); go(); });
})();
