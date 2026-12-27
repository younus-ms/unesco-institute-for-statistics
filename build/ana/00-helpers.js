/* ============================================================================
   Shared helpers for the analyses. Nothing here invents a value: every helper
   either returns a computed number from the stored series or null.
   ========================================================================== */
function safeDiv(a, b) { return (a === null || b === null || b === 0) ? null : a / b; }
function pp(v, dec) { return fmt(v, dec === undefined ? 1 : dec) + " " + t("نقطة مئوية", "percentage points"); }
function word(d, up, down, same) { return d > 0 ? up : d < 0 ? down : same; }
function dirWord(d) { return word(d, t("زاد", "rose"), t("انخفض", "fell"), t("ما اتغيرش", "did not change")); }
function bestOf(code, yMax) { var r = rankAt(code, yMax); return r.length ? r[0] : null; }
function worstOf(code, yMax) { var r = rankAt(code, yMax); return r.length ? r[r.length - 1] : null; }
function valOr(code, cty, y) { var v = val(code, cty, y); return v === null ? "—" : fmt(v, IND[code].dec); }
function rowFor(code, cty, yMax) {
  var L = latest(code, cty, yMax);
  if (!L || L.v === null) return null;
  return { cty: cty, y: L.y, v: L.v, name: cname(cty) };
}
function peerMedian(code, yMax) {
  var xs = [];
  peers().forEach(function (c) { var L = latest(code, c, yMax); if (L && L.v !== null) xs.push(L.v); });
  return median(xs);
}
function yearsTo(target, from, rate) {
  if (from === null || target === null || rate === null || rate <= 0 || from >= target) return null;
  return Math.log(target / from) / Math.log(1 + rate);
}
function firstYearFrom(code, cty, yMin) { var e = earliest(code, cty, yMin); return e ? e : null; }
/* a compact table of every country's latest value for one indicator */
function countryTable(code, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? IND[code].dec : opts.dec;
  var rows = rankAt(code, opts.yMax || 9999);
  return tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات متاحة", "Years available")],
    rows.map(function (r) {
      return ["<b>" + esc(cname(r.cty)) + "</b>", fmt(r.v, dec) + flagMark(code, r.cty, r.y) + ' <span class="prov">' + esc(iunit(code)) + "</span>",
        String(r.y), String(coverage(code, r.cty).n)];
    }));
}
/* change table for one indicator across all countries */
function changeTable(code, y0, dec) {
  var rows = [];
  CTC.forEach(function (c) {
    var g = chg(code, c, y0, 9999);
    if (!g.ok) return;
    rows.push([esc(cname(c)), fmt(g.a, dec) + " (" + g.y0 + ")", fmt(g.b, dec) + " (" + g.y1 + ")", sgn(g.d, dec), g.n + " " + t("سنة", "yrs")]);
  });
  rows.sort(function (a, b) { return parseFloat(String(b[3]).replace("−", "-")) - parseFloat(String(a[3]).replace("−", "-")); });
  return tbl([t("الدولة", "Country"), t("أول قيمة", "First value"), t("آخر قيمة", "Last value"), t("التغير", "Change"), t("المدة", "Span")], rows);
}

/* ---------------------------------------------------------------------------
   A simulation block for the analyses. It prints the measured base, the
   projection from the latest measured value, the formula with the numbers
   substituted, and the reverse calculation when a target is given.
   mode: "add" = the rate is percentage points per year (right for a rate that
   has a ceiling), "mul" = the rate is a percentage per year.
   Everything after the base year is this app's arithmetic, never a published
   number, and every block says so.
   ------------------------------------------------------------------------- */
function simBlock(o) {
  var code = o.code, cty = o.cty || "EGY", hz = o.horizon || 2035;
  var dec = o.dec === undefined ? IND[code].dec : o.dec;
  var L = latest(code, cty);
  if (!L) return null;
  var g = chg(code, cty, o.from || 2000, 9999);
  var mode = o.mode || (isAdditive(code) ? "add" : "mul");
  var rate = (o.rate === undefined || o.rate === null) ? (g && g.ok ? (mode === "add" ? g.d / g.n : g.cagr) : null) : o.rate;
  if (rate === null || rate === undefined || !isFinite(rate)) return null;
  var span = hz - L.y;
  var capAt = (o.cap === undefined) ? null : o.cap;
  var pts = [];
  for (var y = L.y; y <= hz; y++) {
    var v = mode === "add" ? L.v + rate * (y - L.y) : L.v * Math.pow(1 + rate, y - L.y);
    if (v < 0) v = 0;
    if (capAt !== null && v > capAt) v = capAt;
    pts.push([y, v]);
  }
  var end = pts[pts.length - 1];
  var need = null;
  if (o.target !== undefined && o.target !== null && span > 0) {
    need = mode === "add" ? (o.target - L.v) / span
      : (L.v > 0 && o.target > 0 ? Math.pow(o.target / L.v, 1 / span) - 1 : null);
  }
  var shown = mode === "add" ? rate : rate * 100;
var unit = o.unit ? t(o.unit[0], o.unit[1]) : (mode === "add" ? t("نقطة مئوية في السنة", "percentage points a year") : t("% في السنة", "% a year"));
  var fTxt = mode === "add"
    ? "value(t) = " + fmt(L.v, 2) + " + (" + sgn(rate, 3) + ") × (t − " + L.y + ")\nvalue(" + hz + ") = " + fmt(end[1], 2) + (capAt !== null && end[1] >= capAt ? "  (" + t("سقف ", "capped at ") + capAt + ")" : "")
    : "value(t) = " + fmt(L.v, 2) + " × (1 " + (rate >= 0 ? "+ " : "− ") + fmt(Math.abs(rate * 100), 2) + "%)^(t − " + L.y + ")\nvalue(" + hz + ") = " + fmt(end[1], 2);
  if (need !== null) {
    fTxt += "\n" + (mode === "add"
      ? "r needed = (" + fmt(o.target, 2) + " − " + fmt(L.v, 2) + ") / " + span + " = " + sgn(need, 3)
      : "r needed = (" + fmt(o.target, 2) + " / " + fmt(L.v, 2) + ")^(1/" + span + ") − 1 = " + fmt(need * 100, 2) + "%");
  }
  var rows = [];
  pts.forEach(function (p) {
    if (p[0] !== L.y && p[0] !== hz && (p[0] - L.y) % 5 !== 0) return;
    var m = val(code, cty, p[0]);
    rows.push([String(p[0]),
      m === null ? { html: "—", cls: "miss" } : { html: fmt(m, dec), cls: "num" },
      p[0] <= L.y ? { html: "—", cls: "miss" } : { html: fmt(p[1], dec), cls: "num" },
      p[0] <= L.y ? "—" : sgn(p[1] - L.v, dec)]);
  });
  var html = figs([
    [t("أساس الإسقاط", "Projection base"), fmt(L.v, dec), iunit(code), t("سنة ", "year ") + L.y + flagMark(code, cty, L.y)],
    [t("المعدل المستخدم", "Rate used"), sgn(shown, 2), unit, g && g.ok ? nd(g.y0) + "→" + nd(g.y1) : ""],
    [t("القيمة سنة " + hz, "Value in " + hz), fmt(end[1], dec), iunit(code), t("محسوبة", "computed")]
  ]) + tbl([t("السنة", "Year"), t("مقاس", "Measured"), t("إسقاط", "Projection"), t("الفرق عن الأساس", "Change from base")], rows) +
    cap(t("عمود «مقاس» فيه رقم منشور فقط؛ عمود «إسقاط» حساب البرنامج من المعدل المكتوب، ومكتوب «—» عند سنة الأساس لأنها مش إسقاط.",
          "The measured column holds published numbers only; the projection column is the app's arithmetic from the stated rate, and shows a dash at the base year because that year is not a projection.")) +
    formula(fTxt);
  if (need !== null) {
    html += figs([
      [t("الهدف سنة " + hz, "Target in " + hz), fmt(o.target, dec), iunit(code), ""],
      [t("المعدل المطلوب", "Rate required"), sgn(mode === "add" ? need : need * 100, 2), unit, ""],
      [t("المعدل المرصود", "Observed rate"), sgn(shown, 2), unit, o.target ? t("فرق ", "difference ") + fmt(Math.abs((mode === "add" ? need : need * 100) - shown), 2) : ""]
    ]);
  }
  return { html: html, f: fTxt, rate: rate, shown: shown, need: need, mode: mode, L: L, end: end, hz: hz, span: span, g: g, unit: unit };
}
