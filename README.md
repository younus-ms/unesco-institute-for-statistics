# تعليم مصر والعالم — Egypt and the world: education

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** هل ارتفع الإنفاق على التعليم؟ وأين تتسرّب التلاميذ من المدارس؟
**Questions it answers:** Did education spending rise, and where do pupils drop out?

### تطبيق تحليل ومحاكاة من بيانات معهد اليونسكو للإحصاء (UIS) — ملف HTML واحد يعمل بدون إنترنت

---

## بالعربي

### إيه ده؟
تطبيق واحد، ملف HTML واحد، بيفتح بالدبل كليك من غير إنترنت ومن غير تثبيت. جواه لقطة بيانات من **معهد اليونسكو للإحصاء**: 54 مؤشراً تعليمياً لمصر و9 دول مقارنة (السعودية، المغرب، الأردن، تركيا، جنوب أفريقيا، تونس، فلسطين، لبنان، الجزائر)، من 1970 لآخر سنة منشورة (2025–2026 في بعض المؤشرات).

**الملف:** `UIS-Education.html` (حوالي 590 كيلوبايت، البيانات مخزّنة جواه).

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | آخر رقم لمصر في 8 مؤشرات رئيسية، جمل محسوبة من الأرقام، رسم نسب الإتمام للمراحل الثلاث، وجدول تغطية لكل المؤشرات الـ54 (أول سنة، آخر سنة، السنوات الناقصة بالاسم) |
| السلاسل الزمنية | مؤشر تختاره، دول تختارها، سنة بسنة، رسم + جدول + قائمة السنوات الناقصة + علامات الجودة |
| مقارنة الدول | نفس المؤشر في الدول العشر بآخر سنة لكل دولة، أعمدة أفقية + جدول بالفرق عن الأعلى والأقل |
| محاكاة | آخر رقم مقاس + معدل تختاره = إسقاط بمعادلة ظاهرة، مع حساب عكسي: إيه المعدل المطلوب لهدف معين |
| التحليلات | **105 تحليلاً مرقّماً** في 7 أقسام، كل واحد بأرقامه ومعادلته (بأرقام حقيقية داخل المعادلة) وافتراضه وخلاصته المستخرجة من البيانات |
| المصادر والمنهج | المصدر، الترخيص بالنص، ملف التنزيل الرسمي، طريقة السحب، النقط المستبعدة بالاسم، الحدود، وتنزيل كل البيانات CSV |

### اللي مطلوب وموجود
- **ملف واحد يفتح بالدبل كليك ويعمل أوفلاين** — البيانات كلها مخزّنة جوه الملف، مفيش أي طلب شبكة وقت التشغيل.
- **عربي وإنجليزي** بزر تبديل، **مع لغة افتراضية قابلة للتحديد** بتتحفظ في المتصفح، واتجاه RTL كامل.
- **شرح مبسط** (مطوي، يفتح بكليك) على **كل شاشة وكل رسم وكل جدول وكل تحكم وكل مؤشر وكل تحليل**: بيقيس إيه، مثال من الحياة، من أين تأتي الأرقام، وليه يهم. الإنجليزي مكتوب كامل مش مختصر.
- **كل رقم بيسمّي مؤشره وسنته**، ومكتوب تحته كود المؤشر والسنة والناشر.
- **السنوات الناقصة فراغ مش صفر**: الخط بيقف عند السنة الناقصة ويكمل بعدها، والجدول بيسمّيها.
- **الإسقاطات مكتوب عليها «إسقاط»** والمعادلة ظاهرة، والرسم بيفصل المقاس (خط متصل) عن المتوقع (خط متقطع).
- **تصدير CSV** من كل شاشة، مع عمود لعلامة الجودة.
- **مفيش ادعاء سببي** من تحرك رقمين مع بعض: التحليلات بتوصف وبتفرّق صريح بين الارتباط والسبب.
- **المحاكاة:** شاشة المحاكاة بقت بتغطي **29 مؤشراً** (كانت 14)، وفي **6 تحليلات محاكاة** جوه التحليلات المرقّمة، كل واحد بيعرض المعادلة بأرقامها، ويفصل المقاس عن الإسقاط في جدول بعمودين، ويعمل الحساب العكسي للهدف لما يكون للهدف معنى.

### التحليلات (105) — سبعة أقسام
1. **الإتمام والالتحاق (1–20):** إتمام الابتدائي والإعدادي والثانوي، سلم الإتمام (كام واحد بيضيع بين كل درجة)، الترتيب بين النظراء، المرصود مقابل النموذجي، خارج المدرسة في المراحل الثلاث، التعليم قبل الابتدائي، التعليم العالي، الوصول للصف الأخير.
2. **التعلم والقراءة والكتابة (21–37):** محو الأمية للشباب والكبار، الفجوة بين الجيلين، فجوة الجنس، مؤشر التكافؤ، ريف/حضر، كفاءة القراءة والرياضيات في نهاية الابتدائي والإعدادي، ارتباط محو الأمية بالإتمام.
3. **المعلمون والفصول (38–51):** نسبة التلاميذ للمعلمين (ابتدائي وثانوي)، الترتيب، سرعة التحسن، المؤهل المهني مقابل الأكاديمي، ارتباط الحِمل بالإتمام، إسقاط 2035، وتغطية مؤشرات المعلمين.
4. **التمويل والسياسة (52–64):** الإنفاق من الناتج، نصيب التعليم من الموازنة، أحدث سنة بيانات لكل دولة، العلاقة بالنتائج، سنوات التعليم المجاني والإلزامي، ومقارنة مقياسي التمويل.
5. **العدالة (65–82):** أفقر/أغنى خُمس في المراحل الثلاث، ريف/حضر، فجوة الجنس ومؤشر التكافؤ، البنات في التعليم العالي، تطور فجوة الثروة، ومين عنده أصغر فجوة.
6. **عبر المؤشرات وإلى الأمام (83–99):** جدول ترتيب مصر في 13 مؤشراً، مين اتحسن ومين اتأخر، إسقاطات 2035، سنين اللحاق بأفضل نظير، مؤشر المسافة عن الأفضل، وسيط النظراء، جودة الدليل، وأكبر قفزات سنة لسنة (فحص جودة).
7. **بنية المدارس (100–105) — قسم جديد:** أجهزة الكمبيوتر في الابتدائي، إنترنت المدارس، الفجوة بين الجهاز والاتصال، الابتدائي مقابل الثانوي، ترتيب مصر في إنترنت المدارس، وإسقاط للعودة بمعدل 2016–2019.

### البيانات والمنهج
- **المصدر:** معهد اليونسكو للإحصاء (UIS) — مجموعة بيانات الهدف الرابع من أهداف التنمية المستدامة، **إصدار نوفمبر 2026** (البيانات مستخرجة 2026-10-22).
- **ملف التنزيل الرسمي المستخدم:** `https://download.uis.unesco.org/bdds/202611/SDG.zip` → `SDG_DATA_NATIONAL.csv`. البرنامج مبني على الملف الرسمي كامل، مش على طلبات واجهة برمجية واحدة واحدة.
- **الواجهة البرمجية** (`https://api.uis.unesco.org/api/public`) اتستخدمت للتحقق المستقل من عينة من الأرقام، مش لبناء اللقطة.
- **الترخيص كما يعلنه المصدر:** ملف README داخل الأرشيف الرسمي يقول CC BY-SA 3.0 IGO، وصفحة شروط الاستخدام في متصفح بيانات المعهد تقول CC BY-SA 4.0. البرنامج بينقل النصين ولا يختار واحداً بدل الآخر. **الاستخدام التجاري مسموح** في الترخيصين بشرط نسبة العمل والمشاركة بالمثل، وممنوع الادعاء بأن اليونسكو أو المعهد وافق على البرنامج.
- **كل كود مؤشر سلسلة كاملة:** التفصيلات (بنات/بنين، أفقر/أغنى خُمس، ريف/حضر، مؤشر التكافؤ) أكواد منفصلة، فمفيش خلط بين فئة ومجموعها.
- **علامات الجودة:** حقل MAGNITUDE وQUALIFIER في ملف المصدر منقولين كما هما: **U** = تقدير من المعهد، **N** = تقدير وطني، **L** = قيمة منخفضة الموثوقية.
- **النقط المستبعدة:** 60 نقطة منشورة كصفر مع `MAGNITUDE=NIL` بينما الصفر مش ممكن يكون قياساً حقيقياً (0% من المعلمين مؤهلين، 0% من الموازنة للتعليم). البرنامج بيسيبها فراغ وبيعرضها بالاسم في صفحة المصادر مع السبب.
- **الفراغات:** أي سنة مش منشورة بتفضل فراغ، ومفيش أي ملء أو استيفاء.

### التحقق
- **45 من 45** رقماً اتحسبوا من جديد من ملف البيانات الخام (كود تحقق مستقل، من غير أي كود مشترك مع التطبيق) واتقارنوا بالرقم اللي الصفحة بتطبعه فعلاً في المتصفح: **45/45 مطابق**، منهم 13 رقماً من النقط اللي بُني عليها التحليل الجديدة.
- **21 من 21** رقماً محسوباً داخل التحليلات الجديدة (طرح، قسمة، نِسب) اتحسبوا في السكربت المستقل من صفوف المصدر واتطابقوا مع الرقم المطبوع جوه بطاقة التحليل في المتصفح.
- **8 من 8** أرقام اتطابقت مع الواجهة البرمجية الحية للمعهد (طلب جديد لكل رقم).
- **اختبار ذاتي** بيفتح الست شاشات بالعربي والإنجليزي، بيفتح كل شرح، بيجرب كل تحكم، وبيعدّ التحليلات: **0 أخطاء JavaScript**، و**105/105** تحليلاً ظهر في اللغتين، و**105/105** شرح مبسط.
- **مراجعة بصرية** لـ12 صورة حقيقية (6 شاشات × لغتين)، واتصلح بعدها: عمود السنوات الناقصة اللي كان بيتقطع في الإنجليزية، بداية السلسلة الافتراضية، واتجاه الهدف الافتراضي في المحاكاة.

### أخطاء بيانات حقيقية اتلقطت
1. **مؤهل المعلمين في مصر 2024:** الأرشيف بينشر القيمة **صفر** مع `MAGNITUDE=NIL` بعد 63.1% في 2022. صفر غير ممكن كقياس، فالنقطة اتستبعدت واتسمّت.
2. **تمويل التعليم:** 57 نقطة عبر الدول منشورة كصفر مع NIL في مؤشر نصيب التعليم من الإنفاق الحكومي — مستبعدة كلها ومسجّلة.
3. **مصر والتمويل الحديث:** آخر سنة نشرها المعهد لمصر في مؤشرَي التمويل هي **2008**، والبرنامج بيقول ده صريح بدل ما يحط رقم من مصدر تاني.

### الملفات
```
UIS-Education.html         التطبيق (افتحه بالدبل كليك)
shots/                     12 صورة حقيقية من التطبيق (6 شاشات × عربي/إنجليزي)
build/shell.html           الهيكل والتنسيق
build/js/01-core.js        البيانات، اللغة، الأرقام، الرسوم
build/js/02-shell.js       الأقسام والنظرة العامة والسلاسل والمقارنة
build/js/03-views.js       المحاكاة والمصادر
build/js/04-engine.js      التحليلات، CSV، الأحداث، الاختبار الذاتي
build/ana/*.js             التحليلات (8 ملفات، 105 تحليلاً في 7 أقسام)
build/build.py             تجميع الملف الواحد
build_snapshot.py          بناء اللقطة من ملف التنزيل الرسمي
data/snapshot.json         اللقطة المخزّنة (نفسها المدمجة في الملف)
data/raw_uis_extract.csv   صفوف المصدر كما هي (جزء من ملف SDG الرسمي)
data/verification.json     نتيجة التحقق المستقل
verify.py                  سكربت التحقق (خام + واجهة برمجية + فحص الرسم)
LOG.md                     سجل المشروع
CODE-GUIDE.md              دليل الكود
```

### ملاحظات تشغيل
- يفتح في Chrome أو Edge أو Firefox حديث. مفيش أي تثبيت.
- الأرقام كلها إنجليزية (1234.5) في الاتنين عربي وإنجليزي عشان النقل لـExcel مايتلغبطش.
- زر «تنزيل CSV» بينزّل ملف بترميز UTF-8 بعلامة BOM عشان يفتح عربي صح في Excel.

---

## English

### What this is
One HTML file that opens with a double click, works fully offline, and holds a snapshot of the **UNESCO Institute for Statistics**: 54 education indicators for Egypt and nine comparison countries (Saudi Arabia, Morocco, Jordan, Türkiye, South Africa, Tunisia, Palestine, Lebanon, Algeria), from 1970 to the latest published year (2025–2026 for some indicators).

**File:** `UIS-Education.html` (~590 KB, data embedded).

### Screens
| Screen | What it holds |
|---|---|
| Overview | Egypt's latest value for 8 headline indicators, sentences computed from the numbers, a three-stage completion chart, and a coverage table for all 54 indicators (first year, last year, missing years named) |
| Series | Pick an indicator and countries; every year with its number, chart + table + a named list of missing years + quality marks |
| Country comparison | The same indicator for the ten countries at each country's latest year; horizontal bars and a gap table |
| Simulation | Latest measured value + a rate you choose = a projection with the formula shown, plus the reverse: what rate reaches a target |
| Analyses | **105 numbered analyses** in seven sections, each with its figures, a formula with the real numbers substituted, its assumption and a conclusion drawn from the data |
| Sources & method | Source, licence in the publisher's own words, the official download file, how the data were taken, the excluded points by name, the limits, and a full CSV export |

### What was asked for, and is here
- **One file, double-click, offline** — the data are stored inside the file; no network request at run time.
- **Arabic and English** with a switch, **plus a configurable default language** remembered by the browser, full RTL.
- **A collapsed “Plain explanation” block** on every screen, chart, table, control, indicator and analysis: what it measures, an everyday analogy, where the numbers come from, why it matters. The English is written in full.
- **Every figure names its indicator and year**; the code, year and publisher sit under each number.
- **Missing years stay gaps**: the line stops at a missing year and resumes after it, and the table names the missing years.
- **Projections are labelled**, with the formula visible; the chart separates measured (solid) from projected (dashed).
- **CSV export** from every screen, with a quality-flag column.
- **No causal claims** from co-movement: the analyses describe and separate correlation from cause explicitly.
- **Simulation:** the simulation screen now covers **29 indicators** (it was 14), and **6 of the numbered analyses are simulations**, each printing its formula with the numbers in it, separating measured from projected in a two-column table, and running the reverse calculation where a target makes sense.

### Analyses (105) — seven sections
1. **Completion and participation (1–20):** primary, lower- and upper-secondary completion, the completion ladder (how many are lost between steps), rank among peers, observed against modelled series, out-of-school rates at three ages, pre-primary, tertiary, and reaching the last primary grade.
2. **Learning and literacy (21–37):** youth and adult literacy, the generational gap, the gender gap, the parity index, rural against urban, reading and mathematics proficiency at the end of primary and lower secondary, and the literacy–completion association.
3. **Teachers and classrooms (38–51):** pupil-teacher ratios (primary and secondary), rank, speed of improvement, professional against academic qualification, the load–completion association, a 2035 projection, and teacher-indicator coverage.
4. **Finance and policy (52–64):** spending as a share of GDP, education's share of the budget, the latest data year per country, the relation to outcomes, years of free and compulsory education in law, and a comparison of the two finance measures.
5. **Equity (65–82):** poorest against richest fifth at the three stages, rural against urban, the gender gap and parity index, women in tertiary education, the path of the wealth gap, and who has the smallest gap.
6. **Across indicators and forward (83–99):** Egypt's rank across 13 indicators, what improved and what slipped, 2035 projections, years to catch the best peer, a distance-to-best index, the peer median, the quality of the evidence, and the largest year-on-year jumps as a data-quality check.
7. **School infrastructure (100–105), new section:** computers in primary schools, school internet, the gap between the device and the connection, primary against secondary, Egypt's place on school internet, and a projection for a return to the 2016–2019 rate.

### Data and method
- **Source:** UNESCO Institute for Statistics (UIS), Sustainable Development Goal 4 dataset, **November 2026 release** (data extracted 2026-10-22).
- **Official download file used:** `https://download.uis.unesco.org/bdds/202611/SDG.zip` → `SDG_DATA_NATIONAL.csv`. The app is built from the Institute's full official file, not from one API call per series.
- **The API** (`https://api.uis.unesco.org/api/public`) was used for the independent check of a sample of figures, not to build the snapshot.
- **Licence as the publisher states it:** the README inside the official archive states CC BY-SA 3.0 IGO; the Data Browser terms page states CC BY-SA 4.0. The app reports both and does not choose for the publisher. **Commercial use is permitted** under both, with attribution and share-alike; implying UNESCO or Institute endorsement is not allowed.
- **Every code is a complete series:** the breakdowns (girls/boys, poorest/richest quintile, rural/urban, parity index) are separate codes, so a sub-group is never mixed with its total.
- **Quality marks:** the source file's MAGNITUDE and QUALIFIER fields are carried as they are: **U** = UIS estimate, **N** = national estimate, **L** = low-reliability value.
- **Excluded points:** 60 points published as zero with `MAGNITUDE=NIL` where a true zero cannot be a measurement (0% of teachers qualified, 0% of the budget on education). The app treats them as gaps and lists them by name on the sources screen with the reason.
- **Gaps:** a year the Institute did not publish stays a gap; nothing is filled or imputed.

### Verification
- **45 of 45** figures recomputed from the raw downloaded rows by an independent script (no code shared with the app) and compared with what the page actually prints in a browser: **45/45 match**, 13 of them the points the new analyses are built on.
- **21 of 21** derived figures printed inside the new analyses (subtractions, divisions, ratios) recomputed in the same independent script from the publisher's rows and matched against the number the analysis card shows in the browser.
- **8 of 8** figures matched the live UIS API (a fresh request per figure).
- **A self-test** opens all six screens in both languages, opens every explanation, exercises every control and counts the analyses: **0 JavaScript errors**, **105/105** analyses and **105/105** explanation blocks rendered in both languages.
- **Visual review** of 12 real screenshots (6 screens × 2 languages), after which these were fixed: the missing-years column being cut off in English, the default start year of a series, and the default target direction in the simulation.

### Real data errors caught
1. **Teacher qualifications, Egypt 2024:** the archive publishes **zero** with `MAGNITUDE=NIL` after 63.1% in 2022. A zero cannot be a real measurement, so the point was excluded and named.
2. **Education finance:** 57 points across countries are published as zero with NIL on education's share of government spending; all were excluded and recorded.
3. **Egypt's recent finance:** the last year the Institute published for Egypt on either finance measure is **2008**, and the app says so instead of substituting a figure from another source.

### Files
```
UIS-Education.html         the app (double-click to open)
shots/                     12 real screenshots (6 screens × AR/EN)
build/shell.html           shell and styles
build/js/01-core.js        data, language, numbers, charts
build/js/02-shell.js       tabs, overview, series, comparison
build/js/03-views.js       simulation, sources
build/js/04-engine.js      analyses engine, CSV, events, self-test
build/ana/*.js             the analyses (8 files, 105 analyses in 7 sections)
build/build.py             single-file build
build_snapshot.py          builds the snapshot from the official download
data/snapshot.json         stored snapshot (the same one embedded in the app)
data/raw_uis_extract.csv   the publisher's rows as they are (subset of the official SDG file)
data/verification.json     independent verification result
verify.py                  verification script (raw + API + render scan)
LOG.md                     project log
CODE-GUIDE.md              code guide
```

### Running notes
- Opens in a current Chrome, Edge or Firefox. No installation.
- Numbers use Latin digits (1234.5) in both languages so they paste into Excel cleanly.
- “Download CSV” writes UTF-8 with a BOM so Arabic opens correctly in Excel.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/app/UIS-Education.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/app/UIS-Education.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
