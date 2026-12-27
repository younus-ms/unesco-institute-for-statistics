/* ============================================================================
   Section 2 — التعلم والقراءة والكتابة / Learning and literacy
   ========================================================================== */
sec("learning", "التعلم والقراءة والكتابة", "Learning and literacy");

ana({
 t: ["محو الأمية بين الشباب: آخر رقم والاتجاه", "Youth literacy: latest value and direction"],
 s: ["نسبة من يقدر يقرأ ويكتب جملة قصيرة بسيطة بين 15 و24 سنة، والفرق عن أول سنة متاحة بعد 2000.", "The share able to read and write a simple short sentence among people aged 15–24, and the change since the first available year after 2000."],
 inds: ["LR.AG15T24"],
 per: ["زي ما تسأل شاب في الشارع يقرأ ورقة: النسبة بتقول كام واحد من الجيل ده يقدر، مش كام واحد دخل مدرسة.",
       "Like asking a young person in the street to read a page: the rate says how many of this generation can, not how many attended school."],
 run: function () {
  var L = latest("LR.AG15T24", "EGY"), g = chg("LR.AG15T24", "EGY", 2000, 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("غير القادرين على القراءة", "Unable to read"), fmt(100 - L.v, 1), "%", t("من نفس الفئة", "of the same group")],
     [t("التغير بعد 2000", "Change after 2000"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"]
   ]),
   f: "literacy(t) = people aged 15–24 able to read and write a short simple sentence / that population × 100",
   as: t("المؤشر مبني على مسوح منزلية وتقديرات سكانية، ومش اختبار قراءة. «يقدر يقرأ ويكتب جملة بسيطة» هو التعريف المستخدم، مش مستوى فهم نص.",
         "The indicator rests on household surveys and population estimates, not a reading test. “Can read and write a simple sentence” is the definition used, not comprehension of a text."),
   cn: t("محو الأمية بين الشباب " + fmt(L.v, 1) + "% سنة " + L.y + (g.ok ? "، " + dirWord(g.d) + " " + fmt(Math.abs(g.d), 1) + " نقطة عن " + g.y0 : "") +
        ". الفئة دي هي نتاج المدرسة في آخر 10–15 سنة، فتحركها البطيء معناه إن جودة التعليم الأساسي مش بتترجم لمحو أمية كامل.",
        "Youth literacy is " + fmt(L.v, 1) + "% in " + L.y + (g.ok ? ", " + (g.d >= 0 ? "up " : "down ") + fmt(Math.abs(g.d), 1) + " points from " + g.y0 : "") +
        ". This group is the output of the last 10–15 years of schooling, so its slow movement means basic-education quality is not translating into full literacy.")
  };
 }
});

ana({
 t: ["محو الأمية بين الكبار: آخر رقم والاتجاه", "Adult literacy: latest value and direction"],
 s: ["نفس التعريف لكن لكل من عمره 15 سنة وأكثر — يعني كل أجيال المدرسة السابقة.", "The same definition for everyone aged 15+, so it carries every earlier school generation."],
 inds: ["LR.AG15T99"],
 per: ["زي ما تحسب نسبة القراءة في الحي كله: الكبار بيمثلوا تاريخ المدرسة كله، مش سنة واحدة.",
       "Like measuring literacy for a whole neighbourhood: adults carry the entire history of schooling, not one year of it."],
 run: function () {
  var L = latest("LR.AG15T99", "EGY"), g = chg("LR.AG15T99", "EGY", 2000, 9999), y24 = latest("LR.AG15T24", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("آخر قيمة", "Latest value"), fmt(L.v, 1), "%", t("سنة ", "year ") + L.y],
     [t("التغير بعد 2000", "Change after 2000"), g.ok ? sgn(g.d, 1) : "—", t("نقطة مئوية", "percentage points"), g.ok ? g.y0 + "→" + g.y1 : "—"],
     [t("الفرق عن الشباب", "Gap to youth"), y24 ? sgn(L.v - y24.v, 1) : "—", t("نقطة مئوية", "percentage points"), t("أقرب سنة", "nearest year")]
   ]),
   f: "adultLiteracy(t) = people aged 15+ able to read and write / that population × 100",
   as: t("محو الأمية بين الكبار بيتحرك ببطء لأن اللي خارج المدرسة من زمان ما بيتعلمش القراءة بعد كده في الغالب؛ المؤشر تراكمي بطبيعته.",
         "Adult literacy moves slowly because those who left school long ago rarely learn to read later; the indicator is cumulative by nature."),
   cn: t("محو الأمية بين الكبار " + fmt(L.v, 1) + "% سنة " + L.y + (y24 ? "، أقل من الشباب بـ" + fmt(y24.v - L.v, 1) + " نقطة" : "") +
        ". الفجوة بين الجيلين هي أسرع دليل على إن المدرسة بقت بتعلم أكتر من زمان.",
        "Adult literacy is " + fmt(L.v, 1) + "% in " + L.y + (y24 ? ", " + fmt(y24.v - L.v, 1) + " points below the youth rate" : "") +
        ". The gap between generations is the fastest evidence that schooling now teaches more than it used to.")
  };
 }
});

ana({
 t: ["الفجوة بين جيل الشباب وجيل الكبار", "The gap between the youth generation and adults"],
 s: ["الفرق بين محو الأمية في 15–24 سنة و15+ سنة، محسوباً في أقرب سنة مشتركة.", "The difference between literacy at 15–24 and at 15+, computed in the nearest common year."],
 inds: ["LR.AG15T24", "LR.AG15T99"],
 per: ["زي الفرق بين درجات ابن ودرجات أبوه في نفس المادة: الفرق بيقول إذا كانت المدرسة اتحسنت ولا لأ.",
       "Like the difference between a child's marks and their parent's in the same subject: the gap says whether schooling improved."],
 run: function () {
  var y = null;
  for (var yy = 2024; yy >= 2000 && y === null; yy--) {
    if (val("LR.AG15T24", "EGY", yy) !== null && val("LR.AG15T99", "EGY", yy) !== null) y = yy;
  }
  if (y === null) return { html: note(t("مفيش سنة فيها القيمتين.", "No year holds both values.")) };
  var a = val("LR.AG15T24", "EGY", y), b = val("LR.AG15T99", "EGY", y);
  var rows = [];
  years("LR.AG15T24", "EGY").forEach(function (yy2) {
    var x = val("LR.AG15T24", "EGY", yy2), z = val("LR.AG15T99", "EGY", yy2);
    if (x !== null && z !== null) rows.push([String(yy2), fmt(x, 1), fmt(z, 1), sgn(x - z, 1)]);
  });
  return {
   html: figs([[t("الفجوة سنة " + y, "Gap in " + y), pp(a - b), "", t("شباب − كبار", "youth − adults")]]) +
     tbl([t("السنة", "Year"), t("شباب 15–24", "Youth 15–24"), t("كبار 15+", "Adults 15+"), t("الفجوة", "Gap")], rows),
   f: "gap(y) = literacy(15–24, y) − literacy(15+, y)",
   as: t("الفجوة مش قياس مباشر لجودة المدرسة: الكبار اللي اتعلموا قراءة بعدين أو هاجروا بيدخلوا في الرقم. لكنها أقرب مؤشر متاح للفرق بين جيلين.",
         "The gap is not a direct measure of school quality: adults who learned to read later or migrated are inside the figure. It is still the closest available signal of a generational difference."),
   cn: t("الفجوة " + pp(a - b) + " سنة " + y + ". كل ما الفجوة كبرت، معناها إن المدرسة الحديثة بتوصل لمحو أمية أعلى من المدرسة القديمة، وإن الأجيال القديمة فضلت ورا.",
        "The gap is " + pp(a - b) + " in " + y + ". The wider it is, the more the modern school delivered higher literacy than the older one, and the more the older generations were left behind.")
  };
 }
});

ana({
 t: ["الفجوة بين البنات والبنين في محو الأمية", "The gap between girls and boys in literacy"],
 s: ["نسبة الإناث مقابل الذكور في الفئة 15–24، بالنقطة المئوية.", "Female against male literacy in the 15–24 band, in percentage points."],
 inds: ["LR.AG15T24.F", "LR.AG15T24.M"],
 per: ["زي ما تقارن نتيجتين في نفس الامتحان: الفرق بالنقطة بيقول مين متأخر وبكام، والاتجاه بيقول هل الفرق بيقفل.",
       "Like comparing two marks in the same exam: the point gap says who is behind and by how much, and the direction says whether the gap is closing."],
 run: function () {
  var f = latest("LR.AG15T24.F", "EGY"), m = latest("LR.AG15T24.M", "EGY");
  if (!f || !m) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var gf = chg("LR.AG15T24.F", "EGY", 2000, 9999), gm = chg("LR.AG15T24.M", "EGY", 2000, 9999);
  return {
   html: figs([
     [t("الإناث", "Female"), fmt(f.v, 1), "%", t("سنة ", "year ") + f.y],
     [t("الذكور", "Male"), fmt(m.v, 1), "%", t("سنة ", "year ") + m.y],
     [t("الفجوة", "Gap"), sgn(f.v - m.v, 1), t("نقطة مئوية", "percentage points"), f.v < m.v ? t("البنات أقل", "girls behind") : t("البنات أعلى", "girls ahead")]
   ]),
   f: "gap = literacy(female, 15–24) − literacy(male, 15–24)\npositive gap = girls ahead, negative = girls behind",
   as: t("الاتنين من نفس المسح عادةً، لكن ممكن يكونوا من سنوات مختلفة لو السلسلة ناقصة في إحداهما؛ البرنامج بيعرض سنة كل رقم.",
         "Both usually come from the same survey, but may come from different years when one series has a gap; the app shows each number's year."),
   cn: t("الفجوة " + sgn(f.v - m.v, 1) + " نقطة (" + f.y + "). " +
        (Math.abs(f.v - m.v) < 1 ? t("الفجوة أقل من نقطة واحدة، يعني تكافؤ شبه تام في محو الأمية بين الجنسين.",
                                    "The gap is under one point, which means near parity in literacy between the sexes.")
                                 : t("فيه فرق واضح، واتجاهه عبر السنين هو اللي يقول هل بيقفل ولا ثابت.",
                                    "There is a clear difference, and its direction over the years says whether it is closing or stuck.")) +
        (gf.ok && gm.ok ? t(" من " + gf.y0 + ": البنات " + dirWord(gf.d) + " " + fmt(Math.abs(gf.d), 1) + " نقطة، والبنين " + dirWord(gm.d) + " " + fmt(Math.abs(gm.d), 1) + ".",
                              " Since " + gf.y0 + ": girls " + (gf.d >= 0 ? "rose " : "fell ") + fmt(Math.abs(gf.d), 1) + " points, boys " + (gm.d >= 0 ? "rose " : "fell ") + fmt(Math.abs(gm.d), 1) + ".") : "") , " The gap is " + sgn(f.v - m.v, 1) + " points (" + f.y + "). " + (Math.abs(f.v - m.v) < 1 ? "Under one point, which means near parity in literacy between the sexes." : "There is a clear difference, and its direction over the years says whether it is closing or stuck.") + (gf.ok && gm.ok ? " Since " + gf.y0 + ": girls " + (gf.d >= 0 ? "rose " : "fell ") + fmt(Math.abs(gf.d), 1) + " points, boys " + (gm.d >= 0 ? "rose " : "fell ") + fmt(Math.abs(gm.d), 1) + "." : "")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["مؤشر التكافؤ بين الجنسين في محو الأمية: إزاي يتقرأ", "The gender parity index in literacy: how to read it"],
 s: ["المؤشر = نسبة الإناث مقسومة على نسبة الذكور. 1 = تكافؤ، أقل من 1 = البنات أقل.", "The index is female literacy divided by male literacy. 1 = parity, below 1 = girls behind."],
 inds: ["LR.AG15T24.GPIA"],
 per: ["زي ميزان بكفتين: 1 معناه الكفتين متساويتين، و0.9 معناه كفة البنات أخف بـ10%.",
       "Like a two-pan balance: 1 means level, and 0.9 means the girls' pan is 10% lighter."],
 run: function () {
  var L = latest("LR.AG15T24.GPIA", "EGY");
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var rows = [];
  years("LR.AG15T24.GPIA", "EGY").forEach(function (y) { rows.push([String(y), fmt(val("LR.AG15T24.GPIA", "EGY", y), 2)]); });
  return {
   html: figs([[t("آخر قيمة", "Latest value"), fmt(L.v, 2), t("مؤشر", "index"), t("سنة ", "year ") + L.y]]) +
     tbl([t("السنة", "Year"), t("المؤشر", "Index")], rows.slice(-8)),
   f: "GPIA = literacy(female) / literacy(male)   (adjusted where the Institute applies an adjustment)",
   as: t("المؤشر المعدّل بيعدّل الفرق في نسب السكان، فمش بالضرورة يساوي القسمة المباشرة للرقمين المعروضين في تحليل تاني.",
         "The adjusted index corrects for population-share differences, so it need not equal the direct division of the two published rates shown in another analysis."),
   cn: t("المؤشر " + fmt(L.v, 2) + " سنة " + L.y + ". " +
        (Math.abs(L.v - 1) < 0.02 ? t("قريب جداً من 1، يعني تكافؤ فعلي بين الجنسين في محو الأمية.",
                                     "Very close to 1, which means effective parity between the sexes in literacy.")
                                  : (L.v < 1 ? t("أقل من 1، يعني البنات أقل من البنين في محو الأمية، والمسافة عن 1 هي حجم الفجوة النسبية.",
                                                "Below 1, meaning girls are behind boys in literacy, and the distance from 1 is the size of the relative gap.")
                                            : t("أعلى من 1، يعني البنات أعلى من البنين.", "Above 1, meaning girls are ahead of boys."))) , "The index is " + fmt(L.v, 2) + " in " + L.y + ". " + (Math.abs(L.v - 1) < 0.02 ? "Very close to 1, which means effective parity between the sexes in literacy." : (L.v < 1 ? "Below 1, meaning girls are behind boys in literacy, and the distance from 1 is the size of the relative gap." : "Above 1, meaning girls are ahead of boys."))) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["الريف مقابل الحضر في محو الأمية", "Rural against urban literacy"],
 s: ["الفرق بين محو الأمية في الريف والحضر للفئة 15–24، في أقرب سنة مشتركة.", "The difference between rural and urban literacy for ages 15–24, in the nearest common year."],
 inds: ["LR.AG15T24.RUR", "LR.AG15T24.URB"],
 per: ["زي ما تقارن مدرستين، واحدة في القرية وواحدة في المدينة: الفرق بيقول حجم فجوة المكان، مش فجوة جهد الطالب.",
       "Like comparing two schools, one in a village and one in a city: the gap measures place, not pupil effort."],
 run: function () {
  var r = latest("LR.AG15T24.RUR", "EGY"), u = latest("LR.AG15T24.URB", "EGY");
  if (!r || !u) return { html: note(t("لا توجد بيانات.", "No data.")) };
  return {
   html: figs([
     [t("الريف", "Rural"), fmt(r.v, 1), "%", t("سنة ", "year ") + r.y],
     [t("الحضر", "Urban"), fmt(u.v, 1), "%", t("سنة ", "year ") + u.y],
     [t("الفجوة", "Gap"), sgn(u.v - r.v, 1), t("نقطة مئوية", "percentage points"), t("حضر − ريف", "urban − rural")]
   ]),
   f: "gap = literacy(urban) − literacy(rural)",
   as: t("التقسيم ريف/حضر جاي من المسح نفسه، وتعريف «حضر» بيختلف من بلد لبلد ومن مسح لمسح.",
         "The rural/urban split comes from the survey itself, and the definition of “urban” varies by country and survey."),
   cn: t("فجوة المكان " + pp(u.v - r.v) + " (" + r.y + "/" + u.y + "). الفجوة دي بتقول إن المشكلة مش بس في عدد المدارس، لكن في نوع التعليم اللي بيوصل لكل مكان.",
        "The place gap is " + pp(u.v - r.v) + " (" + r.y + "/" + u.y + "). That gap says the problem is not only how many schools exist but what kind of schooling reaches each place.")
  };
 }
});

ana({
 t: ["كفاءة القراءة في نهاية الابتدائي: مصر مقابل النظراء", "Reading proficiency at the end of primary: Egypt against peers"],
 s: ["نسبة الطلاب اللي وصلوا الحد الأدنى من الكفاءة في القراءة، أحدث سنة لكل دولة.", "The share of students reaching the minimum proficiency level in reading, each country's latest year."],
 inds: ["READ.PRIMARY"],
 per: ["زي ما تختبر فصل كامل بقطعة قراءة: النسبة بتقول كام واحد فهم، مش كام واحد حضر.",
       "Like testing a whole class on a reading passage: the rate says how many understood, not how many attended."],
 run: function () {
  var rows = rankAt("READ.PRIMARY", 9999);
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var eg = null;
  rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
  return {
   html: countryTable("READ.PRIMARY"),
   f: "proficiency = students at or above the minimum proficiency level / students assessed × 100",
   as: t("المؤشر بيجمع نتائج تقييمات مختلفة (وطنية ودولية) تحت تعريف واحد، فمستوى الصعوبة مش واحد بين الدول، والسنة مختلفة من دولة لدولة.",
         "The indicator pools different assessments (national and international) under one definition, so difficulty is not identical across countries and the year differs by country."),
   cn: (eg ? t("مصر " + fmt(eg.v, 1) + "% سنة " + eg.y + "، والمرتبة " + eg.rank + " من " + rows.length + ". " +
              t("أعلى دولة " + cname(rows[0].cty) + " بـ" + fmt(rows[0].v, 1) + "% سنة " + rows[0].y + ".",
                "The highest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + "% in " + rows[0].y + "."),
              "Egypt is at " + fmt(eg.v, 1) + "% in " + eg.y + ", rank " + eg.rank + " of " + rows.length + ". The highest is " + cname(rows[0].cty) + " at " + fmt(rows[0].v, 1) + "% in " + rows[0].y + ".")
            : t("مفيش رقم لمصر.", "No value for Egypt.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["كفاءة الرياضيات في نهاية الابتدائي", "Mathematics proficiency at the end of primary"],
 s: ["نفس المنهج على الرياضيات: نسبة من وصل الحد الأدنى في أحدث سنة.", "The same method for mathematics: the share reaching the minimum level in the latest year."],
 inds: ["MATH.PRIMARY"],
 per: ["زي ما تختبر الحساب: واحد يقدر يجمع ويطرح بسرعة مش بالضرورة يقدر يحل مسألة كلامية — المؤشر بيقيس الحد الأدنى بس.",
       "Like a arithmetic test: being quick at sums is not the same as solving a word problem; the indicator measures only the minimum level."],
 run: function () {
  var L = latest("MATH.PRIMARY", "EGY"), rows = rankAt("MATH.PRIMARY", 9999);
  if (!L) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var eg = null;
  rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
  return {
   html: countryTable("MATH.PRIMARY"),
   f: "proficiency = students at or above the minimum level in mathematics / students assessed × 100",
   as: t("زي القراءة: تعريف موحد على تقييمات مختلفة. الرقم بيقيس الحد الأدنى، ومش بيقول حاجة عن الطلاب المتفوقين.",
         "As with reading: one definition over different assessments. The figure measures the minimum level and says nothing about high achievers."),
   cn: t("مصر " + fmt(L.v, 1) + "% في الرياضيات سنة " + L.y + (eg ? "، المرتبة " + eg.rank + " من " + rows.length : "") +
        ". المقارنة بالقراءة في التحليل اللي بعده بتقول إذا كان الضعف عام ولا في مادة بعينها.",
        "Egypt stands at " + fmt(L.v, 1) + "% in mathematics in " + L.y + (eg ? ", rank " + eg.rank + " of " + rows.length : "") +
        ". The comparison with reading in the next analysis says whether the weakness is general or subject-specific.")
  };
 }
});

ana({
 t: ["القراءة مقابل الرياضيات في نفس السنة", "Reading against mathematics in the same year"],
 s: ["الفرق بين نسبة الوصول للحد الأدنى في المادتين لمصر، في أحدث سنة عندها.", "The difference between the two proficiency rates for Egypt in its latest year."],
 inds: ["READ.PRIMARY", "MATH.PRIMARY"],
 per: ["زي طالب بيقرأ أحسن من مايحسب: الفرق بين المادتين بيقول فين يحتاج دعم أول.",
       "Like a pupil who reads better than they calculate: the gap says which subject needs support first."],
 run: function () {
  var r = latest("READ.PRIMARY", "EGY"), m = latest("MATH.PRIMARY", "EGY");
  if (!r || !m) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var same = r.y === m.y;
  return {
   html: figs([
     [t("القراءة", "Reading"), fmt(r.v, 1), "%", t("سنة ", "year ") + r.y],
     [t("الرياضيات", "Mathematics"), fmt(m.v, 1), "%", t("سنة ", "year ") + m.y],
     [t("الفرق", "Difference"), sgn(r.v - m.v, 1), t("نقطة مئوية", "percentage points"), same ? t("نفس السنة", "same year") : t("سنين مختلفة", "different years")]
   ]),
   f: "difference = reading proficiency − mathematics proficiency",
   as: t("لو السنة مختلفة بين المادتين، الفرق بيبقى إشارة مش مقارنة دقيقة. البرنامج بيقول السنة جنب كل رقم.",
         "If the two subjects come from different years the difference is a signal, not a precise comparison. The app states the year next to each number."),
   cn: t("الفرق " + sgn(r.v - m.v, 1) + " نقطة " + (same ? "في نفس السنة (" + r.y + ")" : "(" + r.y + " للقراءة، " + m.y + " للرياضيات)") +
        ". " + (m.v < r.v ? t("الرياضيات أضعف، وده بيوجه التدخل لمادة الحساب والمسائل.", "Mathematics is weaker, which points intervention at arithmetic and problem solving.")
                          : t("الرياضيات مش أضعف من القراءة، فالمشكلة في المهارتين مع بعض.", "Mathematics is not weaker than reading, so the weakness sits in both skills.")) , "The difference is " + sgn(r.v - m.v, 1) + " points " + (same ? "in the same year (" + r.y + ")" : "(" + r.y + " for reading, " + m.y + " for mathematics)") + ". " + (m.v < r.v ? "Mathematics is weaker, which points intervention at arithmetic and problem solving." : "Mathematics is not weaker than reading, so the weakness sits in both skills.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["الرياضيات في نهاية الإعدادي: أحدث وأقدم قياس", "Mathematics at the end of lower secondary: newest and oldest measurement"],
 s: ["سلسلة MATH.LOWERSEC لمصر: أول وآخر سنة، والفرق بينهم.", "Egypt's MATH.LOWERSEC series: first and last year, and the difference between them."],
 inds: ["MATH.LOWERSEC"],
 per: ["زي ما تقارن نتيجة امتحان 2003 بنتيجة 2019: الفرق مفيد، لكن لازم تعرف إن الامتحان نفسه اتغير.",
       "Like comparing a 2003 exam result with a 2019 one: the difference is useful, but you must know the exam itself changed."],
 run: function () {
  var a = earliest("MATH.LOWERSEC", "EGY"), b = latest("MATH.LOWERSEC", "EGY");
  if (!a || !b || a.y === b.y) return { html: note(t("السلسلة سنة واحدة أو أقل.", "The series holds one year or less.")) };
  var rows = [];
  years("MATH.LOWERSEC", "EGY").forEach(function (y) { rows.push([String(y), fmt(val("MATH.LOWERSEC", "EGY", y), 1)]); });
  return {
   html: figs([
     [t("أول قياس", "First measurement"), fmt(a.v, 1), "%", t("سنة ", "year ") + a.y],
     [t("آخر قياس", "Last measurement"), fmt(b.v, 1), "%", t("سنة ", "year ") + b.y],
     [t("الفرق", "Difference"), sgn(b.v - a.v, 1), t("نقطة مئوية", "percentage points"), (b.y - a.y) + t(" سنة", " years")]
   ]) + tbl([t("السنة", "Year"), t("النسبة", "Rate")], rows),
   f: "difference = proficiency(last year) − proficiency(first year)",
   as: t("القياسات دي من تقييمات مختلفة، ومستوى الصعوبة مش ثابت، والفجوات الزمنية كبيرة. الاتجاه هنا إشارة، مش قياس متصل.",
         "These points come from different assessments with varying difficulty and long time gaps. The direction is a signal, not a continuous measurement."),
   cn: t("من " + a.y + " لـ" + b.y + " " + dirWord(b.v - a.v) + " " + fmt(Math.abs(b.v - a.v), 1) + " نقطة. الفجوة الزمنية الكبيرة وغياب سنين في النص معناهم إن أي حديث عن «اتجاه» هنا لازم يكون حذر.",
        "From " + a.y + " to " + b.y + " the rate " + (b.v >= a.v ? "rose " : "fell ") + fmt(Math.abs(b.v - a.v), 1) + " points. The long gap and the missing years mean any talk of a “trend” here must be cautious.")
  };
 }
});

ana({
 t: ["ترتيب مصر في كفاءة التعلم", "Egypt's rank in learning proficiency"],
 s: ["المرتبة في القراءة والرياضيات بين الدول اللي عندها رقم.", "The rank in reading and mathematics among the countries that have a value."],
 inds: ["READ.PRIMARY", "MATH.PRIMARY"],
 per: ["زي ترتيب في مسابقة، لكن كل متسابق امتحن في ورقة مختلفة — والورقة نفسها جزء من الحكاية.",
       "Like a contest where each entrant sat a different paper, and the paper itself is part of the story."],
 run: function () {
  var rows = [["READ.PRIMARY", t("القراءة", "Reading")], ["MATH.PRIMARY", t("الرياضيات", "Mathematics")]].map(function (p) {
    var r = rankOf(p[0], "EGY");
    if (!r) return [p[1], "—", "—", "—"];
    return [p[1], fmt(r.v, 1) + "%", t("سنة ", "year ") + r.y, r.rank + " / " + rankAt(p[0]).length];
  });
  return {
   html: tbl([t("المادة", "Subject"), t("مصر", "Egypt"), t("السنة", "Year"), t("المرتبة", "Rank")], rows),
   as: t("الترتيب بين الدول اللي عندها رقم فقط، والعدد صغير (سبعة أو تسعة)، فالمرتبة حساسة لأي تغيير.",
         "The rank is among countries with a value only, and that number is small (seven or nine), so the rank is sensitive to any change."),
   cn: t("المرتبة هنا مش عالمية، لأن الدول اللي بتشارك في التقييمات الدولية قليلة في المجموعة دي. القيمة نفسها أهم من المرتبة.",
        "This is not a world rank, because few countries in this group take international assessments. The value itself matters more than the rank.")
  };
 }
});

ana({
 t: ["محو الأمية مقابل إتمام الثانوي: هل بيتحركوا مع بعض؟", "Literacy against upper-secondary completion: do they move together?"],
 s: ["ارتباط بين محو أمية الشباب وإتمام الثانوي عبر الدول العشر، في أقرب سنة لكل دولة.", "The correlation between youth literacy and upper-secondary completion across the ten countries, at each country's nearest year."],
 inds: ["LR.AG15T24", "CR.3"],
 per: ["زي ما تلاحظ إن الفصول اللي فيها كتب أكتر طلبتها أعلى: الملاحظة صحيحة، لكنها مش بتقول إن الكتب هي السبب.",
       "Like noticing that classrooms with more books get better results: the observation holds, but it does not say the books caused it."],
 run: function () {
  var pr = pairAt("LR.AG15T24", "CR.3");
  if (pr.length < 3) return { html: note(t("نقاط قليلة جداً لحساب ارتباط.", "Too few points for a correlation.")) };
  var r = pearson(pr.map(function (x) { return [x.a, x.b]; }));
  return {
   html: tbl([t("الدولة", "Country"), t("محو الأمية", "Literacy") + " (" + t("سنة", "yr") + ")", t("إتمام الثانوي", "Upper sec. completion") + " (" + t("سنة", "yr") + ")"],
     pr.map(function (x) {
       return ["<b>" + esc(cname(x.cty)) + "</b>", fmt(x.a, 1) + " (" + x.ya + ")", fmt(x.b, 1) + " (" + x.yb + ")"];
     })) +
     figs([[t("معامل ارتباط بيرسون", "Pearson correlation"), fmt(r, 2), t("من −1 إلى +1", "from −1 to +1"), pr.length + t(" دولة", " countries")]]),
   f: "r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)",
   as: t("الارتباط محسوب على 10 دول بسنوات مختلفة، وده عدد صغير. الارتباط بيقيس التزامن، ومش بيقول إن واحد سبب التاني، ومش بيقول إن التعليم هو السبب في محو الأمية — الاتنين نتيجة لنفس المنظومة.",
         "The correlation uses ten countries at different years, which is a small number. It measures co-movement; it does not show that one causes the other, and it does not make schooling the cause of literacy: both are outputs of the same system."),
   cn: t("المعامل " + fmt(r, 2) + ". " +
        (Math.abs(r) > 0.7 ? t("ارتباط قوي في الاتجاه المتوقع: الدول اللي إتمامها أعلى محو أميتها أعلى. ده وصف لصورة، مش دليل سببي.",
                               "A strong association in the expected direction: countries with higher completion have higher literacy. That is a description, not causal evidence.")
                            : t("الارتباط مش قوي، ومعناه إن محو الأمية مش مجرد انعكاس لإتمام الثانوي في المجموعة دي.",
                               "The association is not strong, meaning literacy is not a simple mirror of upper-secondary completion in this group.")) +
        " عدد النقاط " + pr.length + " بس." , "The coefficient is " + fmt(r, 2) + ". " + (Math.abs(r) > 0.7 ? "A strong association in the expected direction: countries with higher completion have higher literacy. That is a description, not causal evidence." : "The association is not strong, meaning literacy is not a simple mirror of upper-secondary completion in this group.") + " Only " + pr.length + " points are available.") + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

ana({
 t: ["مين عنده أعلى محو أمية للشباب في المجموعة", "Who has the highest youth literacy in the group"],
 s: ["ترتيب كامل للدول العشر في محو أمية 15–24، وموقع مصر.", "The full ranking of the ten countries in youth literacy, and where Egypt sits."],
 inds: ["LR.AG15T24"],
 per: ["زي ترتيب في سباق، بس الفروق الصغيرة في القمة بتخفي إن كلهم قربوا من السقف.",
       "Like a race ranking where small differences at the top hide that everyone is close to the ceiling."],
 run: function () {
  var rows = rankAt("LR.AG15T24", 9999);
  if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var eg = null;
  rows.forEach(function (r) { if (r.cty === "EGY") eg = r; });
  var spread = rows[0].v - rows[rows.length - 1].v;
  return {
   html: countryTable("LR.AG15T24"),
   as: t("المقارنة على آخر سنة لكل دولة، وهي مختلفة؛ ومحو الأمية مؤشر بيتحرك ببطء فالفروق الصغيرة مش مهمة.",
         "The comparison uses each country's latest year, and those years differ; literacy moves slowly, so small differences are not meaningful."),
   cn: (eg ? t("مصر في المرتبة " + eg.rank + " من " + rows.length + " بـ" + fmt(eg.v, 1) + "% (" + eg.y + "). الفرق بين أعلى دولة وأقل دولة " + fmt(spread, 1) + " نقطة، " +
              (spread < 15 ? t("فالمجموعة متقاربة على السقف تقريباً.", "so the group is bunched near the ceiling.") : t("فالفروق حقيقية.", "so the differences are real.")),
              "Egypt ranks " + eg.rank + " of " + rows.length + " at " + fmt(eg.v, 1) + "% (" + eg.y + "). The gap between the highest and the lowest country is " + fmt(spread, 1) + " points, " + (spread < 15 ? "so the group is bunched near the ceiling." : "so the differences are real."))
            : t("مفيش رقم لمصر.", "No value for Egypt.")) + t(" المصدر: ", " Source: ") + pub() + "."
  };
 }
});

/* ---------------------------------------------------------------------------
   Added December 2026 — four analyses on the speed of literacy change and on
   what the proficiency measures say next to completion.
   ------------------------------------------------------------------------- */
ana({
 t: ["محو أمية الكبار: قفزة 10.9 نقطة في 4 سنين بعد 12 سنة شبه واقفة", "Adult literacy: a 10.9-point jump in four years after twelve nearly flat"],
 s: ["مقارنة سرعة التغير بين 2005–2017 و2017–2021، وفحص إذا كانت القفزة تحسّن حقيقي ولا انقطاع في السلسلة.",
     "Comparing the speed of change in 2005–2017 with 2017–2021, and checking whether the jump is real improvement or a series break."],
 inds: ["LR.AG15T99"],
 run: function () {
  var a = earliest("LR.AG15T99", "EGY", 2005), b = earliest("LR.AG15T99", "EGY", 2017), c = earliest("LR.AG15T99", "EGY", 2021), L = latest("LR.AG15T99", "EGY");
  if (!a || !b || !c || !L) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var slow = (b.v - a.v) / (b.y - a.y), fast = (c.v - b.v) / (c.y - b.y), ratio = safeDiv(fast, slow);
  return {
   html: figs([
     [t("محو الأمية " + b.y, "Literacy " + b.y), fmt(b.v, 1), "%", nd("LR.AG15T99")],
     [t("محو الأمية " + c.y, "Literacy " + c.y), fmt(c.v, 1), "%", t("+", "+") + fmt(c.v - b.v, 1) + t(" نقطة", " points")],
     [t("السرعة 2005–" + b.y, "Speed 2005–" + b.y), sgn(slow, 2), t("نقطة/سنة", "points/yr"), (b.y - a.y) + t(" سنة", " years")],
     [t("السرعة " + b.y + "–" + c.y, b.y + "–" + c.y + " speed"), sgn(fast, 2), t("نقطة/سنة", "points/yr"), "×" + fmt(ratio, 1) + t(" أسرع", " faster")]
   ]) + cap(t("آخر رقم بعد القفزة: " + fmt(L.v, 1) + "% سنة " + L.y + "، أي " + sgn(L.v - c.v, 1) + " نقطة عن " + c.y + ".",
        "The latest value after the jump is " + fmt(L.v, 1) + "% in " + L.y + ", " + sgn(L.v - c.v, 1) + " points from " + c.y + ".")),
   f: "speed(2005→" + b.y + ") = (" + fmt(b.v, 2) + " − " + fmt(a.v, 2) + ") / " + (b.y - a.y) + " = " + fmt(slow, 3) + " pp a year\nspeed(" + b.y + "→" + c.y + ") = (" + fmt(c.v, 2) + " − " + fmt(b.v, 2) + ") / " + (c.y - b.y) + " = " + fmt(fast, 3) + " pp a year\nratio = " + fmt(fast, 3) + " / " + fmt(slow, 3) + " = " + fmt(ratio, 2),
   as: t("محو أمية الكبار بيتقاس بمسوح أسرية مش بعدّ سنوي، والسلسلة فيها سنين ناقصة كتير (13 سنة فيها رقم بين 1976 و2024). القفزة ممكن تكون تحسّن حقيقي، وممكن تكون مسح بتعريف أو عينة مختلفة؛ البيانات المنشورة مش بتقول أنهي واحد.",
         "Adult literacy comes from household surveys, not an annual count, and the series is sparse (13 years with a value between 1976 and 2024). The jump can be real improvement or a survey with a different definition or sample; the published data does not say which."),
   cn: t("بين " + a.y + " و" + b.y + " محو أمية الكبار زاد " + fmt(b.v - a.v, 1) + " نقطة في " + (b.y - a.y) + " سنة (" + fmt(slow, 2) + " نقطة/سنة). بين " + b.y + " و" + c.y + " زاد " + fmt(c.v - b.v, 1) + " نقطة في " + (c.y - b.y) + " سنين (" + fmt(fast, 2) + " نقطة/سنة)، أي " + fmt(ratio, 1) + " أضعاف السرعة الأولى. قفزة بالحجم ده من غير ملاحظة منشورة عن تغيير المسح هي إشارة مراجعة، والبرنامج بيعرضها كده بدل ما يفسّرها.",
        "Between " + a.y + " and " + b.y + " adult literacy rose " + fmt(b.v - a.v, 1) + " points in " + (b.y - a.y) + " years (" + fmt(slow, 2) + " points a year). Between " + b.y + " and " + c.y + " it rose " + fmt(c.v - b.v, 1) + " points in " + (c.y - b.y) + " years (" + fmt(fast, 2) + " points a year), " + fmt(ratio, 1) + " times the earlier speed. A jump that size with no published note about the survey is a review signal, and the app shows it that way rather than explaining it away.")
  };
 }
});

ana({
 t: ["محو أمية الشباب: هبوط 5.9 نقطة سنة 2017 ورجوع كامل سنة 2020", "Youth literacy: a 5.9-point fall in 2017 and a full recovery by 2020"],
 s: ["هل هبوط 2017 كان اتجاهاً ولا نقطة شاذة؟ مقارنة الرقم باللي قبله وباللي بعده.",
     "Was the 2017 fall a trend or a single point? The value compared with the one before it and the one after."],
 inds: ["LR.AG15T24"],
 run: function () {
  var a = earliest("LR.AG15T24", "EGY", 2014), b = earliest("LR.AG15T24", "EGY", 2017), c = earliest("LR.AG15T24", "EGY", 2020), L = latest("LR.AG15T24", "EGY");
  if (!a || !b || !c || !L) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var down = b.v - a.v, up = c.v - b.v, back = L.v - a.v;
  return {
   html: figs([
     [t("قبل الهبوط " + a.y, "Before the fall " + a.y), fmt(a.v, 1), "%", nd("LR.AG15T24")],
     [t("قاع " + b.y, "Trough " + b.y), fmt(b.v, 1), "%", sgn(down, 1) + t(" نقطة", " points")],
     [t("بعد الرجوع " + c.y, "After recovery " + c.y), fmt(c.v, 1), "%", sgn(up, 1) + t(" نقطة", " points")],
     [t("آخر رقم " + L.y, "Latest " + L.y), fmt(L.v, 1), "%", sgn(back, 1) + t(" نقطة عن " + a.y, " points from " + a.y)]
   ]),
   f: "fall = " + fmt(b.v, 2) + " − " + fmt(a.v, 2) + " = " + sgn(down, 2) + " pp over " + (b.y - a.y) + " years\nrecovery = " + fmt(c.v, 2) + " − " + fmt(b.v, 2) + " = " + sgn(up, 2) + " pp over " + (c.y - b.y) + " years\nnet since " + a.y + " = " + fmt(L.v, 2) + " − " + fmt(a.v, 2) + " = " + fmt(back, 2) + " pp",
   as: t("الرقم من مسح، والفرق بين مسحين ممكن يكون عينة مختلفة أو سؤال مختلف. سنة 2017 وحدها مش أساس لاتجاه، وقاعدة البرنامج إنه مابيرسمش اتجاه من نقطة واحدة شاذة.",
         "The value comes from a survey, and a difference between two surveys can be a different sample or a different question. One year alone is not a trend, and the app's rule is not to draw one from a single outlying point."),
   cn: t("محو أمية الشباب نزل من " + fmt(a.v, 1) + "% سنة " + a.y + " لـ" + fmt(b.v, 1) + "% سنة " + b.y + " (" + sgn(down, 1) + " نقطة)، ورجع لـ" + fmt(c.v, 1) + "% سنة " + c.y + "، وآخر رقم " + fmt(L.v, 1) + "% سنة " + L.y + ". الرجوع مسح أثر الهبوط بالكامل، فقراءة 2017 كأنها انهيار في محو الأمية غلط؛ الرقم الشاذ هو 2017 نفسه.",
        "Youth literacy fell from " + fmt(a.v, 1) + "% in " + a.y + " to " + fmt(b.v, 1) + "% in " + b.y + " (" + sgn(down, 1) + " points), then returned to " + fmt(c.v, 1) + "% in " + c.y + ", with the latest at " + fmt(L.v, 1) + "% in " + L.y + ". The recovery wiped out the fall, so reading 2017 as a collapse in literacy is wrong: the outlier is 2017 itself.")
  };
 }
});

ana({
 t: ["كفاءة القراءة والرياضيات 2023: مصر الأخيرة في القراءة بين الدول اللي عندها رقم", "Reading and mathematics in 2023: Egypt last in reading among the countries with a value"],
 s: ["الفرق بين القراءة والرياضيات في نفس السنة، وترتيب مصر في كل واحد بين الدول اللي عندها رقم في 2021–2023.",
     "The gap between reading and mathematics in the same year, and Egypt's rank on each among the countries with a 2021–2023 value."],
 inds: ["READ.PRIMARY", "MATH.PRIMARY"],
 run: function () {
  var r = latest("READ.PRIMARY", "EGY"), m = latest("MATH.PRIMARY", "EGY");
  if (!r || !m) return { html: note(t("لا توجد بيانات.", "No data.")) };
  var rr = rankOf("READ.PRIMARY", "EGY"), rm = rankOf("MATH.PRIMARY", "EGY");
  var nr = rankAt("READ.PRIMARY").length, nm = rankAt("MATH.PRIMARY").length;
  var bestR = bestOf("READ.PRIMARY");
  var diff = r.v - m.v;
  return {
   html: figs([
     [t("القراءة " + r.y, "Reading " + r.y), fmt(r.v, 1), "%", t("المرتبة ", "rank ") + (rr ? rr.rank + " / " + nr : "—")],
     [t("الرياضيات " + m.y, "Mathematics " + m.y), fmt(m.v, 1), "%", t("المرتبة ", "rank ") + (rm ? rm.rank + " / " + nm : "—")],
     [t("الفرق بينهم", "The gap"), sgn(diff, 1), t("نقطة مئوية", "percentage points"), t("القراءة أعلى", "reading higher")],
     [t("الأول في القراءة", "Top in reading"), bestR ? fmt(bestR.v, 1) : "—", "%", bestR ? esc(cname(bestR.cty)) + " " + bestR.y : "—"]
   ]),
   f: "gap = READ.PRIMARY(" + r.y + ") − MATH.PRIMARY(" + m.y + ") = " + fmt(r.v, 2) + " − " + fmt(m.v, 2) + " = " + fmt(diff, 2) + " pp\ndistance to the top in reading = " + (bestR ? fmt(bestR.v, 2) + " − " + fmt(r.v, 2) + " = " + fmt(bestR.v - r.v, 2) : "—") + " pp",
   as: t("المؤشرين من تقييمات تعلم وطنية وإقليمية بتوقيتات ومناهج مختلفة، ومصر عندها سنة واحدة (2023) في الاتنين. المقارنة بين الدول هنا مقارنة مستويات في سنوات متقاربة، مش مقارنة اختبار واحد موحّد.",
         "Both indicators come from national and regional learning assessments with different timings and curricula, and Egypt has a single year (2023) on each. The comparison across countries compares levels in nearby years, not one common test."),
   cn: t("سنة " + r.y + " نسبة من وصلوا الحد الأدنى من الكفاءة في القراءة عند مصر " + fmt(r.v, 1) + "% وفي الرياضيات " + fmt(m.v, 1) + "%، بفارق " + fmt(diff, 1) + " نقطة لصالح القراءة. الفارق مش هو المشكلة: مصر الأخيرة في القراءة بين " + nr + " دول عندها رقم (" + (bestR ? fmt(bestR.v - r.v, 1) + " نقطة تحت " + cname(bestR.cty) : "—") + ") ورابعة في الرياضيات بين " + nm + ". يعني المنظومة بتخرّج أغلبية من الطلبة تحت الحد الأدنى في المادتين، والقراءة هي الأضعف.",
        "In " + r.y + " the share reaching minimum proficiency in reading in Egypt is " + fmt(r.v, 1) + "% and in mathematics " + fmt(m.v, 1) + "%, a " + fmt(diff, 1) + "-point edge for reading. The gap is not the problem: Egypt is last of " + nr + " countries with a reading value (" + (bestR ? fmt(bestR.v - r.v, 1) + " points below " + cname(bestR.cty) : "—") + ") and fourth of " + nm + " in mathematics. The system graduates a majority below the minimum in both, and reading is the weaker one.")
  };
 }
});

ana({
 t: ["الكفاءة مقابل الإتمام: 12 سنة، +5.7 نقطة كفاءة مقابل +0.5 نقطة إتمام", "Proficiency against completion: 12 years, +5.7 proficiency points against +0.5 completion points"],
 s: ["سرعة تحسّن كفاءة الرياضيات في نهاية الإعدادي جانب سرعة تحسّن إتمام الثانوي العليا في نفس المدة.",
     "The speed of improvement in lower-secondary mathematics proficiency beside the speed of improvement in upper-secondary completion over the same span."],
 inds: ["MATH.LOWERSEC", "CR.3"],
 run: function () {
  var m = chg("MATH.LOWERSEC", "EGY", 2007, 2019), c = chg("CR.3", "EGY", 2008, 2020);
  if (!m.ok || !c.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
  var pm = m.d / m.n, pc = c.d / c.n;
  return {
   html: figs([
     [t("كفاءة الرياضيات " + m.y0 + "→" + m.y1, "Maths proficiency " + m.y0 + "→" + m.y1), sgn(m.d, 1), t("نقطة مئوية", "percentage points"), sgn(pm, 2) + t(" نقطة/سنة", " points/yr")],
     [t("إتمام الثانوي " + c.y0 + "→" + c.y1, "Upper-secondary completion " + c.y0 + "→" + c.y1), sgn(c.d, 1), t("نقطة مئوية", "percentage points"), sgn(pc, 2) + t(" نقطة/سنة", " points/yr")],
     [t("نسبة السرعتين", "Ratio of the two speeds"), "×" + fmt(safeDiv(pm, pc), 1), "", t("الكفاءة أسرع", "proficiency faster")],
     [t("الكفاءة آخر قياس", "Proficiency, latest"), fmt(m.b, 1), "%", t("سنة ", "year ") + m.y1]
   ]),
   f: "proficiency pace = (" + fmt(m.b, 2) + " − " + fmt(m.a, 2) + ") / " + m.n + " = " + fmt(pm, 3) + " pp a year\ncompletion pace = (" + fmt(c.b, 2) + " − " + fmt(c.a, 2) + ") / " + c.n + " = " + fmt(pc, 3) + " pp a year\nratio = " + fmt(pm, 3) + " / " + fmt(pc, 3) + " = " + fmt(safeDiv(pm, pc), 2),
   as: t("المرحلتين مش نفس الفئة: كفاءة الرياضيات بتتقاس على طلبة نهاية الإعدادي في تقييمات متباعدة، والإتمام على الفئة العمرية للثانوي. النافذتين 12 سنة (2007–2019 و2008–2020) لكن مش نفس السنين، والرقمان بيتقارنوا في السرعة مش في المستوى.",
         "The two stages are not the same cohort: maths proficiency is measured on end-of-lower-secondary pupils in widely spaced assessments, and completion on the upper-secondary age group. Both windows are 12 years (2007–2019 and 2008–2020) but not the same years, and the two are compared in speed, not in level."),
   cn: t("في " + m.n + " سنة كفاءة الرياضيات في نهاية الإعدادي زادت " + fmt(m.d, 1) + " نقطة (" + fmt(pm, 2) + " نقطة/سنة)، وإتمام الثانوي العليا زاد " + fmt(c.d, 1) + " نقطة في نفس المدة (" + fmt(pc, 2) + " نقطة/سنة). الكفاءة اتحركت " + fmt(safeDiv(pm, pc), 1) + " أضعاف سرعة الإتمام، لكن المستوى نفسه لسه منخفض: " + fmt(m.b, 1) + "% بس من طلبة نهاية الإعدادي وصلوا الحد الأدنى سنة " + m.y1 + ". مكسب في النسبة مش بديل عن مستوى ضعيف.",
        "Over " + m.n + " years lower-secondary maths proficiency rose " + fmt(m.d, 1) + " points (" + fmt(pm, 2) + " a year), and upper-secondary completion rose " + fmt(c.d, 1) + " points over the same span (" + fmt(pc, 2) + " a year). Proficiency moved " + fmt(safeDiv(pm, pc), 1) + " times faster than completion, but the level is still low: only " + fmt(m.b, 1) + "% of end-of-lower-secondary pupils reached the minimum in " + m.y1 + ". A gain in the rate is no substitute for a weak level.")
  };
 }
});
