# Broll · Where should light stop in Liwa?

**Tatweer Edition 2 · Environment · Al Dhafra**

[**Start with Liwa**](https://krazzioso.github.io/tatweer-environment/Liwa.html) · [Watch the 86-second two-lamp film](https://krazzioso.github.io/tatweer-environment/Film.html) · [All exercises](https://krazzioso.github.io/tatweer-environment/)

[Eight-slide pitch](Broll-Pitch.pdf) · [Existing tools and AI disclosure](Broll-Tools-and-Alternatives.md) · [All walkthroughs](DEMO.md)

A Liwa camp operator wants guests to find their way between tents, dining and toilets while the dunes stay dark. With permission, we turned that problem into a simulation. An operator and a lighting reviewer can use it to agree on the area to check and the questions to ask an installer.

[**Signed letter from a Liwa farm owner**](evidence/Broll-Liwa-Farm-Letter.pdf)

On 18 December 2026, a farm owner in Mahdar Shah, Al Dhafra, gave us feedback on lighting access roads without illuminating nearby farmland. He recommended marking the areas to keep dark and comparing lamp angles. You can try both steps below in the fictional camp layout. The readings are simulated. The letter confirms feedback. The signature and signing date were white on white, so this reading copy places dark backgrounds behind the original marks.

## Two points pass. A third fails.

On the [Liwa page](https://krazzioso.github.io/tatweer-environment/Liwa.html), choose **Reset → Include S3**. The lamp stays put. Checking one more point cuts the number of acceptable aims from **25 of 401 to zero**. These are possible aims in 0.1° steps.

Choose **Inspect the 96 locations → Installed 0°**. A lamp aimed at −5° with ±5° installation error could end up at 0°. These are vertical readings at that same installed angle.

| Simulated location | Light received | Example limit of 12.5 lux |
|---|---:|---|
| S1 | 11.37 lux | Pass |
| S2 | 5.07 lux | Pass |
| S3, about 61 cm from S1 | **14.27 lux** | **Fail** |

**Mark the area to protect before choosing an aim.** S3 extends the check beyond the original span. The 61 cm is the separation of two points in this example. It gives no general setback rule.

## Can the installer hold the aim?

Return to the controls. Select **Whole band** with S3 included, then **±3°**. The band now covers 200° to 215°. If it starts at 205°, select **Include S3 · 200°**. Fifteen aims work, but −5° still fails. Open **Check all aim ranges** to see both extremes. Scroll back to the controls and select **Try -6.8° in the model**.

| Nominal aim with ±3° error | Lowest path light | Highest vertical spill |
|---|---:|---:|
| −5° | 15.44 lux at −8° | 13.11 lux at −2° |
| −6.8° | 14.26 lux at −9.8° | 12.07 lux at −3.8° |

Re-aiming reduces peak direct spill by **1.04 lux** at the same tolerance. The path loses **1.18 lux** and clears its minimum by just **0.26 lux**. The two extremes occur at different angles.

**Why does the grid still show 14.27?** The fixed 0° view is outside the new range of −9.8° to −3.8°. Choose **Inspect the 96 locations → Peak spill angle** to see 12.07 lux at −3.8°. The path reading at that instant differs from the minimum over the whole range.

**What would overturn the pass?** Keep the band at 200° to 215° and the aim at −6.8°. Change one assumption at a time.

1. **Lamp output.** Choose **Check all aim ranges**. The main verdict assumes fixed output. A separate [sensitivity check](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L468-L485) lets all intensities vary together between 98% and 102%. The path minimum can fall to **13.98 lux** (14.2631 × 0.98). Just **3 of 15** aims survive both output extremes at ±3° error. Step up once to −6.7° to try one, then return to −6.8°. The 2% is hypothetical.
2. **Zero direct spill.** Under **Challenge the example**, select **I need zero direct spill**. The verdict and printable summary switch to **Hold**. The lamp meets the example cap, but 12.07 lux still lights the boundary. Discuss shielding, lamp position or operating hours. Restore **Check the proposed boundary**.
3. **Installation error.** Switch back to **±5°**. At −6.8° the path can fall to 13.68 lux and spill can reach 13.23 lux. No aim on the dial passes.

## Why a 5 m pole can still miss a 5 m limit

In the separate [24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html), select **Inspect → Try the 13 m example → 5 m**. Raising the lamps from 4.5 m to 5 m solves the example’s uniformity problem. Now choose **Criteria → Add 5 m check**.

The optional check models the [Abu Dhabi Dark Sky Policy’s proximity provision](Layout-sources.md). If buildings start at the two ends of the route, two poles centred 13 m apart each sit **(24 − 13) ÷ 2 = 5.5 m** from the nearest building. Raising them changes the lighting. It cannot shorten that horizontal distance.

A reviewer must confirm the building footprints, site classification and applicable requirements. This exercise does not assess colour temperature, shielding, motion controls or curfew.

## What Broll adds to a lighting review

A lighting designer tried our one-lamp simulator and suggested checking multiple fixtures and boundary spill. We built a [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html) that asks **which record is worth checking first** when a proposal can fail at the edge.

1. **Can we keep the proposal?** In **1 Proposal**, assume the path labels are correct. With A at 69% and B off, the edge can reach 7.8177 lux as listed or 12.7926 lux reversed. Check the edge to decide whether this proposal meets the 12.5 lux cap.
2. **Can we find a replacement after just one check?** Choose **4 Records → Make both unknown**. Now the rows can be reversed independently. Zero of 10,201 pairs work. Under **E · Edge**, try **As listed**, then **Reversed**. Choose **Make both unknown** and repeat for **P · Path**.

| Record verified | As listed | Reversed |
|---|---|---|
| Edge only | 0 passing pairs | 0 passing pairs |
| Path only | 278 pairs, prefer A at 58% and B off | 278 pairs, prefer B at 58% and A off |

**Ask which lamp gave the 28-lux path reading.** The two lists of 278 have no setting in common. If they shared even one pair, it would also pass with both records unknown. Select **Make both unknown** to confirm zero. Guessing wrong at A 58% with B off can leave just 2.2504 lux on the path. A single shared wiring reversal would make either check sufficient.

[Existing lighting tools](Broll-Tools-and-Alternatives.md) already support aiming and spill analysis. A prepared worksheet can reproduce these numbers. Broll compares what each possible answer would let the reviewer do **before anyone requests a record**. Here the edge record can settle the original proposal. The path record reveals a replacement when both labels are uncertain. We have no evidence of faster or better decisions.

The **film** uses a fictional waterfront, separate from the camp. It uses the same two-lamp inputs as the Guide. For the 10.2% comparison, the path labels are known and the edge order stays unknown. Start at A 56% and B 14%, then try A 58% and B off. Choose **2 Setting → Try the film setting → Preferred**. The path lower bound stays at 15.7528 lux. The upper bound at one simulated edge point falls from 11.9686 to 10.7532 lux, a 10.2% drop. Both settings pass for either edge order. The percentage describes light at that point. It gives no estimate of energy savings.

## How professional feedback changed Broll

**When should an installer rethink the layout?** A lighting designer tried our original one-lamp simulator and asked when to adjust the angle, tighten installation tolerances or reconsider the design. The designer also suggested testing multiple fixtures and spill at the boundary. That led to the [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html). In Liwa, going from ±5° to ±3° brings back 15 choices. If the installer cannot achieve ±3°, those choices cannot justify the installation.

**Where could two readings miss spill?** A second technical reviewer examined the original simulator and recommended checking a wider area near the walkway, vegetation and possible habitat. The reviewer also asked us to distinguish light reaching the ground from light escaping upwards.

We added a [96-location inspection grid](https://krazzioso.github.io/tatweer-environment/Liwa.html) and a separate continuous boundary check. Choose **Reset → Inspect the 96 locations → Installed 0° → Ground**. The data support only 48 of the 96 ground readings. The other 48 remain unknown. Neither plane measures upward emission or skyglow.

These are anonymous summaries of feedback on the original simulator. [Review the changes](https://krazzioso.github.io/tatweer-environment/Evidence.html) or [check the earlier worksheet comparison and limitations](Comparison.md).

## What runs and what is simulated

The map and homepage illustrations show the scenario. The homepage uses preset comparisons. The exercises recalculate in JavaScript in the browser. These walkthroughs use fictional layouts and illustrative limits. Choosing a camp route changes the discussion prompt. The 8 m lamp calculation uses fixed geometry and no sensor feed. The printed summary records the operator’s objection if one is selected. The code runs locally and sends no answers to a server.

### How the files and data fit together

Each exercise contains its own data and code. The homepage links to these four decisions, the [original worksheet](https://krazzioso.github.io/tatweer-environment/Aiming.html), the film and the evidence.

```mermaid
flowchart TD
    H["index.html"] --> L["Liwa.html"]
    H --> T["Guide.html"]
    H --> R["Restart.html"]
    H --> P["Layout.html"]
    L --> B["Choose a boundary"]
    T --> C["Compare record checks"]
    R --> D["Test two states"]
    P --> E["Compare three grids"]
```

Inside `Liwa.html` the angle calculation decides which settings pass. The inspection grid lets you check a particular angle independently.

```mermaid
flowchart TD
    A["23 rows of lamp intensities"] --> C["Direct light by angle"]
    B["Lamp height and receiver geometry"] --> C
    C --> D["Path minimum"]
    C --> E["Peak vertical spill"]
    F["Points or band"] --> E
    D --> G["Installed angles meeting both limits"]
    E --> G
    G --> H["Narrow the range at each end"]
    I["Aim tolerance"] --> H
    H --> J["Filter 401 dial settings"]
    J --> K["Show verdict and passing aims"]
    C --> M["16 × 6 inspection grid"]
    L["Fixed or peak angle"] --> M
```

- **Liwa inputs.** Each row of the [preliminary lamp table](https://github.com/Krazzioso/tatweer-environment/blob/main/examples/lighting-tolerance/input.json) gives one bearing and three intensity values in candela. The [model](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L262-L361) interpolates between the 69 values and accounts for distance and incidence angle. [Source and limitations](https://github.com/Krazzioso/tatweer-environment/blob/main/SOURCES.md#lighting-tolerance).
- **Liwa result.** The entire installation error interval must fit inside the passing range. In this example the [suggested aim](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L397-L406) is the middle choice on the passing dial. The [inspection grid](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L509-L553) shows one angle separately. **Installed 0° → Ground · 0 m** leaves 48 of 96 locations outside the extract. Unknown readings cannot establish darkness. The vertical cap applies only to upright receivers.
- **Two lamps.** Each row holds full-output lux from A and B, plus a label order. [The solver](https://github.com/Krazzioso/tatweer-environment/blob/main/Guide.html#L195-L237) checks 101 × 101 whole-percent pairs against every remaining order and ±3% output variation. It prefers the pair with the largest clearance to the nearer limit. [The records panel](https://github.com/Krazzioso/tatweer-environment/blob/main/Guide.html#L289-L308) compares both possible answers for each unknown row. These readings are invented.
- **Restart.** [The model](https://github.com/Krazzioso/tatweer-environment/blob/main/Restart.html#L33-L43) uses a different pair of invented lamp contributions. Both operating states must pass.
- **Pole layout.** Open [the 24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html) and choose **Inspect → Try the 13 m example**. Compare **Lowest light** and **Least even**. At 4.5 m height, the darkest spot brightens as the average rises faster. Uniformity falls from 0.302 to 0.297, below 0.30. With the example’s building filter off, raising both lamps to **5 m** meets four illustrative limits on three sampled grids. [Calculations](https://github.com/Krazzioso/tatweer-environment/blob/main/Layout-checks.md#L15-L36).

## Run it yourself

[Download the repository](https://github.com/Krazzioso/tatweer-environment) via **Code → Download ZIP**. Extract it and open `index.html` in a current browser with JavaScript enabled. Keep `Broll.mp4` beside `Film.html` for offline playback. No account or server is required.

For the optional software checks, run these commands from the extracted root. We used Node.js 24.24.0 with no additional packages.

```sh
node verify-liwa.cjs --baseline Aiming.html
node verify-guide.cjs
node verify-restart.cjs
node verify-layout.cjs
```

Expect 81,002 boundary checks, 10,201 dimmer pairs, 61 restart commands and 120 layout and grid checks respectively. The Guide script checks a separate enumeration of the lamp settings. Use **4 Records** above to check the interface itself.

## What would a real camp need?

[Abu Dhabi’s Dark Sky Policy](https://www.dmt.gov.ae/-/media/Project/DMT/DMT/E-Library/10-24/02/Abu-Dhabi-Dark-Sky-Policy_Version-10_GeoUpdate.pdf) covers Al Dhafra. The limits in Broll belong to the exercises alone.

- **Operator.** Mark the route guests actually walk, the first area that should stay dark and the hours when both matter. Use the printable summary to brief the facilities lead. A missing route, a fixed lamp or a need for zero spill puts the example on hold.
- **Facilities lead and lighting reviewer.** Verify which lamp produced each reading, the available aim adjustment and the restart settings. Agree on site criteria and model the actual layout. Measure the route and both sides of the proposed boundary with calibrated instruments, including background readings. Compare normal operation with restart.
- **Cost and benefit.** The browser exercise has no software fee or server requirement on an existing device. A camp operator would budget for staff time, site access, professional review, instruments and any physical changes. The immediate benefit is a specific request the crew can investigate before changing lights. For guests and the surrounding desert, the intended outcome is a lit walk with less stray light.

A field trial would compare the darkest point along the route and the highest vertical reading beyond it before and after any change, under comparable conditions. We have no measured deployment costs, savings, sky brightness changes or wildlife effects. The model cannot certify safety, glare or compliance.
