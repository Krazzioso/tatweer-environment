# Broll · Where should light stop in Liwa?

**Tatweer Edition 2 · Environment · Al Dhafra**

[**Start with Liwa**](https://krazzioso.github.io/tatweer-environment/Liwa.html) · [Watch the 86-second two-lamp film](https://krazzioso.github.io/tatweer-environment/Film.html) · [All exercises](https://krazzioso.github.io/tatweer-environment/)

A Liwa camp operator wants guests to find their way between tents, dining and toilets while the dunes stay dark. With permission, we turned that problem into a simulation. An operator and a lighting reviewer can use it to agree on the area to check and the questions to ask an installer.

[**Signed letter from a Liwa farm owner**](evidence/Broll-Liwa-Farm-Letter.pdf)

On 18 December 2026, a farm owner in Mahdar Shah, Al Dhafra, gave us feedback on lighting access roads without illuminating nearby farmland. He recommended marking the areas to keep dark and comparing lamp angles. You can try both steps below in the fictional camp layout. The readings are simulated.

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

**Why does the grid still show 14.27?** The fixed 0° view is now outside the possible range of −9.8° to −3.8°. Choose **Inspect the 96 locations → Peak spill angle** to see 12.07 lux at −3.8°. Switch back to **±5°**. At −6.8° the path can fall to 13.68 lux and spill can reach 13.23 lux. No aim on the dial passes.

The Liwa model holds lamp output fixed. For the passing −6.8° aim at ±3°, a separate sensitivity check gives **14.2631 × 0.98 ≈ 13.98 lux**, below 14. A 2% loss is hypothetical. Ask how the installer would check both output and aim.

## What Broll adds to a lighting review

A lighting designer tried our one-lamp simulator and suggested checking multiple fixtures and boundary spill. We built a [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html) that asks **which record is worth checking first** when a proposal can fail at the edge.

1. **Can we keep the proposal?** In **1 Proposal**, assume the path labels are correct. With A at 69% and B off, the edge can reach 7.8177 lux as listed or 12.7926 lux reversed. Check the edge to decide whether this proposal meets the 12.5 lux cap.
2. **Can we find a replacement after just one check?** Choose **4 Records → Make both unknown**. Now the rows can be reversed independently. Zero of 10,201 pairs work. Under **E · Edge**, try **As listed**, then **Reversed**. Choose **Make both unknown** and repeat for **P · Path**.

| Record verified | As listed | Reversed |
|---|---|---|
| Edge only | 0 passing pairs | 0 passing pairs |
| Path only | 278 pairs, prefer A at 58% and B off | 278 pairs, prefer B at 58% and A off |

**Ask which lamp gave the 28-lux path reading.** The two lists of 278 have no setting in common. If they shared even one pair, it would also pass with both records unknown. Select **Make both unknown** to confirm zero. Guessing wrong at A 58% with B off can leave just 2.2504 lux on the path. A single shared wiring reversal would make either check sufficient.

[Our source notes](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/SOURCES.md#L27) describe existing aiming and spill checks in DIALux. We did not run DIALux. A prepared worksheet can reproduce the numbers. Broll shows what each answer would let a reviewer do before they request a record. We have no evidence that people decide better with it.

The **film** uses a separate two-lamp example. Choose **2 Setting → Try the film setting → Preferred**. The path lower bound stays at 15.7528 lux. The upper bound at one simulated edge point falls from 11.9686 to 10.7532 lux, a 10.2% drop. Both settings pass.

## What people tried

In [our account of the early trials](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/README.md#L32), two testers prompted clearer verdicts and a drawing. We recruited adults new to lighting for a [four-case comparison](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Comparison.md). Twelve anonymous sessions used both views. Five more starts had no answers. Each completed session contributed four decisions. We cannot verify unique identities.

| Correct responses | Earlier Broll | Prepared worksheet |
|---|---:|---:|
| Decision and reason | 4/24 | 4/24 |
| Decision alone | 9/24 | 13/24 |
| Power-cut case, decision alone | 1/6 | 5/6 |

The whole decision gap came from restart. We [redesigned the screen](https://krazzioso.github.io/tatweer-environment/Evidence.html) with new numbers and side-by-side readings. [Try 98%, then 99%](https://krazzioso.github.io/tatweer-environment/Restart.html). Only restart spill crosses the limit. The redesign awaits a fresh user test.

## What runs and what is simulated

The homepage shows preset comparisons. The exercises recalculate in JavaScript in the browser. These walkthroughs use fictional layouts and illustrative limits. Choosing a camp route changes the discussion prompt. The 8 m lamp calculation uses fixed geometry and no sensor feed.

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

- **Liwa inputs.** Each row of the [preliminary lamp table](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/examples/lighting-tolerance/input.json) gives one bearing and three intensity values in candela. The [model](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Liwa.html#L255-L355) interpolates between the 69 values and accounts for distance and incidence angle. [Source and limitations](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/SOURCES.md#L21-L23).
- **Liwa result.** The entire installation error interval must fit inside the passing range. In this example the [suggested aim](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Liwa.html#L388-L395) is the middle choice on the passing dial. The [inspection grid](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Liwa.html#L483-L526) shows one angle separately. **Installed 0° → Ground · 0 m** leaves 48 of 96 locations outside the extract. Unknown readings cannot establish darkness. The vertical cap applies only to upright receivers.
- **Two lamps.** Each row holds full-output lux from A and B, plus a label order. [The solver](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Guide.html#L195-L237) checks 101 × 101 whole-percent pairs against every remaining order and ±3% output variation. It prefers the pair with the largest clearance to the nearer limit. [The records panel](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Guide.html#L289-L308) compares both possible answers for each unknown row. These readings are invented.
- **Restart.** [The model](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Restart.html#L33-L43) uses a different pair of invented lamp contributions. Both operating states must pass.
- **Pole layout.** Open [the 24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html) and choose **Inspect → Try the 13 m example**. Compare **Lowest light** and **Least even**. At 4.5 m height, the darkest spot brightens as the average rises faster. Uniformity falls from 0.302 to 0.297, below 0.30. With the example’s building filter off, raising both lamps to **5 m** meets four illustrative limits on three sampled grids. [Calculations](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/Layout-checks.md#L15-L36).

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

The operator marks the route and protected edge for a site visit. [Abu Dhabi’s Dark Sky Policy](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/SOURCES.md#L27) gives local context. The limits above belong to these exercises alone. The facilities lead checks adjustability and restart settings. The exercises run in an existing browser. A site assessment still requires staff time, verified lamp records, site criteria, professional modelling and calibrated measurements. No deployment costs, savings, sky brightness changes or wildlife effects were measured. The model cannot certify safety, glare or compliance.
