/* ============================================================================
   The numbered analyses (engine), CSV builders, wiring and self-test.
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) {
  /* an analysis belongs to the section declared just above it */
  if (!o.sec && SECS.length) o.sec = SECS[SECS.length - 1].id;
  o.n = ANA.length + 1;
  ANA.push(o);
  return o;
}
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }

/*__ANALYSES__*/

function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  /* every analysis carries a plain explanation: its own when written, otherwise
     built from the analysis subtitle and the explanation of its first indicator */
  var base = (a.inds && a.inds.length && IND[a.inds[0]]) ? indExplain(a.inds[0]) : null;
  var e = a.ex;
  if (!e) {
    if (!base) return "";
    e = {
      what: [a.s[0] + " — " + base.what[0], a.s[1] + " — " + base.what[1]],
      ana: a.per || base.ana,
      where: base.where,
      why: a.why2 || base.why
    };
  }
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1]) : provInline(a.inds)) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function provInline(inds) {
  if (!inds || !inds.length) return "";
  return inds.map(function (c) {
    var L = latest(c, "EGY");
    return nd(c) + " (" + esc(iname(c)) + (L ? ", " + t("آخر سنة ", "latest ") + L.y : "") + ")";
  }).join(" · ") + " · " + esc(pub());
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: إتمام، ثانوي، معلمين، 12", "e.g. completion, secondary, teachers, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:export") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1], (a.inds || []).join(" ")].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    var show = !q || (a._q && a._q.indexOf(q) >= 0);
    card.style.display = show ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- CSV builders ---------------- */
function csvRows(which) {
  var rows = [];
  if (which === "sources") {
    rows.push(["indicator_code", "indicator_ar", "indicator_en", "unit_ar", "unit_en", "theme", "country", "year", "value", "quality_flag"]);
    CODES.forEach(function (c) {
      CTC.forEach(function (k) {
        years(c, k).forEach(function (y) {
          rows.push([c, IND[c].ar, IND[c].en, IND[c].unit_ar, IND[c].unit_en, IND[c].theme, k, y, val(c, k, y), flagOf(c, k, y)]);
        });
      });
    });
    return rows;
  }
  if (which === "overview") {
    rows.push(["indicator_code", "indicator_ar", "indicator_en", "unit", "latest_year", "latest_value", "quality_flag", "first_year", "years_with_value", "missing_years"]);
    CODES.forEach(function (c) {
      var L = latest(c, "EGY"), cv = coverage(c, "EGY");
      rows.push([c, IND[c].ar, IND[c].en, IND[c].unit_en, L ? L.y : "", L ? L.v : "", L ? flagOf(c, "EGY", L.y) : "",
        cv.y0 === null ? "" : cv.y0, cv.n, cv.missing.length]);
    });
    return rows;
  }
  if (which === "series") {
    var from = state.from || IND[state.ind].y0;
    rows.push(["indicator_code", "indicator_en", "country", "year", "value", "quality_flag"]);
    CTC.filter(function (c) { return state.sel[c]; }).forEach(function (k) {
      years(state.ind, k).forEach(function (y) { if (y >= from) rows.push([state.ind, IND[state.ind].en, k, y, val(state.ind, k, y), flagOf(state.ind, k, y)]); });
    });
    return rows;
  }
  if (which === "compare") {
    rows.push(["indicator_code", "indicator_en", "country", "latest_year", "latest_value", "quality_flag", "years_available"]);
    rankAt(state.ind, 9999).forEach(function (r) { rows.push([state.ind, IND[state.ind].en, r.cty, r.y, r.v, flagOf(state.ind, r.cty, r.y), coverage(state.ind, r.cty).n]); });
    return rows;
  }
  if (which === "sim") {
    var code = state.sim.ind, cty = state.sim.cty, L = latest(code, cty);
    var hr2 = histRate(code, cty);
    var rate = state.sim.rate === null || state.sim.rate === undefined ? (hr2 ? hr2.r : 0) : state.sim.rate;
    var pr = project(code, cty, state.sim.horizon, rate);
    rows.push(["indicator_code", "indicator_en", "country", "year", "measured", "projection", "rate_per_year"]);
    pr.pts.forEach(function (p) {
      rows.push([code, IND[code].en, cty, p[0], val(code, cty, p[0]) === null ? "" : val(code, cty, p[0]), p[0] === L.y ? "" : p[1], isAdditive(code) ? rate : rate * 100]);
    });
    return rows;
  }
  return rows;
}
function view() {
  switch (state.screen) {
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) {
      q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    }
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
  }
  setHash();
}

/* ---------------- events ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-cty],[data-csv],[data-goto],[data-copy]") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-cty")) {
    var c = b.getAttribute("data-cty");
    if (c === "EGY") { state.sel.EGY = true; }
    else state.sel[c] = !state.sel[c];
    var any = CTC.some(function (k) { return k !== "EGY" && state.sel[k]; });
    if (!any) state.sel.EGY = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    var nm = "uis-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    csvDownload(nm, csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto");
    var card2 = el("a" + n);
    if (card2) { card2.scrollIntoView({ block: "start" }); }
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
});
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simInd") { state.sim.ind = x.value; state.sim.rate = null; state.sim.target = null; render(); return; }
  if (x.id === "simCty") { state.sim.cty = x.value; state.sim.rate = null; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); state.sim.target = null; render(); return; }
  if (x.id === "simRate") { state.sim.rate = isAdditive(state.sim.ind) ? Number(x.value) : Number(x.value) / 100; render(); return; }
  if (x.id === "simTarget") { state.sim.target = Number(x.value); render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});

/* ---------------- boot ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("uis.lang", LANG); }
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {} };
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0, empty: [] };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length, tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      if (txt.length < 400) r.empty.push(id);
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      var d = card ? card.querySelectorAll("details.explain").length : 0;
      r.details += d;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ"); if (q) { q.value = "ثانوي"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    state.screen = "series"; state.ind = "CR.3"; render();
    var s = el("indSel"); if (s) { s.value = "CR.3"; s.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var fs = el("fromSel"); if (fs) { fs.value = fs.options[Math.min(1, fs.options.length - 1)].value; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var chip = document.querySelector('[data-cty="TUR"]'); if (chip) { chip.click(); rep.steps++; }
    var chip2 = document.querySelector('[data-cty="SAU"]'); if (chip2) { chip2.click(); rep.steps++; }
    state.screen = "simulate"; render();
    ["simCty", "simHz", "simInd"].forEach(function (id) {
      var x = el(id);
      if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    });
    var rr = el("simRate");
    if (rr) { rr.value = "0.5"; rr.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var hb = el("simHist"); if (hb) { hb.click(); rep.steps++; }
    state.screen = "compare"; state.ind = "CR.1"; render();
    var cc = el("indSelC"); if (cc) { cc.value = "LR.AG15T24"; cc.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    rep.langs[lg] = r;
  });
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, indicators: CODES.length, countries: CTC.length };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
boot();
})();
