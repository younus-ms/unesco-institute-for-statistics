/* ============================================================================
   Section 4 — التمويل والسياسة / Finance and policy
   ========================================================================== */
sec("finance", "التمويل والسياسة", "Finance and policy");

ana({
 t: ["الإنفاق الحكومي على التعليم كنسبة من الناتج — آخر رقم لمصر", "Government education spending as a share of GDP — Egypt's latest figure"],
 s: ["آخر سنة نشرها المعهد لمصر في المؤشر، وسنتها، والفرق عن نظرائها.", "The last year the Institute published for Egypt on this indicator, its year, and the gap to peers."],
 inds: ["XGDP.FSGOV"],
 per: ["زي ما تقول: من كل 100 جنيه بيدخل البلد، كام بيتصرف على التعليم؟ الرقم بيقول حجم الأولوية، ومش بيقول أوجه الصرف.",
       "Like asking: out of every 100 pounds the country earns, how much goes to education? The figure gives the size of the priority, not where it goes."],
 run: function () {
  var L = latest("XGDP.FSGOV", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var others = [];
  CTC.forEach(function (c) { if (c !== "EGY") { var x = latest("XGDP.FSGOV", c); if (x) others.push({ c: c, y: x.y, v: x.v }); } });
  others.sort(function (a, b) { return b.v - a.v; });
  return {
   html: figs([
     [t("آخر قيمة لمصر", "Egypt's latest"), fmt(L.v, 2), t("% من الناتج", "% of GDP"), t("سنة ", "year ") + L.y],
     [t("أحدث سنة عند النظراء", "Newest peer year"), String(Math.max.apply(null, others.map(function (o) { return o.y; }))), "", t("مقابل 2008 لمصر", "against 2008 for Egypt")],
     [t("عدد سنوات مصر", "Egypt's years"), String(coverage("XGDP.FSGOV", "EGY").n), t("سنة", "years"), t("آخرها " + L.y, "last " + L.y)]
   ]),
   f: "spending(t) = government expenditure on education in year t / GDP in year t × 100",
   as: t("الرقم بيقيس الإنفاق الحكومي فقط، ومش بيشمل إنفاق الأسر ولا المساعدات الخارجية. ونسبة من الناتج مش مبلغ، فمش بتقول كفاية ولا لأ.",
         "The figure covers government spending only, not households or external aid. A share of GDP is not an amount, so it does not say whether it is enough."),
   cn: t("آخر رقم منشور لمصر هو " + fmt(L.v, 2) + "% من الناتج سنة " + L.y + ". " +
        "الفرق الزمني عن النظراء كبير: أحدث سنة عندهم " + Math.max.apply(null, others.map(function (o) { return o.y; })) +
        "، فالمقارنة هنا مقارنة تواريخ مختلفة وليست صورة للحاضر. البرنامج بيعرضها بالتحذير ده مش من غير تحذير.",
        "Egypt's last published figure is " + fmt(L.v, 2) + "% of GDP in " + L.y + ". " +
        "The time gap to peers is large: their newest year is " + Math.max.apply(null, others.map(function (o) { return o.y; })) +
        ", so this comparison sets different dates side by side rather than showing the present. The app shows it with that warning, not without.")
  };
 }
});

ana({
 t: ["نصيب التعليم من إجمالي الإنفاق الحكومي", "Education's share of total government spending"],
 s: ["نسبة الإنفاق على التعليم من كل ما تصرفه الحكومة، لمصر، مع سنة آخر رقم.", "Education spending as a share of everything government spends, for Egypt, with the year of the latest figure."],
 inds: ["XGOVEXP.IMF"],
 per: ["زي ما تبص على بند في ميزانية البيت: البند واخد كام من كل المصروف؟ الرقم بيقول الأولوية داخل الموازنة.",
       "Like one line in a household budget: what share of all spending does it take? The figure gives the priority inside the budget."],
 run: function () {
  var L = latest("XGOVEXP.IMF", "EGY"), g = chg("XGOVEXP.IMF", "EGY", 1990, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var rows = [];
  years("XGOVEXP.IMF", "EGY").forEach(function (y) { rows.push([String(y), fmt(val("XGOVEXP.IMF", "EGY", y), 2)]); });
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 2), t("% من الإنفاق الحكومي", "% of government spending"), t("سنة ", "year ") + L.y],
     [t("أول قيمة بعد 1990", "First value after 1990"), g.ok ? fmt(g.a, 2) : "—", "%", g.ok ? t("سنة ", "year ") + g.y0 : "—"],
     [t("التغير", "Change"), g.ok ? sgn(g.d, 2) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.n + t(" سنة", " years") : "—"]
   ]) + tbl([t("السنة", "Year"), t("النسبة %", "Share %")], rows),
   f: "share(t) = government expenditure on education / total government expenditure × 100",
   as: t("الرقم بيقارن التعليم ببنود تانية (دفاع، صحة، فوائد دين). النسبة تنزل لو البنود التانية كبرت حتى لو ميزانية التعليم نفسها كبرت.",
         "The figure compares education with other lines (defence, health, debt service). The share falls when other lines grow even if the education budget itself grows."),
   cn: t("نصيب التعليم " + fmt(L.v, 2) + "% من الإنفاق الحكومي سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 2) + " نقطة عن " + g.y0 : "") +
        ". زي آخر رقم الإنفاق من الناتج، ده رقم قديم: مفيش قيمة حديثة لمصر في المؤشرين.",
        "Education takes " + fmt(L.v, 2) + "% of government spending in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 2) + " points from " + g.y0 : "") +
        ". Like the GDP share, this is an old figure: there is no recent value for Egypt on either measure.")
  };
 }
});

ana({
 t: ["مين عنده أحدث بيانات تمويل؟", "Who has the most recent finance data?"],
 s: ["آخر سنة فيها رقم إنفاق على التعليم لكل دولة في المجموعة — فحص لتوفر الدليل قبل أي مقارنة.", "The last year with an education-spending figure for each country: a check on the evidence before any comparison."],
 inds: ["XGDP.FSGOV", "XGOVEXP.IMF"],
 per: ["زي ما تتأكد إن كشوف الحساب بتاعة كل واحد في العيلة من نفس الشهر قبل ما تقارن: التواريخ جزء من المقارنة.",
       "Like checking that every family member's statement is from the same month before comparing: the dates are part of the comparison."],
 run: function () {
  var rows = CTC.map(function (c) {
    var a = latest("XGDP.FSGOV", c), b = latest("XGOVEXP.IMF", c);
    return [esc(cname(c)), a ? String(a.y) : "—", a ? fmt(a.v, 2) : "—", b ? String(b.y) : "—", b ? fmt(b.v, 2) : "—"];
  });
  return {
   html: tbl([t("الدولة", "Country"), t("آخر سنة % ناتج", "Latest % GDP"), t("القيمة", "Value"), t("آخر سنة % موازنة", "Latest % budget"), t("القيمة", "Value")], rows),
   as: t("الفراغ معناه إن المعهد مش ناشر رقم للدولة في المؤشر ده، ومش معناه صفر.",
         "A dash means the Institute publishes no value for that country on that indicator, not that it is zero."),
   cn: t("الجدول ده هو اللي بيحدد أي مقارنة تمويل ممكنة: الدول اللي آخر سنة عندها قديمة ماينفعش تتحط جنب الدول اللي عندها بيانات حديثة من غير ما تقول. لمصر آخر سنة 2008 في المؤشرين.",
        "This table sets what finance comparison is possible: countries whose last year is old cannot be placed next to countries with recent data without saying so. Egypt's last year is 2008 on both measures.")
  };
 }
});

ana({
 t: ["الإنفاق مقابل إتمام الثانوي", "Spending against upper-secondary completion"],
 s: ["ارتباط بين نسبة الإنفاق على التعليم من الناتج وإتمام الثانوي عبر الدول اللي عندها الرقمين.", "The correlation between education spending as a share of GDP and upper-secondary completion across countries that have both."],
 inds: ["XGDP.FSGOV", "CR.3"],
 per: ["زي ما تلاحظ إن البيوت اللي بتصرف أكتر على الدروس بتيجي نتايجها أعلى: الملاحظة مش دايمًا بتصح، والفلوس لوحدها مش بتفسر النتيجة.",
       "Like noticing that households spending more on tutoring get better results: the pattern does not always hold, and money alone does not explain the outcome."],
 run: function () {
  var pr = pairAt("XGDP.FSGOV", "CR.3");
  if (pr.length < 3) return { html: note(t("نقاط قليلة جداً.", "Too few points.")) };
  var r = pearson(pr.map(function (x) { return [x.a, x.b]; }));
  return {
   html: tbl([t("الدولة", "Country"), t("إنفاق % ناتج", "Spending % GDP"), t("إتمام الثانوي", "Upper sec. completion")],
     pr.map(function (x) { return ["<b>" + esc(cname(x.cty)) + "</b>", fmt(x.a, 2) + " (" + x.ya + ")", fmt(x.b, 1) + "% (" + x.yb + ")"]; })) +
     figs([[t("معامل ارتباط بيرسون", "Pearson correlation"), fmt(r, 2), t("من −1 إلى +1", "from −1 to +1"), pr.length + t(" دولة", " countries")]]),
   f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)",
   as: t("نقط قليلة، وسنوات مختلفة بين مؤشر التمويل ومؤشر الإتمام. الرقم ده بيقيس تزامن، ومش بيقول إن الفلوس سبب النتيجة ولا العكس.",
         "Few points, and different years between the finance and completion measures. The number measures co-movement and does not show that money caused the outcome, or the reverse."),
   cn: t("المعامل " + fmt(r, 2) + " على " + pr.length + " دولة. " +
        (Math.abs(r) < 0.3 ? t("العلاقة ضعيفة، وده متوقع: الإنفاق نسبة من الناتج مش مبلغ لكل طالب، ومش بيقول كفاءة الصرف.",
                              "The relation is weak, which is expected: a share of GDP is not an amount per pupil and says nothing about how well the money is spent.")
                          : t("فيه ارتباط، لكنه على نقط قليلة وسنوات متباعدة، ومايتقرأش كسببية.", "There is an association, but on few points at distant years, and it cannot be read as causal.")) , "The coefficient is " + fmt(r, 2) + " across " + pr.length + " countries. " + (Math.abs(r) < 0.3 ? "The relation is weak, which is expected: a share of GDP is not an amount per pupil and says nothing about how well the money is spent." : "There is an association, but on few points at distant years, and it cannot be read as causal.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["سنوات التعليم المجاني المكفولة في القانون", "Years of free education guaranteed in law"],
 s: ["عدد سنوات التعليم المجاني المكفولة قانوناً في مصر، ومقارنتها بالنظراء.", "The number of years of free education guaranteed by law in Egypt, compared with peers."],
 inds: ["YEARS.FC.FREE.1T3"],
 per: ["زي ما تقرا في عقد الإيجار: البند بيقول إيه المسموح، ومش بيقول إذا كان الجيران بيدفعوا فعلاً.",
       "Like reading a lease: the clause says what is allowed, not whether it happens in practice."],
 run: function () {
  var L = latest("YEARS.FC.FREE.1T3", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var rows = CTC.map(function (c) {
    var x = latest("YEARS.FC.FREE.1T3", c);
    return [esc(cname(c)), x ? fmt(x.v, 0) : "—", x ? String(x.y) : "—"];
  });
  return {
   html: figs([[t("مصر", "Egypt"), fmt(L.v, 0), t("سنة مكفولة", "years guaranteed"), t("سنة ", "year ") + L.y]]) +
     tbl([t("الدولة", "Country"), t("سنوات مجانية", "Free years"), t("آخر سنة", "Latest year")], rows),
   f: "value = number of years of primary and secondary education the national legal framework guarantees free of charge",
   as: t("ده نص قانوني مش قياس: المؤشر بيعد سنوات الالتزام، ومش بيقول إذا كانت الرسوم بتتحصل فعلاً ولا لأ.",
         "This is legal text, not a measurement: the indicator counts the years of commitment, not whether fees are actually charged."),
   cn: t("مصر بتكفل " + fmt(L.v, 0) + " سنة تعليم مجاني في القانون سنة " + L.y + ". المقارنة بالنظراء بتقول إن الإطار القانوني مش هو الفرق؛ الفرق في التنفيذ والنتائج.",
        "Egypt guarantees " + fmt(L.v, 0) + " years of free education in law as of " + L.y + ". The comparison shows the legal framework is not where the difference lies; delivery and outcomes are.")
  };
 }
});

ana({
 t: ["التعليم الإلزامي مقابل التعليم المجاني", "Compulsory against free education"],
 s: ["عدد سنوات التعليم الإلزامي مقابل سنوات التعليم المجاني في القانون المصري.", "The years of compulsory education against the years guaranteed free in Egyptian law."],
 inds: ["YEARS.FC.COMP.1T3", "YEARS.FC.FREE.1T3"],
 per: ["زي ما تفرق بين «لازم تروح المدرسة» و«المدرسة ببلاش»: التزام على الأسرة، والتزام على الدولة.",
       "Like separating “you must attend school” from “school is free”: one obligation on the family, the other on the state."],
 run: function () {
  var c = latest("YEARS.FC.COMP.1T3", "EGY"), f = latest("YEARS.FC.FREE.1T3", "EGY");
  if (!c || !f) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("إلزامي", "Compulsory"), fmt(c.v, 0), t("سنة", "years"), t("سنة ", "year ") + c.y],
     [t("مجاني", "Free"), fmt(f.v, 0), t("سنة", "years"), t("سنة ", "year ") + f.y],
     [t("الفرق", "Difference"), sgn(f.v - c.v, 0), t("سنة", "years"), f.v >= c.v ? t("المجاني بيغطي الإلزامي", "free covers compulsory") : t("الإلزامي أطول من المجاني", "compulsory is longer than free")]
   ]),
   f: "difference = free years − compulsory years",
   as: t("القيمتين من الإطار القانوني اللي المعهد بيراجعه سنوياً، وممكن تتغير بتعديل تشريعي واحد.",
         "Both values come from the legal framework the Institute reviews annually, and can change with a single legislative amendment."),
   cn: t("الفرق " + sgn(f.v - c.v, 0) + " سنة. " +
        (f.v >= c.v ? t("المجانية بتغطي مدة الإلزام، يعني مفيش رسوم قانونية في السنين الإلزامية — لكن ده مش بيقول إن مفيش تكاليف غير رسمية.",
                        "Free education covers the compulsory span, so no legal fees apply in compulsory years, which does not mean there are no informal costs.")
                    : t("فيه سنين إلزامية مش مكفولة مجاناً، وده بيحط عبء على الأسر في وسط التعليم الإلزامي.",
                       "Some compulsory years are not guaranteed free, which puts a cost on families in the middle of compulsory schooling.")) , "The difference is " + sgn(f.v - c.v, 0) + " years. " + (f.v >= c.v ? "Free education covers the compulsory span, so no legal fees apply in compulsory years, which does not mean there are no informal costs." : "Some compulsory years are not guaranteed free, which puts a cost on families in the middle of compulsory schooling.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["ضمان المجانية مقابل الإتمام الفعلي", "The guarantee of free schooling against actual completion"],
 s: ["سنوات المجاني في القانون مقابل إتمام الثانوي عبر الدول — هل الضمان القانوني بيفسر النتيجة؟", "Free years in law against upper-secondary completion across countries: does the legal guarantee explain the outcome?"],
 inds: ["YEARS.FC.FREE.1T3", "CR.3"],
 per: ["زي ما تلاقي عقد بيقول «مجاني» وفاتورة بتقول غير كده: النص لوحده مش دليل على النتيجة.",
       "Like finding a contract that says “free” and a bill that says otherwise: the text alone is not evidence of the outcome."],
 run: function () {
  var pr = pairAt("YEARS.FC.FREE.1T3", "CR.3");
  if (pr.length < 3) return { html: note(t("نقاط قليلة جداً.", "Too few points.")) };
  var r = pearson(pr.map(function (x) { return [x.a, x.b]; }));
  return {
   html: tbl([t("الدولة", "Country"), t("سنوات مجانية", "Free years"), t("إتمام الثانوي", "Upper sec. completion")],
     pr.map(function (x) { return ["<b>" + esc(cname(x.cty)) + "</b>", fmt(x.a, 0) + " (" + x.ya + ")", fmt(x.b, 1) + "% (" + x.yb + ")"]; })) +
     figs([[t("معامل ارتباط بيرسون", "Pearson correlation"), fmt(r, 2), t("من −1 إلى +1", "from −1 to +1"), pr.length + t(" دولة", " countries")]]),
   f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)",
   as: t("سنوات المجاني رقم قانوني شبه ثابت، والإتمام بيتغير كل سنة؛ ارتباطهم ضعيف بطبيعته لأن واحد منهم مش بيتحرك.",
         "Free years is a near-constant legal number while completion moves every year; their correlation is weak by construction because one of them barely moves."),
   cn: t("المعامل " + fmt(r, 2) + ". " +
        (Math.abs(r) < 0.3 ? t("الضمان القانوني لوحده مش بيفسر فروق الإتمام في المجموعة دي، وده متوقع لأن كل الدول تقريباً بتضمن نفس العدد.",
                              "The legal guarantee alone does not explain the completion differences in this group, as expected since almost all countries guarantee the same number of years.")
                          : t("فيه ارتباط، لكنه على نقط قليلة وسنوات مختلفة، ومايتقرأش كسببية.", "There is an association, but on few points at different years, and it cannot be read as causal.")) , "The coefficient is " + fmt(r, 2) + ". " + (Math.abs(r) < 0.3 ? "The legal guarantee alone does not explain the completion differences in this group, as expected since almost all countries guarantee the same number of years." : "There is an association, but on few points at different years, and it cannot be read as causal.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["هل مقياسي التمويل بيعطوا نفس الترتيب؟", "Do the two finance measures rank countries the same way?"],
 s: ["ترتيب الدول بنسبة الإنفاق من الناتج مقابل ترتيبها بنصيب التعليم من الموازنة.", "Ranking countries by spending as a share of GDP against ranking them by education's share of the budget."],
 inds: ["XGDP.FSGOV", "XGOVEXP.IMF"],
 per: ["زي ما ترتب البيوت مرة بحجم المصروف ومرة بنسبته من الدخل: الترتيب بيتغير لأن المقام مختلف.",
       "Like ranking households once by the size of the spend and once by its share of income: the order changes because the denominator changes."],
 run: function () {
  var a = rankAt("XGDP.FSGOV", 9999), b = rankAt("XGOVEXP.IMF", 9999);
  var map = {};
  b.forEach(function (r) { map[r.cty] = r.rank; });
  var rows = a.map(function (r) {
    return [esc(cname(r.cty)), r.rank + " / " + a.length, map[r.cty] ? map[r.cty] + " / " + b.length : "—", (map[r.cty] ? (r.rank - map[r.cty]) : null) === null ? "—" : sgn(r.rank - map[r.cty], 0)];
  });
  var pr = pairAt("XGDP.FSGOV", "XGOVEXP.IMF");
  var r2 = pr.length >= 3 ? pearson(pr.map(function (x) { return [x.a, x.b]; })) : null;
  return {
   html: tbl([t("الدولة", "Country"), t("ترتيب % الناتج", "Rank, % GDP"), t("ترتيب % الموازنة", "Rank, % budget"), t("فرق الترتيب", "Rank difference")], rows) +
     (r2 === null ? "" : figs([[t("ارتباط المقياسين", "Correlation of the two measures"), fmt(r2, 2), t("من −1 إلى +1", "from −1 to +1"), pr.length + t(" دولة", " countries")]])),
   f: "rank difference = rank(% of GDP) − rank(% of government spending)\nr = correlation of the two shares across countries",
   as: t("الترتيبين محسوبين على آخر سنة لكل دولة، وهي سنين مختلفة؛ وبعض الدول عندها رقم في مقياس ومفيش عندها في التاني.",
         "Both ranks use each country's latest year, and those years differ; some countries have a value on one measure and not the other."),
   cn: (t("الترتيبين مش متطابقين، والفرق بينهم بيوضح إن «الإنفاق على التعليم» مش رقم واحد: نسبة من الناتج بتحكم على حجم الاقتصاد، ونسبة من الموازنة بتحكم على أولويات الحكومة." +
        (r2 === null ? "" : " الارتباط بين المقياسين " + fmt(r2, 2) + "."),
        "The two rankings do not coincide, and the difference shows that “education spending” is not one number: the GDP share judges the size of the economy, the budget share judges government priorities." +
        (r2 === null ? "" : " The correlation between the two measures is " + fmt(r2, 2) + "."))) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["تطور نصيب التعليم من الموازنة في مصر عبر 25 سنة", "How education's budget share moved in Egypt over 25 years"],
 s: ["كل السنوات المنشورة لمصر في مؤشر نصيب التعليم من الإنفاق الحكومي.", "Every published year for Egypt on education's share of government spending."],
 inds: ["XGOVEXP.IMF"],
 per: ["زي رسم بياني لسعر حاجة على مدى سنين: بيبان الاتجاه، لكن السعر نفسه مش معناه الجودة.",
       "Like a price chart over years: the trend shows, but the price is not the quality."],
 run: function () {
  var ys = years("XGOVEXP.IMF", "EGY");
  if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var mx = null, mn = null;
  ys.forEach(function (y) {
    var v = val("XGOVEXP.IMF", "EGY", y);
    if (mx === null || v > mx.v) mx = { y: y, v: v };
    if (mn === null || v < mn.v) mn = { y: y, v: v };
  });
  var rows = ys.map(function (y) { return [String(y), fmt(val("XGOVEXP.IMF", "EGY", y), 2)]; });
  return {
   html: figs([
     [t("أعلى سنة", "Highest year"), fmt(mx.v, 2), "%", t("سنة ", "year ") + mx.y],
     [t("أقل سنة", "Lowest year"), fmt(mn.v, 2), "%", t("سنة ", "year ") + mn.y],
     [t("المدى", "Range"), fmt(mx.v - mn.v, 2), t("نقطة مئوية", "percentage points"), ys.length + t(" سنة", " years")]
   ]) + tbl([t("السنة", "Year"), t("نصيب التعليم %", "Education share %")], rows),
   f: "share(t) = education expenditure / total government expenditure × 100",
   as: t("السلسلة بتخلص 2008 لمصر، فأي حديث عن «السنين الأخيرة» مش ممكن من المصدر ده.",
         "The series ends in 2008 for Egypt, so any statement about “recent years” is not possible from this source."),
   cn: t("النصيب اتحرك بين " + fmt(mn.v, 2) + "% (" + mn.y + ") و" + fmt(mx.v, 2) + "% (" + mx.y + ") — مدى " + fmt(mx.v - mn.v, 2) + " نقطة. التقلب ده معناه إن الأولوية النسبية للتعليم اتغيرت داخل الموازنة، ومش ممكن نعرف من المصدر ده إيه اللي حصل بعد 2008.",
        "The share moved between " + fmt(mn.v, 2) + "% (" + mn.y + ") and " + fmt(mx.v, 2) + "% (" + mx.y + "), a range of " + fmt(mx.v - mn.v, 2) + " points. That swing means education's relative priority inside the budget changed, and this source cannot show what happened after 2008.")
  };
 }
});

ana({
 t: ["الإنفاق ومحو الأمية: مقياسين لنفس النتيجة؟", "Spending and literacy: two measures of the same outcome?"],
 s: ["ارتباط بين نسبة الإنفاق على التعليم من الناتج ومحو أمية الشباب عبر الدول اللي عندها الرقمين.", "The correlation between education spending as a share of GDP and youth literacy across countries that have both."],
 inds: ["XGDP.FSGOV", "LR.AG15T24"],
 per: ["زي ما تقارن مصروف مدرسة بنتيجة طلابها: المصروف جزء من الحكاية، ومش الحكاية كلها.",
       "Like comparing a school's spending with its pupils' results: spending is part of the story, not the whole story."],
 run: function () {
  var pr = pairAt("XGDP.FSGOV", "LR.AG15T24");
  if (pr.length < 3) return { html: note(t("نقاط قليلة جداً.", "Too few points.")) };
  var r = pearson(pr.map(function (x) { return [x.a, x.b]; }));
  return {
   html: tbl([t("الدولة", "Country"), t("إنفاق % ناتج", "Spending % GDP"), t("محو أمية الشباب", "Youth literacy")],
     pr.map(function (x) { return ["<b>" + esc(cname(x.cty)) + "</b>", fmt(x.a, 2) + " (" + x.ya + ")", fmt(x.b, 1) + "% (" + x.yb + ")"]; })) +
     figs([[t("معامل ارتباط بيرسون", "Pearson correlation"), fmt(r, 2), t("من −1 إلى +1", "from −1 to +1"), pr.length + t(" دولة", " countries")]]),
   f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)",
   as: t("محو الأمية مؤشر تراكمي بيتأثر بعقود من الإنفاق، مش بس بالسنة اللي جنبه في الجدول. السنوات مختلفة بين المؤشرين.",
         "Literacy is cumulative and reflects decades of spending, not only the year printed next to it. The two indicators are measured in different years."),
   cn: t("المعامل " + fmt(r, 2) + ". " +
        (Math.abs(r) < 0.4 ? t("العلاقة ضعيفة، ومعناها إن نسبة الإنفاق لوحدها مش بتفسر محو الأمية في المجموعة دي: كفاءة الصرف وتوزيعه هما المتغير الغايب.",
                              "The relation is weak, meaning the spending share alone does not explain literacy in this group: efficiency and distribution of spending are the missing variables.")
                          : t("فيه ارتباط، لكنه على نقط قليلة وسنوات مختلفة، ومايتقرأش كسببية.", "There is an association, but on few points at different years, and it cannot be read as causal.")) , "The coefficient is " + fmt(r, 2) + ". " + (Math.abs(r) < 0.4 ? "The relation is weak, meaning the spending share alone does not explain literacy in this group: efficiency and distribution of spending are the missing variables." : "There is an association, but on few points at different years, and it cannot be read as causal.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

/* ---------------------------------------------------------------------------
   Added December 2026 — three analyses: the level and age of Egypt's finance
   number, its place in the group, and what followed the 2015 extension of
   compulsory schooling.
   ------------------------------------------------------------------------- */
ana({
 t: ["نصيب التعليم من الناتج: من 5.6% سنة 1982 لـ3.8% سنة 2008، وآخر رقم عمره 18 سنة", "Education's share of GDP: from 5.6% in 1982 to 3.8% in 2008, and the last number is 18 years old"],
 s: ["مسار المؤشر من أول رقم لأعلى رقم ولآخر رقم، وعدد السنين اللي فاتت من غير رقم منشور لمصر.",
     "The path of the indicator from its first value to its peak and to its last value, and the years since the last published number for Egypt."],
 inds: ["XGDP.FSGOV"],
 run: function () {
  var L = latest("XGDP.FSGOV", "EGY"), e = earliest("XGDP.FSGOV", "EGY", 1971);
  if (!L || !e) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var pk = null;
  years("XGDP.FSGOV", "EGY").forEach(function (y) { var v = val("XGDP.FSGOV", "EGY", y); if (pk === null || v > pk.v) pk = { y: y, v: v }; });
  var age = 2026 - L.y, drop = L.v - pk.v, rel = safeDiv(drop, pk.v) * 100;
  return {
   html: figs([
     [t("أعلى رقم", "Peak"), fmt(pk.v, 2), "%", t("سنة ", "year ") + pk.y],
     [t("آخر رقم", "Latest"), fmt(L.v, 2), "%", t("سنة ", "year ") + L.y],
     [t("من القمة لآخر رقم", "Peak to latest"), sgn(drop, 2), t("نقطة مئوية", "percentage points"), sgn(rel, 1) + "%"],
     [t("عمر آخر رقم", "Age of the last number"), String(age), t("سنة", "years"), t("مفيش رقم بعد ", "nothing after ") + L.y]
   ]),
   f: "change = " + fmt(L.v, 2) + " − " + fmt(pk.v, 2) + " = " + sgn(drop, 2) + " pp\nrelative = " + sgn(drop, 2) + " / " + fmt(pk.v, 2) + " × 100 = " + sgn(rel, 1) + "%\nage = 2026 − " + L.y + " = " + age + " years",
   as: t("المؤشر بيقيس الإنفاق الحكومي على التعليم كنسبة من الناتج المحلي، ومش بيقيس كفاءة الإنفاق ولا توزيعه. الغياب بعد 2008 معناه إن المعهد مش ناشر رقم لمصر، ومش معناه إن الإنفاق وقف.",
         "The indicator measures government education spending as a share of GDP; it says nothing about how well or where the money was spent. Absence after 2008 means the Institute published no number for Egypt, not that spending stopped."),
   cn: t("نصيب التعليم من الناتج في مصر نزل من " + fmt(pk.v, 2) + "% سنة " + pk.y + " لـ" + fmt(L.v, 2) + "% سنة " + L.y + "، أي " + sgn(drop, 2) + " نقطة (" + sgn(rel, 1) + "%). آخر رقم منشور عمره " + age + " سنة، فأي جملة عن تمويل التعليم المصري النهارده مالهاش سند في اللقطة دي، والصح إننا نقول آخر رقم إمتى بدل ما نفترض إنه مستمر.",
        "Egypt's education share of GDP fell from " + fmt(pk.v, 2) + "% in " + pk.y + " to " + fmt(L.v, 2) + "% in " + L.y + ", " + sgn(drop, 2) + " points (" + sgn(rel, 1) + "%). The last published number is " + age + " years old, so any statement about Egypt's education financing today has no support in this snapshot; the honest version names the year of the last number instead of assuming it still holds.")
  };
 }
});

ana({
 t: ["الإنفاق على التعليم مقابل المجموعة: 1.7 نقطة تحت الوسيط وبرقم أقدم 16 سنة", "Education spending against the group: 1.7 points below the median, on a number 16 years older"],
 s: ["آخر رقم لمصر جانب آخر رقم لكل دولة، والفرق عن الوسيط، والفرق في سنة كل رقم.",
     "Egypt's last value beside every country's last value, the gap to the median, and the difference in the years behind the numbers."],
 inds: ["XGDP.FSGOV"],
 run: function () {
  var L = latest("XGDP.FSGOV", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var med = peerMedian("XGDP.FSGOV"), r = rankOf("XGDP.FSGOV", "EGY"), n = rankAt("XGDP.FSGOV").length;
  var py = [];
  peers().forEach(function (c) { var x = latest("XGDP.FSGOV", c); if (x) py.push(x.y); });
  var medYear = median(py);
  return {
   html: figs([
     [t("مصر " + L.y, "Egypt " + L.y), fmt(L.v, 2), "%", t("المرتبة ", "rank ") + (r ? r.rank + " / " + n : "—")],
     [t("وسيط النظراء", "Peer median"), fmt(med, 2), "%", t("سنة الوسيط ", "median year ") + String(Math.round(medYear))],
     [t("الفرق عن الوسيط", "Gap to the median"), sgn(med - L.v, 2), t("نقطة مئوية", "percentage points"), t("مصر أقل", "Egypt lower")],
     [t("فرق عمر البيانات", "Age difference"), String(Math.round(medYear - L.y)), t("سنة", "years"), L.y + " vs " + String(Math.round(medYear))]
   ]) + countryTable("XGDP.FSGOV"),
   f: "gap = median(peers) − Egypt = " + fmt(med, 2) + " − " + fmt(L.v, 2) + " = " + fmt(med - L.v, 2) + " pp\nyear difference = " + String(Math.round(medYear)) + " − " + L.y + " = " + Math.round(medYear - L.y) + " years",
   as: t("المقارنة بين أرقام من سنوات مختلفة (مصر 2008، والوسيط من سنة أحدث)، والفرق في السنة جزء من المقارنة نفسها. مفيش هنا أي تعديل للتضخم ولا للناتج، لأن المؤشر نفسه نسبة من الناتج.",
         "The comparison is between numbers from different years (Egypt 2008, the median from a later year), and that difference is part of the comparison. No inflation or GDP adjustment is applied, because the indicator is already a share of GDP."),
   cn: t("آخر رقم لمصر " + fmt(L.v, 2) + "% سنة " + L.y + "، ووسيط النظراء " + fmt(med, 2) + "% سنة " + String(Math.round(medYear)) + "، أي مصر " + fmt(med - L.v, 2) + " نقطة تحت الوسيط وبياناتها أقدم " + Math.round(medYear - L.y) + " سنة. الفجوة الحقيقية النهارده ممكن تكون أكبر أو أصغر؛ اللي البيانات بتقوله إن الاتجاه كان نازل، ومفيش رقم بيقوله وقف.",
        "Egypt's last value is " + fmt(L.v, 2) + "% in " + L.y + " and the peer median is " + fmt(med, 2) + "% in " + String(Math.round(medYear)) + ": " + fmt(med - L.v, 2) + " points below the median, on data " + Math.round(medYear - L.y) + " years older. The real gap today could be larger or smaller; what the data says is that the path was falling, and no number says it stopped.")
  };
 }
});

ana({
 t: ["12 سنة إلزامية من 2015: الإتمام زاد أبطأ بعدها", "Twelve compulsory years from 2015: completion then rose more slowly"],
 s: ["سرعة تحسّن إتمام الثانوي العليا قبل تغيير القانون سنة 2015 وبعده، مع نص القانون في نفس التحليل.",
     "The speed of improvement in upper-secondary completion before and after the 2015 change in the law, with the law's own figure in the same analysis."],
 inds: ["CR.3", "YEARS.FC.COMP.1T3"],
 run: function () {
  var pre = chg("CR.3", "EGY", 2000, 2014), post = chg("CR.3", "EGY", 2015, 9999);
  var y0 = earliest("YEARS.FC.COMP.1T3", "EGY", 1998), yL = latest("YEARS.FC.COMP.1T3", "EGY");
  if (!pre.ok || !post.ok || !yL) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var a = pre.d / pre.n, b = post.d / post.n;
  return {
   html: figs([
     [t("إتمام الثانوي " + pre.y0 + "→" + pre.y1, "Upper-secondary " + pre.y0 + "→" + pre.y1), sgn(a, 2), t("نقطة/سنة", "points/yr"), sgn(pre.d, 1) + t(" نقطة في " + pre.n + " سنة", " points in " + pre.n + " yrs")],
     [t("إتمام الثانوي " + post.y0 + "→" + post.y1, "Upper-secondary " + post.y0 + "→" + post.y1), sgn(b, 2), t("نقطة/سنة", "points/yr"), sgn(post.d, 1) + t(" نقطة في " + post.n + " سنة", " points in " + post.n + " yrs")],
     [t("السنين الإلزامية " + y0.y + "→" + yL.y, "Compulsory years " + y0.y + "→" + yL.y), fmt(y0.v, 0) + " → " + fmt(yL.v, 0), t("سنة", "years"), t("تغيير 2015", "the 2015 change")],
     [t("نسبة السرعتين", "Ratio of the speeds"), "×" + fmt(safeDiv(b, a), 2), "", t("بعد 2015 أبطأ", "slower after 2015")]
   ]),
   f: "pace before = (" + fmt(pre.b, 2) + " − " + fmt(pre.a, 2) + ") / " + pre.n + " = " + fmt(a, 3) + " pp a year\npace after = (" + fmt(post.b, 2) + " − " + fmt(post.a, 2) + ") / " + post.n + " = " + fmt(b, 3) + " pp a year\nratio = " + fmt(b, 3) + " / " + fmt(a, 3) + " = " + fmt(safeDiv(b, a), 2),
   as: t("سنة القانون مأخوذة من مؤشر «سنوات التعليم الإلزامي المكفولة في القانون» اللي بيقفز من 9 لـ12 سنة 2015. التحليل بيقارن سرعتين قبل وبعد السنة دي، ومش بيثبت إن القانون سبب التباطؤ: السنوات نفسها فيها أزمات وأرقام تقديرية، والبرنامج بيفصل بين الوصف والسبب.",
         "The year of the change comes from the indicator on years of compulsory schooling guaranteed in law, which jumps from 9 to 12 in 2015. The analysis compares the speed before and after that year and does not establish that the law caused the slowdown: the same years contain shocks and estimated values, and the app keeps description apart from cause."),
   cn: t("قبل 2015 إتمام الثانوي العليا زاد " + fmt(a, 2) + " نقطة في السنة، وبعد 2015 " + fmt(b, 2) + " نقطة في السنة، أي " + fmt(safeDiv(a, b), 1) + " أضعاف السرعة الأولى. القانون زوّد السنين الإلزامية من " + fmt(y0.v, 0) + " لـ" + fmt(yL.v, 0) + "، لكن النسبة اللي بتقيس النتيجة اتحركت أبطأ بعدها مش أسرع. الضمان القانوني لوحده مش كفاية، والرقم ده هو اللي المفروض يفتح سؤال التمويل والحِمل.",
        "Before 2015 upper-secondary completion rose " + fmt(a, 2) + " points a year, after 2015 " + fmt(b, 2) + " points a year, " + fmt(safeDiv(a, b), 1) + " times the earlier speed. The law raised compulsory schooling from " + fmt(y0.v, 0) + " to " + fmt(yL.v, 0) + " years, but the measure of the outcome moved more slowly afterwards, not faster. A legal guarantee on its own is not enough, and this number is what should open the question of financing and teacher load.")
  };
 }
});
