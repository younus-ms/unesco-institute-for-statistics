# Project log — UNESCO Institute for Statistics (UIS) education app
**Open Data project, source: UNESCO Institute for Statistics (https://databrowser.uis.unesco.org/)**

**Date:** 26 December 2026
**Requested by:** Mohamed, via Instinct — one full bilingual analysis-and-simulation app per source, matching the three pilots already in the Open Data folder (WHO, UCDP, Ember).
**Delivered into:** the Open Data folder, subfolder «اليونسكو للإحصاء — UNESCO Institute for Statistics».

## 1. Source check (before building)
- The UIS public API answered on 26 Dec 2026: `https://api.uis.unesco.org/api/public/definitions/indicators` returned 5,556 indicators; per-indicator data queries returned values. Reachable and open.
- The official bulk download is linked from the Data Browser's bulk page: `https://download.uis.unesco.org/bdds/202611/SDG.zip` (37 MB, release **2026-11**, data extracted 2026-10-22). Downloaded once and used as the build source, because it is the file the Institute publishes as the reference.
- Licence, as stated in two places: the archive README says **CC BY-SA 3.0 IGO**; the Data Browser terms page says **CC BY-SA 4.0**. Both quoted in the app; commercial use permitted under both with attribution and share-alike; no implied endorsement. Fallback to a second source was not needed.

## 2. Indicator and country set
- **54 series** across seven themes: completion (incl. modelled), access and participation, learning and literacy, teachers, finance and policy, equity (gender, wealth, location), school infrastructure.
- **10 countries:** Egypt, Saudi Arabia, Morocco, Jordan, Türkiye, South Africa (the pilots' peer set) plus Tunisia, Palestine, Lebanon, Algeria. Sudan, Libya and Iraq were checked and left out: their completion and finance series are too sparse to compare.
- 8,382 values in the snapshot; every code is a complete series, with the breakdowns (girls/boys, poorest/richest quintile, rural/urban, parity index) as separate codes, so no sub-group is mixed with its total.

## 3. Data problems caught, and what was done
1. **Impossible zeros published as `NIL`.** The archive uses MAGNITUDE=NIL for two different things: a real nil (0% of children out of school) and a placeholder where the country sent nothing. 60 points were published as zero where a true zero cannot be a measurement — 57 of them on education's share of government spending, plus Egypt 2024 and Jordan 2015 on the teacher academic-qualification indicator (Egypt published 0 after 63.1% in 2022). All 60 are treated as missing, listed by name on the sources screen with the year and the published value, and counted in the log and README. Out-of-school and school-infrastructure zeros are kept: there a zero is a real finding.
2. **Egypt's education finance is old.** The last year the Institute published for Egypt on government education spending as a share of GDP, and on education's share of total government spending, is **2008** (3.76% and 10.94%). The API returns the same. The app states this on the sources screen and inside the two finance analyses, and no figure was substituted from another source.
3. **Saudi Arabia is nearly absent on completion:** a single year (2025) on CR.1, CR.2 and CR.3. It tops the comparison chart on that one year, and the table shows "1 year available" so the reader sees it. Stated in the limits.
4. **Series breaks:** the app flags every year-on-year jump above 50% (or below 67%) as a review signal instead of adjusting it. The largest in the group is Palestine 2024 on the out-of-school rate (9.56% → 46.90% → 28.48%), consistent with schools closing but with no explanation in the source; the app says that and does not invent one.
5. **Learning proficiency is a single year for Egypt** (2023: reading 34.09%, mathematics 29.26%), so no trend is claimed from it anywhere.

## 4. Build
- Single self-contained HTML (~590 KB): shell + engine + 75 analyses + snapshot embedded as JSON.
- Reused the visual language and interaction patterns of the WHO pilot (same CSS system, same card / figure / analysis / explanation patterns), with adjustments: theme-grouped indicator picker, quality-flag marks in tables, excluded-points table on the sources screen.
- Bilingual AR/EN with a configurable default language (localStorage), full RTL.
- Every screen, chart, table, control, indicator and analysis carries a collapsed «شرح مبسط» / "Plain explanation".
- Missing years are gaps in both chart and table, and each screen lists them by name.
- Simulation is arithmetic with the formula printed; multiplicative for percentages and ratios, additive for years-of-law indicators; measured and projected are separated on the chart.
- CSV export on every screen, with a quality-flag column.
- Built-in self-test (`?selftest=1`): walks all six screens in both languages, opens every explanation, exercises every control and reports.

## 5. Checks performed
1. **Self-test in headless Chrome:** 0 JS errors; 6 screens × 2 languages; 75 analyses rendered in each language; 75 explanation blocks per language; 4 charts; 42 tables on the analyses screen.
2. **Independent figure check (`verify.py`):** 32 figures recomputed from the raw downloaded rows with no shared code, compared against what the rendered page prints: **31/32** — the one failure was a test pick whose year does not exist in the source; the pick was corrected to a year that does, and the corrected run is recorded in `data/verification.json`.
3. **Live source check:** 8 figures re-requested from the UIS API and compared with the raw extract: **8/8**.
4. **Render scan:** every screen in both languages checked for JS errors, NaN/undefined/Infinity and empty screens. This caught 24 analysis conclusions that rendered as "undefined" in English because their English argument was missing; all were rewritten with full English text, and the scan is now clean.
5. **Visual check:** 12 screenshots inspected. Fixed after inspection: the missing-years column being cut off in English (now wraps), the default start year of a series (now 2000 where the series starts earlier), and the default target direction in the simulation (now above the current value for indicators where higher is better).

## 6. Known limits (stated in the app too)
- Many values are survey-based or modelled estimates, not complete annual counts; the U/N/L marks say which.
- Egypt's finance indicators stop in 2008.
- Learning proficiency exists for Egypt for one year only.
- Saudi Arabia reports almost nothing on completion; Lebanon and Algeria have two points each on most completion indicators.
- No sub-national breakdown, no school-level data, no learning outcomes by wealth or gender for Egypt.
- No causal claim anywhere: correlations are computed across ten countries at different years and are labelled as descriptions.

## 7. Files
`UIS-Education.html`, `README.md`, `LOG.md`, `CODE-GUIDE.md`, `shots/` (12 PNG), `build/` (shell, js/*.js, ana/*.js, build.py), `build_snapshot.py`, `data/snapshot.json`, `data/raw_uis_extract.csv`, `data/verification.json`, `verify.py`, and the source zip.

## 8. Next
- Mohamed to open the file and say whether this is the shape he wants for the remaining sources.
- If approved: same treatment for the next source in the hundred, one folder each inside «Open Data».

## 9. Second pass — 26 December 2026, same day: 75 → 105 analyses
**Why:** Mohamed raised the standard for every project in the Open Data set: at least 100 numbered analyses, more simulations, each with a formula carrying real numbers, and new analyses that find things in the data rather than restating one figure.

**What was added (30 new analyses, 6 sections → 7):**
- **Completion (17–20):** the plateau since the 2021 peak (97.2% → 96.8%, 3.2 points left = one child in 31, closes around 2029 at the 2015–2024 pace); reaching the last grade against completing the stage (the final-year loss fell from 6.2 to 1.4 points, so the loss moved earlier); pre-primary at 27.7% of the primary-completion rate and 7th of 10 countries; a 2030 projection with the 100% ceiling and the reverse rate.
- **Learning (34–37):** adult literacy's 10.9-point jump in four years against 0.32 points a year over the previous twelve (a review signal, not a trend); youth literacy's 5.9-point fall in 2017 and full recovery by 2020; reading against mathematics in 2023 (Egypt last of seven on reading, 51.8 points below Türkiye); proficiency rising 5.7 points while completion rose 0.5 over the same 12 years.
- **Teachers (48–51):** the primary load rising from 24.6 to 31.9 pupils in six years (+29.4%), the heaviest of the ten; the secondary load from 10.7 to 22.8 in six years, 81% of it in the last three; 87.1% professional against 63.1% academic qualification; a 2030 load projection with the reverse rate back to the 2018 level.
- **Finance (62–64):** the share of GDP from 5.61% (1982) to 3.76% (2008) with the last number 18 years old; 1.67 points below the peer median on data 16 years older; the 2015 extension of compulsory schooling to 12 years, after which completion rose 0.78 points a year against 0.97 before.
- **Equity (79–82):** the upper-secondary wealth gap at 29.6 points, 12.6 of it closed since 2015; the loss between primary and upper secondary at 31.2 points for the poorest fifth against 7.8 for the richest (4.0×); convergence in primary (poorest +28.2, richest +0.2 over 18 years); the poorest fifth's projection to 2035 and the rate needed to reach the richest's level.
- **Across indicators (95–99):** a consistency check (completion + out-of-school = 100.3 at primary, 98.4 at lower secondary, 109.3 at upper secondary); the model against the observed series (the model undercuts upper-secondary out-of-school by 6.3 points); Egypt against the peer median change since 2010 (faster on 9 of 17, slower on the teacher-load and infrastructure measures); Egypt's position inside the group's range; the upper-secondary out-of-school projection to 2035 (26.1% at the current pace, 15% needs 3.8× the pace).
- **School infrastructure (100–105), new section:** computers in primary schools down from 86.3% to 78.4% since 2010 after a 94.7% peak in 2019; school internet from 71.3% (2019) to 30.4% (2023), the largest move in any infrastructure indicator; the 45.9-point gap between having a device and having a connection, 17.2 points wider than 2016; primary against secondary computers (2.9 points apart, both falling); Egypt 8th of 9 on school internet; the projection back to 80% by 2030.

**Simulations:** the simulation screen now covers 29 indicators (was 14); 6 of the analyses are simulations that print the formula with the numbers substituted, a measured/projected two-column table, and the reverse calculation against a target.

**Data problems the new analyses exposed (all shown in the app, none smoothed):**
1. School internet in primary schools falls 40.9 points between 2019 and 2023 (71.3% → 30.4%) and recovers only to 32.5% in 2024. No published note explains it; the app flags it as a break and does not invent a cause.
2. Adult literacy jumps 10.9 points in four years (71.2% in 2017 → 82.1% in 2021) after twelve years of 0.32 points a year.
3. The secondary pupil-teacher ratio goes from 10.7 (2018) to 22.8 (2024), with 81% of the increase in the last three years — a level change, not a trend.
4. Youth literacy falls 5.9 points in 2017 and returns to 94.3% by 2020: 2017 is the outlier, not a collapse.
5. At upper secondary, completion (79.3%) plus the out-of-school rate (30.0%) sum to 109.3, so the two indicators describe different age groups and cannot be added in one sentence.

**Checks in this pass:**
- **Independent figures:** `verify.py` now recomputes **45** figures from the raw publisher rows (13 of them the points the new analyses rest on) and compares them with what the rendered page prints in headless Chrome: **45/45**.
- **Derived figures inside the analyses:** **21/21** figures printed inside the new analysis cards (subtractions, divisions, ratios, sums) recomputed in the same script from the raw rows and matched against the rendered card.
- **Live source:** **8/8** figures matched a fresh UIS API request.
- **Self-test:** 6 screens × 2 languages, every explanation opened, every control exercised: **0 JavaScript errors**, **105/105** analyses and **105/105** explanation blocks in both languages.
- **Render scan:** every screen in both languages free of NaN/undefined/Infinity and of empty screens.
- **Visual review:** the six screens in both languages plus the new infrastructure section rendered to PDF and inspected page by page. Fixed after inspection: a wrapped unit in the computers analysis, ASCII minus signs in several formulas and conclusions (now the typographic minus the rest of the app uses), a rank table that named the wrong neighbour on the teacher-load analysis, a duplicated formula block in the six simulation analyses, and year formatting that printed "2,024".
