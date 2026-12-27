/* ============================================================================
   تعليم مصر والعالم — Egypt and the world: education
   Single-file offline app built from a UNESCO Institute for Statistics (UIS)
   SDG 4 snapshot.
   Part 1 of 4: data, language, numbers, series access, fragments, charts.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("uis-data").textContent);
var META = D.meta, SER = D.series, FLG = D.flags || {};
var IND = {}, CODES = [], CTY = {}, CTC = [];
META.indicators.forEach(function (i) { IND[i.code] = i; CODES.push(i.code); });
META.countries.forEach(function (c) { CTY[c.code] = c; CTC.push(c.code); });

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("uis.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("uis.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function cname(c) { return LANG === "ar" ? CTY[c].ar : CTY[c].en; }
function iname(code) { var i = IND[code]; return LANG === "ar" ? i.ar : i.en; }
function iunit(code) { var i = IND[code]; return LANG === "ar" ? i.unit_ar : i.unit_en; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 2 : dec;
  var x = Number(v);
  var a = Math.abs(x);
  if (a >= 1000) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }

/* ---------- series access (missing years are simply absent) ---------- */
function obj(code, cty) { return (SER[code] && SER[code][cty]) || null; }
function years(code, cty) {
  var o = obj(code, cty); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function val(code, cty, y) {
  var o = obj(code, cty); if (!o) return null;
  var v = o[y]; return v === undefined ? null : v;
}
function flagOf(code, cty, y) {
  var f = FLG[code] && FLG[code][cty]; if (!f) return "";
  return f[y] || "";
}
function latest(code, cty, yMax) {
  var ys = years(code, cty);
  if (yMax !== undefined) ys = ys.filter(function (y) { return y <= yMax; });
  if (!ys.length) return null;
  var y = ys[ys.length - 1];
  return { y: y, v: val(code, cty, y) };
}
function earliest(code, cty, yMin) {
  var ys = years(code, cty);
  if (yMin !== undefined) ys = ys.filter(function (y) { return y >= yMin; });
  if (!ys.length) return null;
  var y = ys[0];
  return { y: y, v: val(code, cty, y) };
}
function coverage(code, cty) {
  var ys = years(code, cty);
  if (!ys.length) return { n: 0, y0: null, y1: null, missing: [], span: 0 };
  var y0 = ys[0], y1 = ys[ys.length - 1], miss = [];
  for (var y = y0; y <= y1; y++) if (val(code, cty, y) === null) miss.push(y);
  return { n: ys.length, y0: y0, y1: y1, missing: miss, span: y1 - y0 + 1 };
}
function chg(code, cty, y0, y1) {
  var a = earliest(code, cty, y0), b = latest(code, cty, y1);
  if (!a || !b || a.y === b.y) return { ok: false };
  var n = b.y - a.y;
  return {
    ok: true, a: a.v, b: b.v, y0: a.y, y1: b.y, n: n, d: b.v - a.v,
    pct: a.v !== 0 ? ((b.v - a.v) / Math.abs(a.v)) * 100 : null,
    cagr: a.v > 0 && b.v > 0 ? Math.pow(b.v / a.v, 1 / n) - 1 : null
  };
}
/* latest value per country at or before a given year, sorted */
function rankAt(code, yMax, dir) {
  var rows = [];
  CTC.forEach(function (c) {
    var L = latest(code, c, yMax);
    if (L && L.v !== null) rows.push({ cty: c, y: L.y, v: L.v });
  });
  rows.sort(function (a, b) { return dir === "asc" ? a.v - b.v : b.v - a.v; });
  rows.forEach(function (r, i) { r.rank = i + 1; });
  return rows;
}
function rankOf(code, cty, yMax, dir) {
  var rows = rankAt(code, yMax, dir);
  for (var i = 0; i < rows.length; i++) if (rows[i].cty === cty) return rows[i];
  return null;
}
/* Pearson correlation over paired country values (same latest-year rule) */
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy;
  var den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}
function median(arr) {
  var a = arr.slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function peers() { return CTC.filter(function (c) { return c !== "EGY"; }); }
/* pairs of (code, country) values at or before yMax, for a correlation */
function pairAt(codeA, codeB, yMax) {
  var out = [];
  CTC.forEach(function (c) {
    var a = latest(codeA, c, yMax), b = latest(codeB, c, yMax);
    if (a && b && a.v !== null && b.v !== null) out.push({ cty: c, a: a.v, b: b.v, ya: a.y, yb: b.y });
  });
  return out;
}

/* ---------- fragments ---------- */
function pub() { return t(META.publisher_ar, META.publisher_en); }
function prov(code, y, extra) {
  var s = nd(code) + " · " + (y ? nd(String(y)) : t("كل السنوات", "all years")) + " · " + esc(pub());
  if (extra) s += " · " + extra;
  return '<div class="prov">' + s + "</div>";
}
function flagMark(code, cty, y) {
  var f = flagOf(code, cty, y);
  if (!f) return "";
  var lbl = f === "LOWREL" ? t("قيمة منخفضة الموثوقية حسب المصدر", "value flagged low-reliability by the publisher")
    : f === "NAT_EST" ? t("تقدير وطني حسب المصدر", "national estimate per the publisher")
    : f === "UIS_EST" ? t("تقدير من المعهد حسب المصدر", "UIS estimate per the publisher") : f;
  var letter = f === "LOWREL" ? "L" : f === "NAT_EST" ? "N" : f === "UIS_EST" ? "U" : "?";
  return '<sup class="flg" title="' + esc(lbl) + '">' + letter + "</sup>";
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (cell, i) {
      if (cell && typeof cell === "object" && cell.html !== undefined) h += "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.html + "</td>";
      else h += "<td" + (i > 0 ? ' class="num"' : "") + ">" + cell + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

/* ============================================================================
   Charts (inline SVG, hand-written, no libraries)
   ========================================================================== */
function niceTicks(min, max, count) {
  var span = max - min;
  if (span <= 0) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(min / step) * step;
  for (; v <= max + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 330, ml = 54, mr = 16, mt = 14, mb = 34;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 1 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات للرسم.", "No data to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.08 || Math.abs(hi) * 0.08 || 1;
  lo = Math.max(0, lo - pad); hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, Math.abs(v) < 10 ? 1 : 0) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 8) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + yy + "</text>";
  }
  lines.forEach(function (L) {
    var d = "", open = false;
    L.pts.forEach(function (p) {
      if (p[1] === null) { open = false; return; }
      d += (open ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
      open = true;
    });
    s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="' + (L.width || 2.2) + '"' +
      (L.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    L.pts.forEach(function (p) {
      if (p[1] === null) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + (L.dot === false ? 0 : 2.4) + '" fill="' + L.color + '">' +
        "<title>" + esc(L.label + " · " + p[0] + ": " + fmt(p[1], dec)) + "</title></circle>";
    });
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(lines) {
  var h = '<div class="legend">';
  lines.forEach(function (L) {
    h += '<span><i style="background:' + L.color + (L.dash ? ";background:repeating-linear-gradient(90deg," + L.color + " 0 5px,transparent 5px 9px)" : "") + '"></i>' + esc(L.label) + "</span>";
  });
  return h + "</div>";
}
var COLORS = ["#0d6b62", "#1f4e79", "#a9551a", "#6b4c9a", "#2b7a3d", "#8c2f39", "#4a6572", "#b07d3a", "#3f6f8f", "#7a4b6b"];
function ctyColor(c) { var i = CTC.indexOf(c); return COLORS[i < 0 ? 0 : i % COLORS.length]; }
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 1 : opts.dec;
  var W = 940, rowH = 34, ml = opts.ml || 150, mr = 96, mt = 8, mb = 26;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; }));
  var lo = 0;   /* bars always start at zero: a truncated bar axis exaggerates gaps */
  var span = hi - lo || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 8, w = Math.max(1, ((it.v - lo) / span) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="3" fill="' + it.color + '"><title>' +
      esc(it.label + " · " + it.year + ": " + fmt(it.v, dec)) + "</title></rect>";
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      ' <tspan fill="#5a6a76" font-size="10.5">' + esc(String(it.year)) + "</tspan></text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }
function indEx(code) { return explainHtml(indExplain(code)); }

/* ============================================================================
   Part 2 of 4: plain explanations — screens, charts, tables, controls, method
   ========================================================================== */
var EX = {};
var THEME = {
 completion: {
  ana: ["زي عدّاد في سلم: كل درجة في السلم ليها نسبة من الناس اللي وصلوها. مؤشر الإتمام بيقول كام واحد فعلاً كمل الدرجة دي، مش كام واحد دخلها.",
        "Like a staircase counter: each step has a share of people who reached it. A completion rate says how many actually finished that step, not how many entered it."],
  why: ["لأن الإتمام هو النتيجة النهائية: طفل دخل المدرسة ومكمّلش ما أخدش الشهادة ولا المهارات. الفرق بين الالتحاق والإتمام هو مكان التسرب بالظبط.",
        "Because completion is the end result: a child who enrolled and did not finish leaves without the certificate or the skills. The gap between enrolment and completion is exactly where the drop-out sits."]
 },
 access: {
  ana: ["زي ما تعد كام كرسي فاضي في قاعة: الرقم اللي يهم هو كام واحد لسه بره، مش كام واحد جوه.",
        "Like counting empty seats in a hall: the number that matters is how many are still outside, not how many are in."],
  why: ["الالتحاق بيقول حجم الفرصة المتاحة، وخارج المدرسة بيقول كام واحد لسه محروم منها. الاتنين مع بعض بيرسموا صورة الوصول للتعليم.",
        "Enrolment says how much opportunity exists; the out-of-school rate says how many are still excluded. Together they describe access."]
 },
 learning: {
  ana: ["زي ما تفرق بين واحد دخل الجيمنازيوم وواحد بقى قادر يشيل وزن: الحضور مش نفس النتيجة، والكفاءة في القراءة والرياضيات هي النتيجة.",
        "Like the difference between joining a gym and being able to lift the weight: attendance is not the outcome, and reading and maths proficiency are."],
  why: ["سنين الدراسة مش دليل على التعلم. مؤشرات الكفاءة بتقول إذا كان الطالب خرج وهو يقدر يقرأ ويحسب، وده اللي بيفرق في الشغل والحياة.",
        "Years in school are not proof of learning. Proficiency measures say whether a student left able to read and calculate, and that is what matters for work and life."]
 },
 teachers: {
  ana: ["زي ما تحسب كام تلميذ على كل مدرّس في المدرسة: الرقم بيقول الحِمل، ومش بيقول كفاءة التدريس ولا خبرة المدرّس.",
        "Like counting how many pupils each teacher carries in a school: the number says the load, not the quality or experience of the teaching."],
  why: ["نسبة التلاميذ للمعلمين ومؤهلات المعلمين من أقرب العوامل لنتيجة الطالب اللي بتتحرك بالسياسة: تعيين، تدريب، وتوزيع.",
        "Pupil-teacher ratios and teacher qualifications are among the policy-movable factors closest to student outcomes: hiring, training and distribution."]
 },
 finance: {
  ana: ["زي ما تبص على بند في ميزانية البيت: النسبة بتقول البند واخد كام من الدخل، ومش بتقول الفلوس اتصرفت صح ولا غلط.",
        "Like looking at one line in a household budget: the share says how much of the income that line takes, not whether the money was spent well."],
  why: ["التمويل شرط لازم مش كافي: قلة الفلوس بتقفل أبواب، وكترتها مش بتضمن نتيجة. الرقم مفيد لما تقارنه بالنتائج مش لوحده.",
        "Money is necessary but not sufficient: too little closes doors, and more does not guarantee results. The figure is useful against outcomes, not alone."]
 },
 equity: {
  ana: ["زي ما تقيس نفس المسافة بمشيتين: واحد بيمشي على رصيف وواحد على رمل. نفس الهدف، مجهود مختلف.",
        "Like measuring the same distance walked by two people, one on pavement and one on sand: same destination, different effort."],
  why: ["المتوسط بيخفي الفروق. مؤشرات العدالة بتقول إذا كان التعليم بيوصل لكل الأطفال ولا بيوصل لناس معينة بس، وده أهم سؤال في سياسة التعليم.",
        "Averages hide differences. Equity measures say whether education reaches every child or only some, which is the central question in education policy."]
 },
 infra: {
  ana: ["زي ما تسأل: فيه كهربا في الفصل ولا لأ؟ من غير بنية تحتية، أي خطة تعليم رقمي بتقف عند الباب.",
        "Like asking whether the classroom has power: without infrastructure, any digital-learning plan stops at the door."],
  why: ["البنية التحتية شرط للتعليم الحديث، وغيابها بيرجع الفصول لطريقة واحدة: السبورة والكتاب.",
        "Infrastructure is a precondition for modern teaching, and its absence pushes classrooms back to one method: chalkboard and textbook."]
 }
};

/* screen-level explanations */
EX["screen:overview"] = {
 what: ["الصفحة دي بتعرض آخر رقم نشره معهد اليونسكو للإحصاء لكل مؤشر من مؤشرات التعليم الرئيسية لمصر، وتحتها جدول بيقول كل مؤشر من أي سنة لأي سنة وكام سنة ناقصة.",
        "This screen shows the latest number the UNESCO Institute for Statistics published for each headline education indicator for Egypt, followed by a table saying which years each indicator covers and how many years are missing."],
 ana: ["زي لوحة نتائج مدرسة: كل مادة ليها خانة ورقم، وتحت كل رقم مكتوب السنة ومين أصدره. مش رقم واحد مبهم.",
        "Like a school results board: every subject has its own box and number, and under each number the year and the publisher. Not one vague figure."],
 where: ["كل الأرقام من معهد اليونسكو للإحصاء، مجموعة بيانات الهدف الرابع من أهداف التنمية المستدامة، إصدار نوفمبر 2026. تحت كل رقم كود المؤشر وسنته والناشر.",
          "Every number comes from the UNESCO Institute for Statistics, SDG 4 dataset, November 2026 release. Each card names the indicator code, the year and the publisher."],
 why: ["عشان تاخد صورة سريعة عن تعليم مصر في نص دقيقة، وتقدر ترجع لأي رقم وتتأكد منه بنفسك من صفحة المصادر.",
        "So you get a quick picture of Egyptian education in half a minute, and can trace any number back and check it yourself on the sources screen."]
};
EX["screen:series"] = {
 what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة، لأي مجموعة من الدول العشر تحددها. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
        "This screen shows the indicator you pick year by year, for any set of the ten countries you choose. The chart shows the shape; the table shows every year with its number."],
 ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها، والاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date, and both come from the same data."],
 where: ["من معهد اليونسكو للإحصاء بلا أي تعديل. لو مفيش رقم منشور لسنة، الخلية «—» والخط بيقف عندها ويكمل بعدها.",
          "From the UNESCO Institute for Statistics with no adjustment. If no number was published for a year, the cell shows a dash and the line stops there and resumes after it."],
 why: ["الاتجاه أهم من رقم سنة واحدة، والفراغ بيقول حقيقة كمان: إن مفيش قياس في السنة دي.",
        "The trend matters more than a single year, and a gap is a fact too: no measurement exists for that year."]
};
EX["screen:compare"] = {
 what: ["نفس المؤشر في الدول العشر جانب بعض، بآخر سنة متاحة لكل دولة. الرسم أفقى عشان الأسماء تتقرأ، والجدول تحته فيه الرقم وسنته وعدد السنوات المتاحة.",
        "The same indicator for the ten countries side by side, each at its own latest available year. The chart is horizontal so the names are readable; the table gives the value, its year, and how many years exist."],
 ana: ["زي ما تحط عشر عربيات على ميزان واحد، كل واحدة بآخر قراءة عندها، وتكتب جنب كل قراءة تاريخ القياس.",
        "Like putting ten cars on one scale, each with its most recent reading, and writing the date of each reading next to it."],
 where: ["معهد اليونسكو للإحصاء، مؤشر واحد لكل الدول. سنة كل دولة مكتوبة جنب رقمها لأن السنوات مش واحدة دايماً.",
          "UIS, one indicator for all countries. Each country's year is written next to its value because the years are not always the same."],
 why: ["عشان تعرف موقع مصر الحقيقي بالنسبة لدول شبهها، بدل ما تشوف رقمها لوحده من غير مرجع.",
        "So you can see where Egypt really stands next to comparable countries instead of reading its number with no reference point."]
};
EX["screen:simulate"] = {
 what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت، لسنين جاية. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط» في كل مكان.",
        "This section takes the latest measured value and applies a rate of change you choose, forward in time. It is not data: it is arithmetic with the formula shown, and it is labelled a projection everywhere."],
 ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة: الرقم مفيد للتخطيط، لكنه مش وعد. لو السرعة اتغيرت، الوصول يتغير.",
        "Like working out your arrival time if you keep your current speed: useful for planning, but not a promise. If the speed changes, the arrival time changes."],
 where: ["نقطة البداية رقم حقيقي من معهد اليونسكو للإحصاء (مؤشر وسنة مكتوبين). باقي الأرقام حساب البرنامج من المعدل اللي اخترته، ومفيش رقم منها منشور من المعهد.",
          "The starting point is a real UIS number (indicator and year named). Every later number is this app's arithmetic from the rate you chose; none is published by the Institute."],
 why: ["عشان تشوف أثر معدل معين: لو التحسن استمر بنفس السرعة، فين نكون بعد عشر سنين؟ ولو أبطأ، إيه الفرق؟",
        "So you can see what a given rate does: if improvement continues at the same speed, where do we land in ten years, and what changes if it slows?"]
};
EX["screen:analyses"] = {
 what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من البيانات المخزّنة، ويكتب المعادلة والافتراض والخلاصة بالكلام العادي.",
        "This screen holds the numbered analyses: each computes its figures from the stored data and writes the formula, the assumption and a plain-language conclusion."],
 ana: ["زي تقرير مدرّس: قياس، ثم شرح إزاي اتقاس، ثم جملة واحدة معناها إيه. مش جدول أرقام من غير تفسير.",
        "Like a teacher's report: a measurement, then how it was measured, then one sentence on what it means. Not a table of numbers with no reading."],
 where: ["من نفس اللقطة المخزّنة من معهد اليونسكو للإحصاء. كل تحليل بيسمّي المؤشر والسنة جوه أرقامه.",
          "From the same stored UIS snapshot. Every analysis names the indicator and the year inside its own figures."],
 why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولهوش. التحليل بيقف عند الوصف، ومابيدّعيش سبب.",
        "So you get not just the number but what it does and does not say. The analyses stop at description and do not claim causes."]
};
EX["screen:sources"] = {
 what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها، وإيه حدودها والنقط اللي اتستبعدت.",
        "This screen states the source exactly: who published the data, under which licence, how the app downloaded it, and what its limits and excluded points are."],
 ana: ["زي الملصق على علبة دواء: المادة، الجرعة، والتحذيرات. لو مش عارف المصدر، مش تقدر تعتمد على الرقم.",
        "Like the label on a medicine box: the ingredient, the dose, and the warnings. Without the source you cannot rely on the number."],
 where: ["فيها كود كل مؤشر كما هو في المعهد، رابط ملف التنزيل الرسمي، وتاريخ سحب اللقطة.",
          "It lists each indicator's code as the Institute writes it, the official download file, and the snapshot date."],
 why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
        "So anyone can reproduce the same numbers and know what this app does not answer."]
};
EX["chart:overview-completion"] = {
 what: ["ثلاثة خطوط لمصر: نسبة إتمام الابتدائي، والإعدادي، والثانوي، كل واحد سنة بسنة.",
        "Three lines for Egypt: primary, lower secondary and upper secondary completion, each year by year."],
 ana: ["زي تلات درجات في سلم واحد: كل ما تطلع درجة، عدد الناس اللي وصلها بيقل. الفرق بين الدرجات هو التسرب.",
        "Like three steps of one staircase: the higher the step, the fewer people reach it. The difference between steps is the drop-out."],
 where: ["مؤشرات <code>CR.1</code> و<code>CR.2</code> و<code>CR.3</code> من معهد اليونسكو للإحصاء، سنة بسنة، بلا أي ملء للفراغات.",
          "Indicators <code>CR.1</code>, <code>CR.2</code> and <code>CR.3</code> from UIS, year by year, with no gap filling."],
 why: ["الفرق بين الخطوط بيقول فين أكبر تسرب: بين الابتدائي والإعدادي، ولا بين الإعدادي والثانوي؟ وده اللي بيوجه السياسة.",
        "The distance between the lines shows where the biggest drop-out is: primary to lower secondary, or lower to upper secondary. That is what policy should target."]
};
EX["chart:series"] = {
 what: ["خط لكل دولة مختارة، سنة بسنة. لو سنة ناقصة، الخط بيقف عندها ويكمل بعدها من غير ما يوصّل النقطتين.",
        "One line per selected country, year by year. If a year is missing, the line stops there and resumes after it without joining the two points."],
 ana: ["زي صورة فيها جزء مقطوع: بنشوف الجزء الموجود، وبنسيب الفراغ فاضي بدل ما نلوّن عليه.",
        "Like a photo with a torn strip: you see what exists, and you leave the gap empty instead of painting over it."],
 where: ["البيانات المخزّنة من معهد اليونسكو للإحصاء. الفراغ معناه «مفيش رقم منشور»، ومش معناه صفر.",
          "The stored UIS data. A gap means no published number, not zero."],
 why: ["عشان ماتقارنش نقطتين بينهم فراغ كبير كأنهم متصلين، وتعرف بالظبط أي سنين فيها دليل وأي سنين مافيهاش.",
        "So you do not read two points across a big gap as if they were connected, and you know which years have evidence and which do not."]
};
EX["chart:compare"] = {
 what: ["أعمدة أفقية: طول العمود هو قيمة المؤشر، وكل عمود مكتوب جنبه الرقم وسنته.",
        "Horizontal bars: the bar length is the indicator value, and each bar is labelled with its number and year."],
 ana: ["زي ما تصفّ عشر مساطر جنب بعض على حيطة واحدة، كل واحدة بعلامة عند آخر قياس ليها.",
        "Like ten rulers lined up on one wall, each with a mark at its most recent measurement."],
 where: ["معهد اليونسكو للإحصاء، آخر سنة متاحة لكل دولة على حدة.",
          "UIS, each country's own latest available year."],
 why: ["المقارنة البصرية أسرع من جدول، بشرط إنك تفضل شايف سنة كل عمود.",
        "Visual comparison is faster than a table, provided you keep seeing each bar's year."]
};
EX["chart:sim"] = {
 what: ["الجزء المتصل هو التاريخ المقاس، والجزء المتقطع هو الإسقاط المحسوب من المعدل اللي اخترته.",
        "The solid part is measured history; the dashed part is the projection computed from the rate you chose."],
 ana: ["زي خط الرسم على الأرض: الجزء اللي اتخط فعلاً بلون، والجزء اللي متوقع تكملة بخط متقطع — لو المشية اتغيرت، التكملة تتغير.",
        "Like a line drawn on the floor: the part already walked is solid, the expected continuation is dashed. If the pace changes, the continuation changes."],
 where: ["نقطة البداية رقم منشور من المعهد؛ كل ما بعدها حساب البرنامج.",
          "The starting point is a published UIS number; everything after it is this app's arithmetic."],
 why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتوقع، من غير ما تحتاج تقرا الأرقام.",
        "So your eye separates what was measured from what was projected without reading the numbers."]
};
EX["table:coverage"] = {
 what: ["جدول بيقول لكل مؤشر: أول سنة، آخر سنة، عدد السنوات اللي فيها رقم، وعدد السنوات الناقصة في النص.",
        "A table that says, for each indicator: the first year, the last year, how many years carry a number, and how many years are missing in between."],
 ana: ["زي كشف حضور: مش بس درجات، لكن كام حصة اتسجلت وكام حصة فاضية.",
        "Like an attendance sheet: not only the marks, but how many sessions were recorded and how many are blank."],
 where: ["محسوب من اللقطة المخزّنة نفسها، مؤشر بمؤشر، لمصر.",
          "Computed from the stored snapshot itself, indicator by indicator, for Egypt."],
 why: ["عشان تعرف قبل ما تبني على مؤشر: بياناته كاملة ولا فيها فراغات؟ المؤشرات اللي فيها فراغات كبيرة ماينفعش ترسم عليها خط سنة بسنة.",
        "So you know before relying on an indicator whether its data is complete or has holes. Indicators with big holes are not suitable for a year-by-year line."]
};
EX["table:series"] = {
 what: ["كل صف سنة، وكل عمود دولة، والخلية فيها الرقم أو «—» لو مفيش رقم منشور. الحرف الصغير جنب الرقم معناه إن المعهد نفسه وصف القيمة دي كتقدير أو كقيمة منخفضة الموثوقية.",
        "Each row is a year, each column a country, and each cell holds the number or a dash when none was published. A small letter next to a number means the Institute itself described that value as an estimate or low-reliability."],
 ana: ["زي جدول مباريات: التقاطع بين الفريق والسنة بيقول النتيجة، ولو الماتش ماتلعبش بتلاقي شرطة.",
        "Like a fixture table: the crossing of team and year gives the result, and a match that was not played leaves a dash."],
 where: ["اللقطة المخزّنة من المعهد بلا تعديل، مع علامات الجودة كما وصفها المصدر.",
          "The stored UIS snapshot, unmodified, with the quality flags as the publisher described them."],
 why: ["عشان تنقل رقم محدد بدقته، وتعرف إذا كانت السنة اللي بتتكلم عنها موجودة أصلاً، وإذا كان الرقم نفسه تقديري.",
        "So you can quote a specific number precisely, know whether the year exists at all, and know whether the number itself is an estimate."]
};
EX["table:compare"] = {
 what: ["لكل دولة: القيمة، السنة، عدد السنوات المتاحة، والفرق عن أعلى دولة في نفس المؤشر.",
        "For each country: the value, the year, how many years are available, and the gap to the highest country on the same indicator."],
 ana: ["زي ترتيب في مسابقة مع توضيح إن كل متسابق جرى في يوم مختلف.",
        "Like a race ranking that notes each runner ran on a different day."],
 where: ["معهد اليونسكو للإحصاء، وكل رقم بسنتنه.",
          "UIS, and every number with its year."],
 why: ["عشان المقارنة تبقى عادلة وواضحة: مين أعلى، بكم، وسنة كام.",
        "So the comparison is fair and clear: who is higher, by how much, and in which year."]
};
EX["ctl:lang"] = {
 what: ["زرار بيغيّر لغة العرض بين العربي والإنجليزي، والقائمة اللي جنبه بتحدد اللغة اللي البرنامج يفتح بيها في المرة الجاية.",
        "A button that switches the display language between Arabic and English, and the list beside it sets the language the app opens with next time."],
 ana: ["زي ما تختار لغة القائمة في التلفزيون: التغيير فوري، والاختيار بيفضل محفوظ.",
        "Like choosing the menu language on a TV: the change is instant and the choice is remembered."],
 where: ["إعداد محلي على جهازك، محفوظ في المتصفح، ومش بيتبعت لأي مكان.",
          "A local setting on your device, stored by the browser, not sent anywhere."],
 why: ["عشان تفتح البرنامج باللغة اللي تريحك، وتغيّرها في أي لحظة من غير ما تفقد مكانك.",
        "So you can open the app in the language you prefer and switch at any moment without losing your place."]
};
EX["ctl:indicator"] = {
 what: ["قائمة فيها كل المؤشرات المخزّنة، مجمّعة بالمجموعة (إتمام، التحاق، تعلم، معلمون، تمويل، عدالة، بنية تحتية) وبتسميتها ووحدتها.",
        "A list of every stored indicator, grouped by theme (completion, access, learning, teachers, finance, equity, infrastructure), with its name and unit."],
 ana: ["زي اختيار القناة: كل قناة محتوى مختلف، لكن نفس الشاشة.",
        "Like changing the channel: different content, same screen."],
 where: ["أسماء المؤشرات من المعهد، مترجمة هنا للعربي.",
          "Indicator names come from the Institute and are translated here into Arabic."],
 why: ["عشان تتنقل بين المؤشرات بسرعة وتقارن بينهم على نفس الشكل.",
        "So you can move between indicators quickly and compare them in the same layout."]
};
EX["ctl:countries"] = {
 what: ["أزرار بتضيف أو تشيل دولة من الرسم والجدول. مصر موجودة دايماً كمرجع.",
        "Buttons that add or remove a country from the chart and table. Egypt is always included as the reference."],
 ana: ["زي ما تختار مين يقف في الصورة: كل ما قللت الناس، الصورة بقت أوضح.",
        "Like choosing who stands in the photo: the fewer people, the clearer the picture."],
 where: ["قائمة الدول جزء من البرنامج؛ البيانات لكل دولة من المعهد.",
          "The country list is part of the app; each country's data comes from the Institute."],
 why: ["عشان ماتزحمش الرسم بعشر خطوط لما تكون مهتم بدولتين.",
        "So you are not crowding the chart with ten lines when you care about two."]
};
EX["ctl:export"] = {
 what: ["زرار بيحمّل البيانات اللي على الشاشة كملف CSV يفتح في Excel، بكل رقم وسنته وعلامة جودته.",
        "A button that downloads the data on screen as a CSV that opens in Excel, with every number, its year and its quality flag."],
 ana: ["زي ما تصوّر الصفحة، لكن بدل صورة بتاخد الجدول نفسه قابل للتعديل.",
        "Like taking a photo of the page, except you get the table itself, editable."],
 where: ["من نفس اللقطة المخزّنة، بدون أي تعديل. الملف بيتنزل على جهازك.",
          "From the same stored snapshot, unadjusted. The file downloads to your device."],
 why: ["عشان تكمل شغلك في Excel أو تبعت الأرقام لحد يتحقق منها.",
        "So you can continue in Excel or send the numbers to someone to check."]
};
EX["method:source"] = {
 what: ["المصدر هو معهد اليونسكو للإحصاء، الجهة الإحصائية الرسمية لليونسكو والمسؤولة عن الهدف الرابع من أهداف التنمية المستدامة، ومعه بيانات مفتوحة وواجهة برمجية عامة.",
        "The source is the UNESCO Institute for Statistics, UNESCO's official statistical agency and the custodian of SDG 4, with open data and a public API."],
 ana: ["زي ما تاخد الماء من الحنفية الرئيسية بدل ما تشتريه في زجاجات: نفس الماء، وأقرب للمصدر.",
        "Like taking water from the mains instead of buying bottles: same water, closer to the source."],
 where: ["ملف التنزيل الرسمي لمجموعة SDG 4 مكتوب بمساره الكامل في صفحة المصادر، وتاريخ سحب اللقطة محفوظ داخل الملف.",
          "The official SDG 4 bulk file is named with its full path on the sources screen, and the snapshot date is stored inside the file."],
 why: ["عشان أي حد يعيد نفس الأرقام بنفسه في أي وقت، من نفس الملف اللي المعهد بينشره.",
        "So anyone can reproduce the same numbers at any time from the same file the Institute publishes."]
};
EX["method:licence"] = {
 what: ["الترخيص بيقول إيه اللي مسموح تعمله بالبيانات: نسبة العمل للمعهد، والإشارة للترخيص، والمشاركة بالمثل في أي عمل مشتق.",
        "The licence says what you may do with the data: credit the Institute, link the licence, and share any derivative under the same terms."],
 ana: ["زي ما تستلف كتاب وتكتب اسم صاحبه على الغلاف، وترجّعه بنفس الشروط.",
        "Like borrowing a book, writing the owner's name on the cover, and returning it under the same terms."],
 where: ["نص الترخيص مكتوب في صفحة المصادر كما أعلنه المعهد، مع روابط الترخيص الرسمية.",
          "The licence text is on the sources screen as the Institute states it, with links to the official licence."],
 why: ["عشان تعرف بالظبط إذا كان استخدامك مسموح، وإيه اللي لازم تكتبه جنب أي جدول أو رسم تاخده من هنا.",
        "So you know exactly whether your use is allowed, and what you must write next to any table or chart you take from here."]
};
EX["method:limits"] = {
 what: ["حدود الاستخدام: أرقام المعهد كثير منها تقديرات أو مسوح مش عدّ سنوي كامل، وفيه دول بتفلت سنين، وفيه مؤشرات بتتغير تعريفاتها.",
        "The limits: many Institute values are estimates or survey-based rather than complete annual counts, some countries skip years, and some indicators change definition over time."],
 ana: ["زي خريطة الطريق: بتوصلك، لكنها مش صورة فضائية لكل حجر.",
        "Like a road map: it gets you there, but it is not a satellite photo of every stone."],
 where: ["كل مؤشر مكتوب جنبه اسمه الرسمي وكوده وتغطيته، وتقدر ترجع لصفحة المؤشر عند المعهد لتفاصيل طريقة التقدير.",
          "Each indicator is listed with its official name, code and coverage, and you can go to the Institute's indicator page for how the estimate is made."],
 why: ["عشان ماتبنيش قرار كبير على رقم تقديري كأنه إحصاء دقيق، وتعرف الفرق بين «اتقاس» و«اتقدّر».",
        "So you do not build a big decision on an estimate as if it were an exact count, and you know the difference between measured and estimated."]
};
EX["method:formula"] = {
 what: ["كل معادلة مستخدمة مكتوبة نصاً تحت التحليل اللي بيستخدمها، بنفس الرموز.",
        "Every formula used is written out under the analysis that uses it, with the same symbols."],
 ana: ["زي وصفة طبخ مكتوبة: تقدر تعيدها بنفسك وتشوف النتيجة.",
        "Like a written recipe: you can repeat it yourself and see the result."],
 where: ["المعادلات مكتوبة في البرنامج، وبتشتغل على الأرقام المخزّنة فقط.",
          "The formulas live in the app and operate only on the stored numbers."],
 why: ["عشان ماتكونش مضطر تثق في رقم من غير ما تعرف إزاي اتولد.",
        "So you never have to trust a number without knowing how it was produced."]
};
EX["method:excluded"] = {
 what: ["قائمة النقط اللي المعهد نشرها كصفر بينما الصفر مش ممكن يكون قياس حقيقي (زي 0% من المعلمين مؤهلين، أو 0% من الموازنة للتعليم). البرنامج بيعتبرها فراغ وبيسمّيها هنا.",
        "The list of points the Institute published as zero where a true zero cannot be a real measurement (such as 0% of teachers qualified, or 0% of the budget on education). The app treats them as missing and names them here."],
 ana: ["زي ما تلاقي في كشف حساب سطر مكتوب فيه «صفر» ومعناه «مفيش بيانات»، مش «دفعت صفر». بتسجله كفراغ وتكمّل.",
        "Like finding a zero in a bank statement that means “no data”, not “paid nothing”. You record it as a gap and move on."],
 where: ["كل نقطة مكتوب عندها المؤشر والدولة والسنة والقيمة كما نشرها المعهد، والسبب في استبعادها.",
          "Each point shows its indicator, country, year and the value as published, with the reason it was excluded."],
 why: ["عشان لو حد شاف الرسم مايتفاجئش إن فيه سنة مفقودة، ويعرف إن القرار ده مكتوب ومراجع مش مخفي.",
        "So anyone reading the chart knows why a point is absent, and that the decision is written down and reviewable rather than hidden."]
};

/* per-indicator explanation, built from the stored metadata + the theme text */
function indExplain(code) {
  var i = IND[code], th = THEME[i.theme] || THEME.access;
  var cv = coverage(code, "EGY");
  var what = (i.note_ar || i.note_en)
    ? [i.note_ar, i.note_en]
    : [i.ar + ". الوحدة: " + i.unit_ar + ".", i.en + ". Unit: " + i.unit_en + "."];
  var where = [
    "معهد اليونسكو للإحصاء، مؤشر " + nd(code) + " كما هو في أرشيف SDG 4 (إصدار نوفمبر 2026). لمصر: " + cv.n +
      " سنة فيها رقم بين " + (cv.y0 || "—") + " و" + (cv.y1 || "—") +
      (cv.missing.length ? "، و" + cv.missing.length + " سنة ناقصة مكتوبة بالاسم في جدول التغطية" : "") + ".",
    "UNESCO Institute for Statistics, indicator " + nd(code) + " as it appears in the SDG 4 archive (November 2026 release). For Egypt: " + cv.n +
      " years with a value between " + (cv.y0 || "—") + " and " + (cv.y1 || "—") +
      (cv.missing.length ? ", with " + cv.missing.length + " missing years named in the coverage table" : "") + "."
  ];
  return { what: what, ana: th.ana, where: where, why: th.why };
}
