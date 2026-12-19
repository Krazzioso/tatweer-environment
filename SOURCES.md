# Sources, assumptions and provenance

The examples use small numerical extracts and original calculation code. The source material and interpretations below are sufficient to understand the package without the private research archive. Links to public sources are for attribution and inspection. Neither executable retrieves data from them.

## Soil history

| Input | Public source and what was used |
|---|---|
| S1 · `sahin2002` | Şahin, Anapalı and Hanay (2002), Tables 1–4. Turkish packed-soil experiment with the same nominal total water depth and gypsum dose. The conductivity values come from small cores after treatment. They do not give whole-bed throughput. Terminal exchangeable sodium percentages support a conditional stock calculation. [Primary paper](https://doi.org/10.1079/SUM2002109) |
| S2 · `sahin2003` | Şahin, Öztaş and Anapalı (2003), methods and Tables 1–3. Dissolved gypsum schedules and dry incorporation followed by a whole-column constant-head assay. The times and published pointwise least significant differences are used as reported. Failure to exceed the threshold cannot establish equivalence. [Primary paper](https://doi.org/10.1002/jpln.200321115) |
| S3 · `adeyemo2022` | Adeyemo, Kramer, Levy and Mau (2022), §3 and Fig. 3a. Comparison of reported relative hydraulic conductivity on return to a common feed after different dilution histories. Common inlet chemistry does not establish a matched whole-column internal state or isolate irreversible structure. [Primary paper](https://doi.org/10.1016/j.geoderma.2022.115765) |
| S4 · `yacine2025` | Louadj Yacine, Semar Ahcène and Belghemmaz Salah (2025), Tables 4–5. Retrospective comparison of a last-observed-at-turn baseline with a same-SAR outward value. Nine correlated reported means are used. Uncertainty scales and one initial value differ in Table 6. [Primary paper](https://doi.org/10.37501/soilsa/215241) |
| S6 · `shainberg1981` | Shainberg, Rhoades, Suarez and Prather (1981), Table 3. The relative conductivity of unamended soils after the SAR-20 protocol is referenced to the 0.5 N baseline. The buffered soil provides a null comparison. [Primary paper](https://doi.org/10.2136/sssaj1981.03615995004500020012x) · [USDA scan](https://www.ars.usda.gov/arsuserfiles/20360500/pdf_pubs/P0707.pdf) |
| S7 · `gupta2015` | Gupta, Singh, Verma and Chauhan (2015), Tables 2, 7 and 9. Wheat microplots in Agra. The inputs report irrigation schedules, crop yield and soil extract conductivity. These quantities cannot identify recharge, drainage export or a permeability effect. For the first-season sequence-versus-reverse contrast the tabulated gap is 0.01 t/ha above the printed threshold. The sign of that margin is sensitive to rounding. [Journal issue, article pp. 79–89](https://cssri.res.in/images/stories/pdf/site/pdfs/JSSWQVol7Issue2.pdf) |
| F3 · `i01` | An illustrative balance included in full in the input. With 10 mm inflow, feed concentration changes from 2 to 1.2 kg/m³ and drainage from 3 to 1 mm at a stipulated 5 kg/m³. The calculation isolates the competing terms. It uses assumed values and provides no field evidence. |

The estimated exchangeable sodium difference assumes conserved dry soil mass, common cation exchange capacity and representative equal-mass depth bands. For matched initial and admitted sodium stocks, additional exported sodium equals the reduction in exchangeable sodium minus any increase in all other retained sodium. The included checks use this mass-balance identity and gypsum stoichiometry. The measured closure fields remain null because the studies did not report the required complete set of observations. Total sodium removal and hydraulic service require different measurements. See the [extraction and units notes](examples/soil-history/README.md).

## Lighting tolerance

The source is the **preliminary manufacturer-attributed BEGA 84659K4 photometric distribution**. The pinned three.js r180 archive credits IES Library. The file identifies BEGA and LUMCat. The LM-63-1995 table specifies absolute Type C candela, multiplier 1, one lamp, 68 W input and `TILT=NONE`. The test identifier is blank. Calibration, lab uncertainty and current production equivalence were not established. The separate 84 717 report was excluded after inconsistent off-axis renderings, and no angular value from it is scored. [Pinned original IES](https://raw.githubusercontent.com/mrdoob/three.js/0af9729d0c143a86a1d725d6e2c3ad83301f3f34/examples/ies/02a7562c650498ebb301153dbbf59207.ies) · [Archive attribution](https://github.com/mrdoob/three.js/blob/0af9729d0c143a86a1d725d6e2c3ad83301f3f34/examples/ies/README.md) · [BEGA family manual](https://cdn.bega.com/bega/products/84659K3/current/documents/manuals/de)

The offline package contains only the 69 cells used in the comparison. Their source is a 14,536-byte IES file with Git blob `fcf33147fc956bd4f1144938d445c6f8c47b8398` and SHA-256 `904c25a329a1dd38d00c1c5985ec56aae9cbf43cc45a00e2d48a77de98941925`. The optional source verifier checks that external original separately. The full IES is excluded. The source carries a LUMCat copyright notice, and access through a software archive does not establish redistribution permission for the photometric library. This package assigns no licence to third-party material.

The original Aiming exercise models a single optical centre 8 m above the ground. It rotates yaw only and uses inverse-square decay, receiver incidence and bilinear interpolation over tabulated angles. It covers a synthetic horizontal task sector and two vertical spill receptors. The task minimum, spill limit and ±5° allowance are illustrative. The ordinary method has the same table, geometry, constraints and breakpoint resolution. Both methods agree on the disclosed model. The original exercise assesses spill at two points. The [Liwa extension](Liwa.html) adds S3 at 200°, a continuous band ending at 215°, a choice of ±3° or ±5° aim error and a separate check with all intensities scaled together from 98% to 102%. The 2% variation is a hypothetical sensitivity test. Rounding sensitivity measures printed candela precision, with actual optical and aiming uncertainty unquantified. The calculation omits reflections, obstructions, other lighting and pitch or placement errors. [Geometry and optional verification](examples/lighting-tolerance/README.md)

DIALux documents outdoor placement, aiming, calculation surfaces and obtrusive-light tools. The comparison used the included independent ordinary method. We reviewed DIALux and [ReluxObtrusiveLight documentation](https://www.relux.com/knowledge-hub/knowledge-db/relux-obtrusive-light/vertical-measuring-surface) without running either package. Abu Dhabi's Dark Sky Policy v1.0 covers Al Dhafra and establishes design relevance. The example's numbers do not constitute an approved requirement or evidence of compliance. [DIALux outdoor lighting](https://www.dialux.com/en-GB/outdoor-lighting) · [DMT Dark Sky Policy](https://www.dmt.gov.ae/-/media/Project/DMT/DMT/E-Library/10-24/02/Abu-Dhabi-Dark-Sky-Policy_Version-10_GeoUpdate.pdf)

## Package provenance

The accepted input freeze is `e71e41751f13ac68cfa435efc675931a7b7ee1aa`. The first-work landing page adapts `shared/competition/FIRST_WORK_2026-12-08.md` (frozen blob `e70eae60ebd5b28a9652bab7d5bc172260d00c28`) and incorporates the accepted supplementary lighting finding. Original release and review identifiers are recorded for traceability.

| Example | Accepted result release | Review revision and path |
|---|---|---|
| Soil history | `90e08f12f3c4dee33cfc6a2a4c3c303a5bb09863` | `c2de15af9d84d197ba522dadd44eee54b1e897e0` · `command/reviews/P03-A.md` |
| Lighting tolerance | `cf94ae580105b3dfe9a9189a660670c5d277fef0` | `e71e41751f13ac68cfa435efc675931a7b7ee1aa` · `command/reviews/P04-A.md` |

| Portable path | Frozen source path | Frozen Git blob | Treatment |
|---|---|---|---|
| `examples/soil-history/README.md` | `acc-1/P03-A/checks/README.md` | `bb667118e9676fd1cb4296ea772eab8c2593bd02` | Relocated instructions |
| `examples/soil-history/inputs.json` | `acc-1/P03-A/checks/inputs.json` | `c43c5fed26fcfb91d327cf36c36d25a734c683ea` | Unchanged |
| `examples/soil-history/results.json` | `acc-1/P03-A/checks/results.json` | `d29d584985e0bb0a666ca5fc5eaca01e41adc284` | Unchanged |
| `examples/soil-history/run.cjs` | `acc-1/P03-A/checks/run.cjs` | `6f402ceddea0b5adcda2c52ab2f7280f046ee275` | Unchanged |
| `examples/lighting-tolerance/README.md` | `acc-1/P04-A/checks/README.md` | `7c61f8919b5776b9e361eed1647dfda91674eeab` | Relocated instructions |
| `examples/lighting-tolerance/input.json` | `acc-1/P04-A/checks/input.json` | `0d617fdea87af32f77c50089fa89ce0cb6fc891a` | Unchanged |
| `examples/lighting-tolerance/ordinary.cjs` | `acc-1/P04-A/checks/ordinary.cjs` | `172f66625ac45fdf2c344d796cc0ac2c2fce41ee` | Unchanged |
| `examples/lighting-tolerance/results.json` | `acc-1/P04-A/checks/results.json` | `f24c69fef4d2f986a72c9e47ebd0699a1b529787` | Unchanged |
| `examples/lighting-tolerance/run.cjs` | `acc-1/P04-A/checks/run.cjs` | `4958c1541ebbc90134deb6a65ef4bc98688617d3` | Unchanged |
| `examples/lighting-tolerance/tolerance.cjs` | `acc-1/P04-A/checks/tolerance.cjs` | `def9490adfe3b79b8b4563e3f690ca336084ccd5` | Unchanged |
| `examples/lighting-tolerance/verify-source.cjs` | `acc-1/P04-A/checks/verify-source.cjs` | `17a08c6b54c1934e7d9bd30bf8640fb0b7b087c3` | Unchanged |

All copied JavaScript and JSON files retain their frozen bytes. The two copied README files were adapted for relocation only. [Return to first work](README.md)
