/* ============================================================================
   Section 5 — العدالة / Equity: gender, wealth, location
   ========================================================================== */
sec("equity", "العدالة: الجنس والثروة والمكان", "Equity: gender, wealth and place");

ana({
 t: ["إتمام الابتدائي: أفقر خُمس مقابل أغنى خُمس", "Primary completion: poorest against richest fifth"],
 s: ["نسبة إتمام الابتدائي في أفقر 20% من الأسر مقابل أغنى 20%، في أقرب سنة مشتركة.", "Primary completion in the poorest 20% of households against the richest 20%, in the nearest common year."],
 inds: ["CR.1.Q1", "CR.1.Q5"],
 per: ["زي ما تقارن مدرستين، واحدة في حي غني وواحدة في حي فقير، في نفس المدينة ونفس المنهج.",
       "Like comparing two schools, one in a rich district and one in a poor one, in the same city and on the same curriculum."],
 run: function () {
  var q1 = latest("CR.1.Q1", "EGY"), q5 = latest("CR.1.Q5", "EGY");
  if (!q1 || !q5) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("أفقر خُمس", "Poorest fifth"), fmt(q1.v, 1), "%", t("سنة ", "year ") + q1.y],
     [t("أغنى خُمس", "Richest fifth"), fmt(q5.v, 1), "%", t("سنة ", "year ") + q5.y],
     [t("الفجوة", "Gap"), sgn(q5.v - q1.v, 1), t("نقطة مئوية", "percentage points"), t("أغنى − أفقر", "richest − poorest")]
   ]),
   f: "wealthGap = completion(richest quintile) − completion(poorest quintile)",
   as: t("التقسيم الخُمسي جاي من مسح الأسر نفسه، والمسح بيغطي سنوات محدودة فقط، فالقيم مش سنوية. الفجوة بتقيس التفاوت، ومش بتقول سببه.",
         "The quintile split comes from the household survey itself, and surveys cover only some years, so values are not annual. The gap measures inequality; it does not say what causes it."),
   cn: t("الفجوة " + pp(q5.v - q1.v) + " (" + q1.y + "/" + q5.y + "). " +
        (q5.v - q1.v < 5 ? t("الفجوة صغيرة نسبياً في الابتدائي، ومعناها إن الوصول للابتدائي بقى شبه عام.",
                             "The gap is relatively small at primary level, meaning access to primary is nearly universal.")
                          : t("الفجوة كبيرة، ومعناها إن الثروة لسه بتحدد مين يكمّل الابتدائي.",
                             "The gap is wide, meaning wealth still decides who finishes primary.")) , "The gap is " + pp(q5.v - q1.v) + " (" + q1.y + "/" + q5.y + "). " + (q5.v - q1.v < 5 ? "The gap is relatively small at primary level, meaning access to primary is nearly universal." : "The gap is wide, meaning wealth still decides who finishes primary.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["فجوة الثروة في إتمام الإعدادي", "The wealth gap in lower-secondary completion"],
 s: ["نفس المقارنة على المرحلة الإعدادية.", "The same comparison at lower secondary."],
 inds: ["CR.2.Q1", "CR.2.Q5"],
 per: ["زي ما تشوف نفس الفجوة بتكبر لما تطلع مرحلة: كل ما التعليم بيطول، الفلوس بتبقى عامل أكبر.",
       "Like watching the same gap widen as you move up a stage: the longer the schooling, the bigger the role of money."],
 run: function () {
  var q1 = latest("CR.2.Q1", "EGY"), q5 = latest("CR.2.Q5", "EGY");
  if (!q1 || !q5) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("أفقر خُمس", "Poorest fifth"), fmt(q1.v, 1), "%", t("سنة ", "year ") + q1.y],
     [t("أغنى خُمس", "Richest fifth"), fmt(q5.v, 1), "%", t("سنة ", "year ") + q5.y],
     [t("الفجوة", "Gap"), sgn(q5.v - q1.v, 1), t("نقطة مئوية", "percentage points"), t("أغنى − أفقر", "richest − poorest")]
   ]),
   f: "wealthGap = completion(richest) − completion(poorest)",
   as: t("نفس افتراض الابتدائي: مسح أسري، وليس سنوياً، والتقسيم بيقيس التفاوت في الإتمام مش في الالتحاق.",
         "Same assumption as primary: a household survey, not annual, and the split measures inequality in completion, not in enrolment."),
   cn: t("فجوة الإعدادي " + pp(q5.v - q1.v) + " (" + q1.y + "). مقارنتها بفجوة الابتدائي في التحليل اللي بعده بتقول إذا كان التفاوت بيتسع مع المرحلة.",
        "The lower-secondary gap is " + pp(q5.v - q1.v) + " (" + q1.y + "). Comparing it with the primary gap in the next analysis says whether inequality widens with the stage.")
  };
 }
});

ana({
 t: ["هل فجوة الثروة بتكبر مع المرحلة؟", "Does the wealth gap widen with the stage?"],
 s: ["فجوة الثروة في المراحل الثلاث، كل مرحلة في أقرب سنة عندها.", "The wealth gap at the three stages, each at its nearest year."],
 inds: ["CR.1.Q1", "CR.1.Q5", "CR.2.Q1", "CR.2.Q5", "CR.3.Q1", "CR.3.Q5"],
 per: ["زي سلم: كل درجة بتبقى أصعب على اللي جاي من تحت، فالفجوة بتتسع كل ما تطلع.",
       "Like a staircase: each step is harder for those coming from below, so the gap widens as you climb."],
 run: function () {
  var rows = [["CR.1", t("الابتدائي", "Primary")], ["CR.2", t("الإعدادي", "Lower secondary")], ["CR.3", t("الثانوي العليا", "Upper secondary")]].map(function (p) {
    var a = latest(p[0] + ".Q1", "EGY"), b = latest(p[0] + ".Q5", "EGY");
    if (!a || !b) return [p[1], "—", "—", "—", "—"];
    return [p[1], fmt(a.v, 1) + " (" + a.y + ")", fmt(b.v, 1) + " (" + b.y + ")", sgn(b.v - a.v, 1), fmt(b.v - a.v, 1)];
  });
  return {
   html: tbl([t("المرحلة", "Stage"), t("أفقر خُمس", "Poorest"), t("أغنى خُمس", "Richest"), t("الفجوة", "Gap"), t("الفجوة", "Gap")], rows),
   f: "gap(level) = completion(level, richest quintile) − completion(level, poorest quintile)",
   as: t("السنوات مختلفة بين المراحل داخل نفس الدولة، لأن كل مؤشر بياخد آخر سنة عنده. الاتجاه هنا إشارة، مش قياس متصل.",
         "Years differ across stages within the same country, because each indicator takes its own latest year. The direction is a signal, not a continuous measurement."),
   cn: t("لو الفجوة بتكبر من الابتدائي للثانوي، فمعناها إن التعليم الطويل بيضاعف أثر الثروة، وإن السياسة اللي بتحسن المتوسط مش بالضرورة بتقلل التفاوت.",
        "If the gap widens from primary to upper secondary, longer schooling multiplies the effect of wealth, and a policy that lifts the average does not necessarily narrow inequality.")
  };
 }
});

ana({
 t: ["الريف مقابل الحضر في إتمام الابتدائي", "Rural against urban primary completion"],
 s: ["الفرق بين إتمام الابتدائي في الريف والحضر في أقرب سنة مشتركة.", "The difference between rural and urban primary completion in the nearest common year."],
 inds: ["CR.1.RUR", "CR.1.URB"],
 per: ["زي ما تقارن مدرستين، واحدة بعيدة عن المركز وواحدة جوّاه: نفس الشهادة، ظروف مختلفة.",
       "Like comparing two schools, one far from the centre and one inside it: same certificate, different conditions."],
 run: function () {
  var r = latest("CR.1.RUR", "EGY"), u = latest("CR.1.URB", "EGY");
  if (!r || !u) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("الريف", "Rural"), fmt(r.v, 1), "%", t("سنة ", "year ") + r.y],
     [t("الحضر", "Urban"), fmt(u.v, 1), "%", t("سنة ", "year ") + u.y],
     [t("الفجوة", "Gap"), sgn(u.v - r.v, 1), t("نقطة مئوية", "percentage points"), t("حضر − ريف", "urban − rural")]
   ]),
   f: "gap = completion(urban) − completion(rural)",
   as: t("التقسيم من المسح، وتعريف الحضر/الريف بيختلف بين المسوح والبلدان.",
         "The split comes from the survey, and the urban/rural definition varies between surveys and countries."),
   cn: t("فجوة المكان " + pp(u.v - r.v) + " (" + r.y + "/" + u.y + "). " +
        (Math.abs(u.v - r.v) < 1 ? t("الفجوة صغيرة جداً في الابتدائي، يعني المكان مش بيحدد إتمام الابتدائي.",
                                     "The gap is very small at primary level, so place does not decide primary completion.")
                                  : t("فيه فجوة مكان حقيقية، وده بيوجه الاستثمار للمدارس في الريف.",
                                     "There is a real place gap, which points investment at rural schools.")) , "The place gap is " + pp(u.v - r.v) + " (" + r.y + "/" + u.y + "). " + (Math.abs(u.v - r.v) < 1 ? "The gap is very small at primary level, so place does not decide primary completion." : "There is a real place gap, which points investment at rural schools.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["فجوة الجنس في إتمام الابتدائي", "The gender gap in primary completion"],
 s: ["البنات مقابل البنين في إتمام الابتدائي، بالنقطة ومؤشر التكافؤ.", "Girls against boys in primary completion, in points and with the parity index."],
 inds: ["CR.1.F", "CR.1.M", "CR.1.GPIA"],
 per: ["زي ما تقارن نتيجتين في نفس الامتحان: الفرق بيقول مين متأخر، ومؤشر التكافؤ بيقول الفرق ده كبير ولا لأ مقارنة بالحجم.",
       "Like comparing two marks in the same exam: the difference says who is behind, and the parity index says whether that difference is large relative to the size."],
 run: function () {
  var f = latest("CR.1.F", "EGY"), m = latest("CR.1.M", "EGY"), gp = latest("CR.1.GPIA", "EGY");
  if (!f || !m) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("البنات", "Girls"), fmt(f.v, 1), "%", t("سنة ", "year ") + f.y],
     [t("البنين", "Boys"), fmt(m.v, 1), "%", t("سنة ", "year ") + m.y],
     [t("مؤشر التكافؤ", "Parity index"), gp ? fmt(gp.v, 2) : "—", t("1 = تكافؤ", "1 = parity"), gp ? t("سنة ", "year ") + gp.y : "—"]
   ]),
   f: "gap = completion(girls) − completion(boys)\nGPIA ≈ completion(girls) / completion(boys), adjusted",
   as: t("مؤشر التكافؤ المعدّل مش بالضرورة يساوي القسمة المباشرة للرقمين المعروضين، لأن المعهد بيعدّل الفرق في نسب السكان.",
         "The adjusted parity index need not equal the direct division of the two published rates, because the Institute corrects for population-share differences."),
   cn: t("الفجوة " + sgn(f.v - m.v, 1) + " نقطة (" + f.y + ")، ومؤشر التكافؤ " + (gp ? fmt(gp.v, 2) : "—") + ". " +
        (gp && Math.abs(gp.v - 1) < 0.02 ? t("تكافؤ فعلي في الابتدائي.", "Effective parity at primary level.")
                                          : (f.v > m.v ? t("البنات متقدمين في الابتدائي.", "Girls are ahead at primary.") : t("البنات متأخرين في الابتدائي.", "Girls are behind at primary."))) , "The gap is " + sgn(f.v - m.v, 1) + " points (" + f.y + "), and the parity index is " + (gp ? fmt(gp.v, 2) : "—") + ". " + (gp && Math.abs(gp.v - 1) < 0.02 ? "Effective parity at primary level." : (f.v > m.v ? "Girls are ahead at primary." : "Girls are behind at primary."))) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["تكافؤ الجنس عبر المراحل الثلاث", "Gender parity across the three stages"],
 s: ["مؤشر التكافؤ في الإتمام لكل مرحلة، وقراءته على خط واحد.", "The completion parity index at each stage, read on one line."],
 inds: ["CR.1.GPIA", "CR.2.GPIA", "CR.3.GPIA"],
 per: ["زي ما تتابع ميزان على تلات درجات: كل درجة ليها ميلها، والميل ممكن يتغير مع المرحلة.",
       "Like watching a balance at three levels: each level has its own tilt, and the tilt can change with the stage."],
 run: function () {
  var rows = [["CR.1.GPIA", t("الابتدائي", "Primary")], ["CR.2.GPIA", t("الإعدادي", "Lower secondary")], ["CR.3.GPIA", t("الثانوي العليا", "Upper secondary")]].map(function (p) {
    var L = latest(p[0], "EGY");
    return [p[1], L ? fmt(L.v, 2) : "—", L ? String(L.y) : "—", L ? (Math.abs(L.v - 1) < 0.02 ? t("تكافؤ", "parity") : (L.v < 1 ? t("البنات أقل", "girls behind") : t("البنات أعلى", "girls ahead"))) : "—"];
  });
  return {
   html: tbl([t("المرحلة", "Stage"), t("مؤشر التكافؤ", "Parity index"), t("السنة", "Year"), t("القراءة", "Reading")], rows),
   f: "GPIA(level) ≈ completion(girls, level) / completion(boys, level), adjusted",
   as: t("المؤشر المعدّل، ومش قسمة مباشرة للرقمين. القيم قريبة من 1 معناها تكافؤ، ومش معناها تساوي الفرص في كل حاجة تانية.",
         "An adjusted index, not a direct division. Values near 1 mean parity; they do not mean equal opportunity in everything else."),
   cn: t("لو المؤشر بيبعد عن 1 في الثانوي أكتر من الابتدائي، فالفجوة بين الجنسين بتكبر مع المرحلة — وده نمط شائع في المنطقة.",
        "If the index moves further from 1 at upper secondary than at primary, the gender gap widens with the stage, a common pattern in the region.")
  };
 }
});

ana({
 t: ["البنات في التعليم العالي", "Girls in tertiary education"],
 s: ["مؤشر التكافؤ في الالتحاق بالتعليم العالي، ونسبة التحاق الإناث.", "The parity index in tertiary enrolment, and the female enrolment rate."],
 inds: ["GER.5T8.GPIA", "GER.5T8.F"],
 per: ["زي ما تلاحظ إن البنات في الجامعة ممكن يكونوا أكتر من البنين رغم فجوة في المراحل الأقل: الصورة بتتقلب عند قمة السلم.",
       "Like noticing that women can outnumber men at university despite a gap lower down: the picture can invert at the top of the ladder."],
 run: function () {
  var gp = latest("GER.5T8.GPIA", "EGY"), f = latest("GER.5T8.F", "EGY"), all = latest("GER.5T8", "EGY");
  if (!gp && !f) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("مؤشر التكافؤ", "Parity index"), gp ? fmt(gp.v, 2) : "—", t("1 = تكافؤ", "1 = parity"), gp ? t("سنة ", "year ") + gp.y : "—"],
     [t("التحاق الإناث", "Female enrolment"), f ? fmt(f.v, 1) : "—", "%", f ? t("سنة ", "year ") + f.y : "—"],
     [t("التحاق الجميع", "All students"), all ? fmt(all.v, 1) : "—", "%", all ? t("سنة ", "year ") + all.y : "—"]
   ]),
   f: "GPIA ≈ tertiary enrolment(female) / tertiary enrolment(male), adjusted",
   as: t("الالتحاق بالتعليم العالي إجمالي، وممكن يعدّي 100%، فالأرقام دي مش نسبة من الفئة العمرية بالمعنى الدقيق.",
         "Tertiary enrolment is a gross ratio and can exceed 100%, so these are not shares of the age group in the strict sense."),
   cn: t("مؤشر التكافؤ " + (gp ? fmt(gp.v, 2) : "—") + ". " +
        (gp && gp.v > 1.02 ? t("البنات في التعليم العالي أكتر من البنين — وهو نمط شائع لما فرص العمل للبنين تبقى في مسارات تانية.",
                              "Women outnumber men in tertiary education, a common pattern when male employment runs through other tracks.")
                            : (gp && gp.v < 0.98 ? t("البنات لسه أقل في التعليم العالي.", "Women are still behind in tertiary education.") : t("تكافؤ تقريباً في التعليم العالي.", "Roughly parity in tertiary education."))) , "The parity index is " + (gp ? fmt(gp.v, 2) : "—") + ". " + (gp && gp.v > 1.02 ? "Women outnumber men in tertiary education, a common pattern when male employment runs through other tracks." : (gp && gp.v < 0.98 ? "Women are still behind in tertiary education." : "Roughly parity in tertiary education."))) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["مين عنده أصغر فجوة ثروة في الابتدائي", "Who has the smallest wealth gap in primary"],
 s: ["فجوة الثروة في إتمام الابتدائي لكل دولة، وموقع مصر.", "The wealth gap in primary completion for each country, and where Egypt sits."],
 inds: ["CR.1.Q1", "CR.1.Q5"],
 per: ["زي ترتيب المدارس في عدالة النتايج مش في متوسطها: مدرسة متوسطها عالي ممكن تكون أظلم من مدرسة متوسطها أقل.",
       "Like ranking schools on fairness of results rather than average: a high-average school can be less fair than a lower-average one."],
 run: function () {
  var rows = [];
  CTC.forEach(function (c) {
    var a = latest("CR.1.Q1", c), b = latest("CR.1.Q5", c);
    if (a && b) rows.push({ c: c, g: b.v - a.v, a: a, b: b });
  });
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  rows.sort(function (x, y) { return x.g - y.g; });
  var eg = null;
  rows.forEach(function (r) { if (r.c === "EGY") eg = r; });
  return {
   html: tbl([t("الدولة", "Country"), t("أفقر خُمس", "Poorest"), t("أغنى خُمس", "Richest"), t("الفجوة", "Gap"), t("السنة", "Year")],
     rows.map(function (r) { return ["<b>" + esc(cname(r.c)) + "</b>", fmt(r.a.v, 1), fmt(r.b.v, 1), fmt(r.g, 1), r.a.y + "/" + r.b.y]; })),
   f: "gap = completion(richest quintile) − completion(poorest quintile)",
   as: t("السنوات مختلفة بين الدول، والمسوح مش كل سنة. الفجوة بتتقاس على مسح واحد لكل دولة، مش على متوسط سنين.",
         "Years differ by country and surveys are not annual. Each gap comes from one survey per country, not an average over years."),
   cn: (eg ? t("مصر في المرتبة " + (rows.indexOf(eg) + 1) + " من " + rows.length + " بفجوة " + fmt(eg.g, 1) + " نقطة (" + eg.a.y + "). أصغر فجوة عند " + cname(rows[0].c) + " بـ" + fmt(rows[0].g, 1) + ".",
              "Egypt ranks " + (rows.indexOf(eg) + 1) + " of " + rows.length + " with a gap of " + fmt(eg.g, 1) + " points (" + eg.a.y + "). The smallest gap is " + cname(rows[0].c) + " at " + fmt(rows[0].g, 1) + ".")
        : t("مفيش بيانات لمصر.", "No data for Egypt.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["تطور فجوة الثروة في مصر", "How Egypt's wealth gap moved"],
 s: ["فجوة الثروة في إتمام الابتدائي في كل سنة مسح متاحة لمصر.", "The wealth gap in primary completion in every available survey year for Egypt."],
 inds: ["CR.1.Q1", "CR.1.Q5"],
 per: ["زي ما تتابع فرق النتايج بين حيّين على مدى سنين: ممكن الفجوة تقل لأن الفقراء اتحسنوا، أو لأن الأغنياء نزلوا — والاتنين مش نفس الإنجاز.",
       "Like following the results gap between two neighbourhoods over years: it can shrink because the poor improved or because the rich fell, and those are not the same achievement."],
 run: function () {
  var rows = [], prev = null, trends = [];
  years("CR.1.Q1", "EGY").forEach(function (y) {
    var a = val("CR.1.Q1", "EGY", y), b = val("CR.1.Q5", "EGY", y);
    if (a === null || b === null) return;
    rows.push([String(y), fmt(a, 1), fmt(b, 1), fmt(b - a, 1)]);
    if (prev) trends.push({ y: y, d: (b - a) - prev });
    prev = b - a;
  });
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var first = rows[0], last = rows[rows.length - 1];
  return {
   html: tbl([t("السنة", "Year"), t("أفقر خُمس", "Poorest"), t("أغنى خُمس", "Richest"), t("الفجوة", "Gap")], rows),
   f: "gap(y) = completion(richest, y) − completion(poorest, y)",
   as: t("عدد السنوات المسحية قليل (7 لمصر)، والفرق بين سنة والتانية مش بالضرورة اتجاه — ممكن يكون تغير في عينة المسح.",
         "Survey years are few (seven for Egypt), and a year-on-year difference is not necessarily a trend; it can reflect a different survey sample."),
   cn: t("الفجوة اتحركت من " + first[3] + " نقطة سنة " + first[0] + " لـ" + last[3] + " سنة " + last[0] + ". " +
        (parseFloat(last[3]) < parseFloat(first[3]) ? t("الفجوة اتقلصت، وده تحسن في العدالة.", "The gap narrowed, an improvement in equity.")
                                                    : t("الفجوة اتسعت، وده تراجع في العدالة حتى لو المتوسط اتحسن.", "The gap widened, a setback for equity even if the average improved.")) , "The gap moved from " + first[3] + " points in " + first[0] + " to " + last[3] + " in " + last[0] + ". " + (parseFloat(last[3]) < parseFloat(first[3]) ? "The gap narrowed, an improvement in equity." : "The gap widened, a setback for equity even if the average improved.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["فجوة الجنس في محو الأمية مقابل فجوة الجنس في الإتمام", "The gender gap in literacy against the gender gap in completion"],
 s: ["هل الفجوة بين الجنسين أكبر في محو الأمية ولا في إتمام الابتدائي؟", "Is the gender gap wider in literacy or in primary completion?"],
 inds: ["LR.AG15T24.F", "LR.AG15T24.M", "CR.1.F", "CR.1.M"],
 per: ["زي ما تقارن فجوة في مادة وفجوة في مادة تانية: الفرق بيقول فين التدخل بيلزمه وقت أطول.",
       "Like comparing a gap in one subject with a gap in another: the difference says where intervention needs more time."],
 run: function () {
  var lf = latest("LR.AG15T24.F", "EGY"), lm = latest("LR.AG15T24.M", "EGY");
  var cf = latest("CR.1.F", "EGY"), cm = latest("CR.1.M", "EGY");
  if (!lf || !lm || !cf || !cm) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gl = lf.v - lm.v, gc = cf.v - cm.v;
  return {
   html: figs([
     [t("فجوة محو الأمية", "Literacy gap"), sgn(gl, 1), t("نقطة مئوية", "percentage points"), lf.y + "/" + lm.y],
     [t("فجوة إتمام الابتدائي", "Completion gap"), sgn(gc, 1), t("نقطة مئوية", "percentage points"), cf.y + "/" + cm.y],
     [t("الفرق بين الفجوتين", "Difference of gaps"), sgn(gl - gc, 1), t("نقطة مئوية", "percentage points"), ""]
   ]),
   f: "literacyGap = literacy(girls) − literacy(boys)\ncompletionGap = completion(girls) − completion(boys)",
   as: t("الفئتان مختلفتان في العمر (15–24 مقابل سن إتمام الابتدائي)، فالمقارنة بين فجوتين مش بين شخصين.",
         "The two groups differ in age (15–24 against primary-completion age), so the comparison is between two gaps, not two people."),
   cn: t("فجوة محو الأمية " + sgn(gl, 1) + " وفجوة الإتمام " + sgn(gc, 1) + ". " +
        (Math.abs(gl) > Math.abs(gc) ? t("فجوة محو الأمية أوسع، وده متوقع لأنها بتحمل أثر أجيال سابقة، فبتتحرك أبطأ.",
                                        "The literacy gap is wider, as expected: it carries earlier generations and moves more slowly.")
                                     : t("فجوة الإتمام أوسع، وده بيقول إن المشكلة في المدرسة الحالية مش في الماضي.",
                                        "The completion gap is wider, which points at the current school system rather than the past.")) , "The literacy gap is " + sgn(gl, 1) + " and the completion gap is " + sgn(gc, 1) + ". " + (Math.abs(gl) > Math.abs(gc) ? "The literacy gap is wider, as expected: it carries earlier generations and moves more slowly." : "The completion gap is wider, which points at the current school system rather than the past.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["فجوة المكان في إتمام الإعدادي", "The place gap in lower-secondary completion"],
 s: ["الريف مقابل الحضر في إتمام الإعدادي.", "Rural against urban lower-secondary completion."],
 inds: ["CR.2.RUR", "CR.2.URB"],
 per: ["زي ما تقارن طريقين لمدرسة واحدة: واحد مرصوف وواحد تراب، نفس المسافة ومجهود مختلف.",
       "Like comparing two roads to the same school, one paved and one unpaved: same distance, different effort."],
 run: function () {
  var r = latest("CR.2.RUR", "EGY"), u = latest("CR.2.URB", "EGY");
  if (!r || !u) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var p1 = latest("CR.1.RUR", "EGY"), p2 = latest("CR.1.URB", "EGY");
  return {
   html: figs([
     [t("الريف", "Rural"), fmt(r.v, 1), "%", t("سنة ", "year ") + r.y],
     [t("الحضر", "Urban"), fmt(u.v, 1), "%", t("سنة ", "year ") + u.y],
     [t("الفجوة", "Gap"), sgn(u.v - r.v, 1), t("نقطة مئوية", "percentage points"), (p1 && p2) ? t("فجوة الابتدائي " + sgn(p2.v - p1.v, 1), "primary gap " + sgn(p2.v - p1.v, 1)) : ""]
   ]),
   f: "gap = completion(urban) − completion(rural)",
   as: t("السنوات مختلفة بين المرحلتين، والتقسيم جاي من المسح.", "Years differ between the two stages, and the split comes from the survey."),
   cn: t("فجوة المكان في الإعدادي " + pp(u.v - r.v) + ". " +
        (p1 && p2 ? (Math.abs(u.v - r.v) > Math.abs(p2.v - p1.v) ? t("أكبر من فجوة الابتدائي، فالمكان بيأثر أكتر مع المرحلة الأعلى.",
                                                                  "Wider than the primary gap, so place matters more at the higher stage.")
                                                            : t("أقل من فجوة الابتدائي، فالمكان مش بيكبر مع المرحلة.", "Narrower than the primary gap, so place does not widen with the stage.")) : "") , "The place gap at lower secondary is " + pp(u.v - r.v) + ". " + (p1 && p2 ? (Math.abs(u.v - r.v) > Math.abs(p2.v - p1.v) ? "Wider than the primary gap, so place matters more at the higher stage." : "Narrower than the primary gap, so place does not widen with the stage.") : "")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["إتمام الابتدائي عند أفقر خُمس: مين أحسن من مين", "Primary completion in the poorest fifth: who does better"],
 s: ["نسبة الإتمام عند أفقر 20% لكل دولة — مؤشر على وصول التعليم لأصعب فئة.", "Completion in the poorest 20% for each country: a measure of reach into the hardest group."],
 inds: ["CR.1.Q1"],
 per: ["زي ما تقيس وصول خدمة لأبعد بيت في القرية: المتوسط ممكن يبقى كويس والخدمة مش واصلة هناك.",
       "Like measuring whether a service reaches the farthest house in the village: the average can look fine while the service never arrives there."],
 run: function () {
  var rows = rankAt("CR.1.Q1", 9999);
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var eg = null;
  rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
  return {
   html: countryTable("CR.1.Q1"),
   as: t("الرقم من مسح أسري في سنة واحدة لكل دولة، ومش سنوي. الدول اللي ماعندهاش رقم مش داخلة في الترتيب.",
         "The value comes from one household survey per country, not annual. Countries without a value are not ranked."),
   cn: (eg ? t("مصر " + fmt(eg.v, 1) + "% عند أفقر خُمس سنة " + eg.y + "، المرتبة " + eg.rank + " من " + rows.length + ". أعلى دولة " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 1) + "%.",
              "Egypt reaches " + fmt(eg.v, 1) + "% of its poorest fifth in " + eg.y + ", rank " + eg.rank + " of " + rows.length + ". The highest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + "%.")
        : t("مفيش بيانات لمصر.", "No data for Egypt.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["إتمام الابتدائي: هل المتوسط بيخفي التفاوت؟", "Primary completion: does the average hide the inequality?"],
 s: ["المتوسط الوطني مقابل الخُمس الأفقر والخُمس الأغنى في نفس السنة.", "The national rate against the poorest and richest fifths in the same year."],
 inds: ["CR.1", "CR.1.Q1", "CR.1.Q5"],
 per: ["زي ما تقول «المدرسة نجحت 96%» وفيه فصل كامل في المدرسة دي نجح 80%: المتوسط بيغطي الفجوة.",
       "Like saying “the school passed 96%” while one whole classroom passed 80%: the average covers the gap."],
 run: function () {
  var y = null;
  for (var yy = 2024; yy >= 2005 && y === null; yy--) {
    if (val("CR.1", "EGY", yy) !== null && val("CR.1.Q1", "EGY", yy) !== null && val("CR.1.Q5", "EGY", yy) !== null) y = yy;
  }
  if (y === null) return { html: note(t("مفيش سنة فيها الثلاث قيم.", "No year holds all three values.")) };
  var a = val("CR.1", "EGY", y), q1 = val("CR.1.Q1", "EGY", y), q5 = val("CR.1.Q5", "EGY", y);
  return {
   html: figs([
     [t("المتوسط الوطني", "National"), fmt(a, 1), "%", t("سنة ", "year ") + y],
     [t("أفقر خُمس", "Poorest"), fmt(q1, 1), "%", t("الفرق عن المتوسط " + sgn(q1 - a, 1), "gap to average " + sgn(q1 - a, 1))],
     [t("أغنى خُمس", "Richest"), fmt(q5, 1), "%", t("الفرق عن المتوسط " + sgn(q5 - a, 1), "gap to average " + sgn(q5 - a, 1))]
   ]),
   f: "gap(group) = completion(group) − national completion",
   as: t("المتوسط الوطني نفسه محسوب من نفس المسح في الغالب، لكن ممكن يختلف قليلاً بسبب طريقة الترجيح بين الأوزان السكانية.",
         "The national rate usually comes from the same survey, but can differ slightly because of population weighting."),
   cn: t("في سنة " + y + " المتوسط " + fmt(a, 1) + "%، وأفقر خُمس " + fmt(q1, 1) + "%، وأغنى خُمس " + fmt(q5, 1) + "%. " +
        (Math.abs(q1 - a) > 2 ? t("المتوسط بيخفي فجوة حقيقية عند الفقراء.", "The average hides a real gap for the poor.")
                              : t("الخُمس الأفقر قريب من المتوسط، فالتفاوت في الابتدائي محدود.", "The poorest fifth is close to the average, so primary inequality is limited.")) , "In " + y + " the national rate was " + fmt(a, 1) + "%, the poorest fifth " + fmt(q1, 1) + "% and the richest fifth " + fmt(q5, 1) + "%. " + (Math.abs(q1 - a) > 2 ? "The average hides a real gap for the poor." : "The poorest fifth is close to the average, so primary inequality is limited.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["فجوة الجنس في إتمام الإعدادي والثانوي", "The gender gap in lower- and upper-secondary completion"],
 s: ["مؤشر التكافؤ في الإعدادي والثانوي، ومقارنته بالابتدائي.", "The parity index at lower and upper secondary, compared with primary."],
 inds: ["CR.2.GPIA", "CR.3.GPIA"],
 per: ["زي ما تتابع ميزان كل ما تحط عليه حاجة أكبر: الميل بيتغير مع الحمل.",
       "Like watching a balance as you put a bigger weight on it: the tilt changes with the load."],
 run: function () {
  var a = latest("CR.1.GPIA", "EGY"), b = latest("CR.2.GPIA", "EGY"), c = latest("CR.3.GPIA", "EGY");
  var rows = [[t("الابتدائي", "Primary"), a ? fmt(a.v, 2) : "—", a ? String(a.y) : "—"],
              [t("الإعدادي", "Lower secondary"), b ? fmt(b.v, 2) : "—", b ? String(b.y) : "—"],
              [t("الثانوي العليا", "Upper secondary"), c ? fmt(c.v, 2) : "—", c ? String(c.y) : "—"]];
  return {
   html: tbl([t("المرحلة", "Stage"), t("مؤشر التكافؤ", "Parity index"), t("السنة", "Year")], rows),
   f: "GPIA(level) ≈ completion(girls, level) / completion(boys, level), adjusted",
   as: t("مؤشر معدّل، وقيمه قريبة من 1 معناها تكافؤ في الإتمام، ومش تكافؤ في كل حاجة.",
         "An adjusted index; values near 1 mean parity in completion, not in everything."),
   cn: t("مؤشر الثانوي " + (c ? fmt(c.v, 2) : "—") + " مقابل الإعدادي " + (b ? fmt(b.v, 2) : "—") + " والابتدائي " + (a ? fmt(a.v, 2) : "—") + ". " +
        (c && a && Math.abs(c.v - 1) > Math.abs(a.v - 1) ? t("الفجوة بتكبر مع المرحلة، فدعم استمرار البنات في الثانوي هو نقطة التدخل.",
                                                            "The gap widens with the stage, so keeping girls in upper secondary is the intervention point.")
                                                         : t("الفجوة مش بتكبر مع المرحلة في الأرقام دي.", "The gap does not widen with the stage in these numbers.")) , "The upper-secondary index is " + (c ? fmt(c.v, 2) : "—") + ", against " + (b ? fmt(b.v, 2) : "—") + " at lower secondary and " + (a ? fmt(a.v, 2) : "—") + " at primary. " + (c && a && Math.abs(c.v - 1) > Math.abs(a.v - 1) ? "The gap widens with the stage, so keeping girls in upper secondary is the intervention point." : "The gap does not widen with the stage in these numbers.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

/* ---------------------------------------------------------------------------
   Added December 2026 — four analyses on the wealth gap at the top of the
   ladder and on how fast the poorest group is closing it.
   ------------------------------------------------------------------------- */
ana({
 t: ["فجوة الثروة في الثانوي العليا: 29.6 نقطة سنة 2023", "The wealth gap in upper secondary: 29.6 points in 2023"],
 s: ["أفقر خُمس مقابل أغنى خُمس في إتمام الثانوي العليا، والتغير من 2015 لـ2023 لكل مجموعة.",
     "Poorest fifth against richest fifth in upper-secondary completion, and each group's change from 2015 to 2023."],
 inds: ["CR.3.Q1", "CR.3.Q5"],
 run: function () {
  var a1 = latest("CR.3.Q1", "EGY"), a5 = latest("CR.3.Q5", "EGY");
  var b1 = earliest("CR.3.Q1", "EGY", 2015), b5 = earliest("CR.3.Q5", "EGY", 2015);
  if (!a1 || !a5 || !b1 || !b5) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gap = a5.v - a1.v, gap0 = b5.v - b1.v, closed = gap0 - gap;
  return {
   html: figs([
     [t("أفقر خُمس " + a1.y, "Poorest fifth " + a1.y), fmt(a1.v, 1), "%", sgn(a1.v - b1.v, 1) + t(" عن " + b1.y, " from " + b1.y)],
     [t("أغنى خُمس " + a5.y, "Richest fifth " + a5.y), fmt(a5.v, 1), "%", sgn(a5.v - b5.v, 1) + t(" عن " + b5.y, " from " + b5.y)],
     [t("الفجوة " + a1.y, "Gap " + a1.y), pp(gap), "", t("كانت ", "was ") + pp(gap0) + t(" سنة " + b1.y, " in " + b1.y)],
     [t("اتقفل من الفجوة", "Gap closed"), pp(closed), "", t("من " + (b5.y) + " لـ" + a5.y, b5.y + " to " + a5.y)]
   ]),
   f: "gap(" + a1.y + ") = " + fmt(a5.v, 2) + " − " + fmt(a1.v, 2) + " = " + fmt(gap, 2) + " pp\ngap(" + b1.y + ") = " + fmt(b5.v, 2) + " − " + fmt(b1.v, 2) + " = " + fmt(gap0, 2) + " pp\nclosed = " + fmt(gap0, 2) + " − " + fmt(gap, 2) + " = " + fmt(closed, 2) + " pp",
   as: t("الخُمسين من مسوح أسرية بسنوات متباعدة (2015، 2017، 2021، 2023)، ومجموعة كل خُمس مش نفس الأسر من سنة لسنة. الفجوة بتتقارن في الاتجاه، والرقم المطلق فيه هامش مسح.",
         "The two quintiles come from household surveys in widely spaced years (2015, 2017, 2021, 2023), and each quintile's membership is not the same households from year to year. The gap is read in direction, and its absolute value carries survey margin."),
   cn: t("سنة " + a1.y + " أفقر خُمس بيكمل الثانوي العليا بنسبة " + fmt(a1.v, 1) + "% مقابل " + fmt(a5.v, 1) + "% للأغنى، أي فجوة " + pp(gap) + ". الفجوة كانت " + pp(gap0) + " سنة " + b1.y + "، فاتقفل منها " + pp(closed) + " لأن الأفقر زاد " + fmt(a1.v - b1.v, 1) + " نقطة والأغنى " + fmt(a5.v - b5.v, 1) + " نقطة بس. التقدم كله جاي من تحت، والأغنى قرب من السقف فمش متوقع منه مكسب.",
        "In " + a1.y + " the poorest fifth completed upper secondary at " + fmt(a1.v, 1) + "% against " + fmt(a5.v, 1) + "% for the richest, a gap of " + pp(gap) + ". The gap was " + pp(gap0) + " in " + b1.y + ", and " + pp(closed) + " of it closed because the poorest gained " + fmt(a1.v - b1.v, 1) + " points and the richest " + fmt(a5.v - b5.v, 1) + ". All the progress came from the bottom, and the richest are near the ceiling so little gain is expected there.")
  };
 }
});

ana({
 t: ["الخسارة بين الابتدائي والثانوي بحسب الثروة: 31.2 نقطة للأفقر مقابل 7.8 للأغنى", "The loss between primary and upper secondary by wealth: 31.2 points for the poorest against 7.8 for the richest"],
 s: ["الفرق بين إتمام الابتدائي وإتمام الثانوي العليا لنفس المجموعة في نفس السنة، لكل خُمس.",
     "The difference between primary completion and upper-secondary completion for the same group in the same year, for each quintile."],
 inds: ["CR.1.Q1", "CR.3.Q1", "CR.1.Q5", "CR.3.Q5"],
 run: function () {
  var p1 = latest("CR.1.Q1", "EGY"), u1 = latest("CR.3.Q1", "EGY"), p5 = latest("CR.1.Q5", "EGY"), u5 = latest("CR.3.Q5", "EGY");
  if (!p1 || !u1 || !p5 || !u5) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var l1 = p1.v - u1.v, l5 = p5.v - u5.v, ratio = safeDiv(l1, l5);
  return {
   html: figs([
     [t("الأفقر: ابتدائي " + p1.y, "Poorest: primary " + p1.y), fmt(p1.v, 1), "%", t("ثانوي ", "upper ") + fmt(u1.v, 1) + "%"],
     [t("الأفقر: الخسارة", "Poorest: the loss"), pp(l1), "", t("من الابتدائي للثانوي", "primary to upper secondary")],
     [t("الأغنى: الخسارة", "Richest: the loss"), pp(l5), "", t("ثانوي ", "upper ") + fmt(u5.v, 1) + "%"],
     [t("النسبة بينهم", "The ratio"), "×" + fmt(ratio, 1), "", t("خسارة الأفقر أضعاف", "times the richest's loss")]
   ]),
   f: "loss(Q1) = CR.1.Q1(" + p1.y + ") − CR.3.Q1(" + u1.y + ") = " + fmt(p1.v, 2) + " − " + fmt(u1.v, 2) + " = " + fmt(l1, 2) + " pp\nloss(Q5) = CR.1.Q5(" + p5.y + ") − CR.3.Q5(" + u5.y + ") = " + fmt(p5.v, 2) + " − " + fmt(u5.v, 2) + " = " + fmt(l5, 2) + " pp\nratio = " + fmt(l1, 2) + " / " + fmt(l5, 2) + " = " + fmt(ratio, 2),
   as: t("المؤشران من سنة واحدة (" + p1.y + ") لكن لكل مرحلة فئتها العمرية، فالمقارنة بين مراحل المنظومة مش تتبع طفل واحد. الرقم بيقيس حجم الفقد بين المرحلتين لكل مجموعة، مش معدل تسرب فردي.",
         "Both indicators are for " + p1.y + ", but each stage has its own age group, so the comparison is between stages of the system rather than a single child's path. It measures the size of the loss between the two stages for each group, not an individual drop-out rate."),
   cn: t("بين إتمام الابتدائي وإتمام الثانوي العليا، أفقر خُمس بيخسر " + pp(l1) + " وأغنى خُمس بيخسر " + pp(l5) + "، أي خسارة الأفقر " + fmt(ratio, 1) + " أضعاف. نفس المنظومة بتسقّط من أفقر مجموعة " + fmt(ratio, 1) + " طفل مقابل كل طفل بتسقّطه من أغنى مجموعة في الطريق من الابتدائي للثانوي، وده الفرق اللي المتوسط العام بيخفيه.",
        "Between primary completion and upper-secondary completion the poorest fifth lose " + pp(l1) + " and the richest fifth " + pp(l5) + ", so the poorest group's loss is " + fmt(ratio, 1) + " times the richest's. For every child the system loses from the richest group on the way from primary to upper secondary, it loses " + fmt(ratio, 1) + " from the poorest, and that is the difference the overall average hides.")
  };
 }
});

ana({
 t: ["التقارب في الابتدائي: الأفقر زاد 28.2 نقطة والأغنى 0.2 في 18 سنة", "Convergence in primary: the poorest gained 28.2 points and the richest 0.2 over 18 years"],
 s: ["مكسب كل خُمس في إتمام الابتدائي من 2005 لـ2023، وتغير الفجوة بينهم، والسنين اللازمة لقفل الباقي بنفس السرعة.",
     "Each quintile's gain in primary completion from 2005 to 2023, the change in the gap between them, and the years needed to close what is left at the same speed."],
 inds: ["CR.1.Q1", "CR.1.Q5"],
 run: function () {
  var a = earliest("CR.1.Q1", "EGY", 2005), b = latest("CR.1.Q1", "EGY"), c = earliest("CR.1.Q5", "EGY", 2005), d = latest("CR.1.Q5", "EGY");
  if (!a || !b || !c || !d) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var n = b.y - a.y, g1 = (b.v - a.v) / n, gap0 = c.v - a.v, gap1 = d.v - b.v, yrs = safeDiv(gap1, g1);
  return {
   html: figs([
     [t("الأفقر " + a.y + "→" + b.y, "Poorest " + a.y + "→" + b.y), sgn(b.v - a.v, 1), t("نقطة مئوية", "percentage points"), sgn(g1, 2) + t(" نقطة/سنة", " points/yr")],
     [t("الأغنى " + c.y + "→" + d.y, "Richest " + c.y + "→" + d.y), sgn(d.v - c.v, 1), t("نقطة مئوية", "percentage points"), sgn(safeDiv(d.v - c.v, n), 2) + t(" نقطة/سنة", " points/yr")],
     [t("الفجوة " + a.y, "Gap " + a.y), pp(gap0), "", t("بقت ", "now ") + pp(gap1)],
     [t("لقفل الباقي", "To close what is left"), fmt(yrs, 1), t("سنة", "years"), t("بسرعة الأفقر", "at the poorest's speed")]
   ]),
   f: "gain(Q1) = " + fmt(b.v, 2) + " − " + fmt(a.v, 2) + " = " + fmt(b.v - a.v, 2) + " pp over " + n + " years = " + fmt(g1, 2) + " pp a year\ngain(Q5) = " + fmt(d.v, 2) + " − " + fmt(c.v, 2) + " = " + fmt(d.v - c.v, 2) + " pp\ngap = " + fmt(gap0, 2) + " → " + fmt(gap1, 2) + " pp\nyears = " + fmt(gap1, 2) + " / " + fmt(g1, 2) + " = " + fmt(yrs, 1),
   as: t("السرعة محسوبة من مسحين (2005 و2023) موزّعة على 18 سنة بالتساوي، والمسحين مش نفس الأسر. القفل الكامل مش ممكن حسابياً غير لو الأغنى ثبت عند السقف، فالتوقع هنا حد أدنى للسنين مش وعد.",
         "The speed comes from two surveys (2005 and 2023) spread evenly over 18 years, and the two surveys are not the same households. Full closure is arithmetically possible only if the richest stay at the ceiling, so the projection is a floor on the years, not a promise."),
   cn: t("من " + a.y + " لـ" + b.y + " أفقر خُمس زاد " + fmt(b.v - a.v, 1) + " نقطة في إتمام الابتدائي وأغنى خُمس زاد " + fmt(d.v - c.v, 1) + " نقطة، فالفجوة نزلت من " + pp(gap0) + " لـ" + pp(gap1) + ". بسرعة الأفقر (" + fmt(g1, 2) + " نقطة/سنة) الباقي بيتقفل في " + fmt(yrs, 1) + " سنة. ده أنجح مسار تقارب في اللقطة كلها، واللي بيقيسه هو الابتدائي — يعني قبل ما التسرب يبدأ.",
        "From " + a.y + " to " + b.y + " the poorest fifth gained " + fmt(b.v - a.v, 1) + " points in primary completion and the richest fifth " + fmt(d.v - c.v, 1) + ", so the gap fell from " + pp(gap0) + " to " + pp(gap1) + ". At the poorest's speed of " + fmt(g1, 2) + " points a year the remainder closes in " + fmt(yrs, 1) + " years. This is the strongest convergence in the snapshot, and it is measured at primary: before the drop-out starts.")
  };
 }
});

ana({
 t: ["لو أفقر خُمس كمّل بنفس معدل 2015–2023 في الثانوي", "If the poorest fifth keeps its 2015–2023 pace in upper secondary"],
 s: ["إسقاط إتمام الثانوي العليا لأفقر خُمس حتى 2035، وحساب عكسي: إيه المطلوب للوصول لمستوى أغنى خُمس سنة 2023.",
     "A projection of the poorest fifth's upper-secondary completion to 2035, and the reverse calculation: what it takes to reach the richest fifth's 2023 level."],
 inds: ["CR.3.Q1", "CR.3.Q5"],
 run: function () {
  var top = latest("CR.3.Q5", "EGY");
  if (!top) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var S = simBlock({ code: "CR.3.Q1", horizon: 2035, from: 2015, mode: "add", cap: 100, target: top.v });
  if (!S) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  return {
   html: S.html,
   as: t("المعدل هو تغير أفقر خُمس من 2015 لآخر قياس، والسقف 100%. الهدف هو مستوى أغنى خُمس سنة " + top.y + " (" + fmt(top.v, 1) + "%)، وده هدف مقارنة مش معيار سياسة: الأغنى نفسه ممكن يتحرك.",
         "The rate is the poorest fifth's change from 2015 to its latest value, with a 100% ceiling. The target is the richest fifth's " + top.y + " level (" + fmt(top.v, 1) + "%), a comparison target rather than a policy standard: the richest group can move too."),
   cn: t("بمعدل " + fmt(S.shown, 2) + " نقطة في السنة، أفقر خُمس يوصل " + fmt(S.end[1], 1) + "% سنة " + S.hz + "، أي " + sgn(S.end[1] - S.L.v, 1) + " نقطة فوق آخر رقم. عشان يوصل لمستوى أغنى خُمس سنة " + top.y + " (" + fmt(top.v, 1) + "%) سنة " + S.hz + " محتاج " + fmt(S.need, 2) + " نقطة في السنة، وده " + (S.need > S.shown ? t("أسرع", "faster") : t("أبطأ", "slower")) + " من اللي اتحقق بـ" + fmt(Math.abs(safeDiv(S.need, S.shown) - 1) * 100, 0) + "%. يعني الفجوة الحالية مش بتتقفل بسرعة المكسب الحالية، لكنها بتتقفل — عكس فجوات تانية في اللقطة واقفة.",
        "At " + fmt(S.shown, 2) + " points a year the poorest fifth reaches " + fmt(S.end[1], 1) + "% in " + S.hz + ", " + sgn(S.end[1] - S.L.v, 1) + " points above its latest value. To reach the richest fifth's " + top.y + " level (" + fmt(top.v, 1) + "%) by " + S.hz + " needs " + fmt(S.need, 2) + " points a year, " + fmt(Math.abs(safeDiv(S.need, S.shown) - 1) * 100, 0) + "% " + (S.need > S.shown ? "faster" : "slower") + " than what was achieved. The current gap does not close at the current pace, but it does close, unlike other gaps in this snapshot that are standing still.")
  };
 }
});
