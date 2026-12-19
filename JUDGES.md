# Broll · Can the crew fix it by turning the lamp?

**Team Broll · Tatweer Edition 2 · Environment · Al Dhafra**

**[Try both checks](https://krazzioso.github.io/tatweer-environment/)** · [Open the Liwa model](https://krazzioso.github.io/tatweer-environment/Liwa.html) · [Signed farm letter](evidence/Broll-Liwa-Farm-Letter.pdf) · [Eight-slide pitch](Broll-Pitch.pdf)

A Liwa camp operator wants guests to see the paths between tents, dining and toilets while the dunes stay dark. We used that question with permission. In our simulation, an operator and a lighting reviewer must decide whether to accept a proposed **−5°** aim, ask for tighter installation accuracy or reconsider the layout.

[Reviewer’s choice](#a-reviewer-compares-two-aims) · [Feedback and design changes](#how-professional-feedback-changed-broll) · [Farm road](#local-collaboration) · [Which record to request](#what-broll-adds-to-a-lighting-review) · [Data flow](#how-the-files-and-data-fit-together) · [Run the checks](#run-it-yourself)

## Try to make the proposed aim pass

On the homepage, switch off either check, then restore both. Each cell shows the highest vertical spill at the selected points. The example limit is **12.5 lux**.

| Places checked | Installed exactly at −5° | Allow ±5° error, from −10° to 0° |
|---|---:|---:|
| Original points S1 and S2 | 8.66 lux · Pass | 11.37 lux · Pass |
| Add S3, about 61 cm from S1 | 11.37 lux · Pass | **14.27 lux · Fail** |

The two 11.37 readings come from different places. At the planned angle, S3 gets 11.37 lux. At 0°, S1 gets 11.37 and S3 gets **14.27**. The path stays above 14 lux in all four cases. Its lowest value across the full error range is 14.13 lux.

**Why re-aiming alone fails.** At fixed output with S3 included, the installed angles that meet both limits run from about −10.53° to −3.06°. That gives the installer **7.47° of room**. A ±5° tolerance needs **10°**. Even a continuously adjustable aim cannot fit that interval. Changing lamp output or layout would be a different test.

On [Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html), choose **Reset → Include S3**. Passing aims drop from **25 of 401 to zero**. Tap **As aimed**. At −5°, S3 receives 11.37 lux. Tap **Peak spill**. At 0°, S3 receives 14.27 lux. The ±5° verdict stays at Fail in both views. **As aimed** follows the selected aim. **Peak spill** follows the highest supported spill in the selected area. **Installed 0°** stays fixed. **Inspect the 96 locations** uses the same angle. Open **Check all aim ranges** for the limits.

S3 extends the original span. Its distance from S1 belongs to this fictional layout. An operator should mark the boundary they actually want protected before the installer selects an aim.

## Can the installer hold the aim?

Return to the controls. Select **Whole band** with S3 included, then **±3°**. The band now covers 200° to 215°. If it starts at 205°, select **Include S3 · 200°**. Fifteen aims work, but −5° still fails. Open **Check all aim ranges** to see both extremes. Scroll back to the controls and select **Try -6.8° in the model**.

### A reviewer compares two aims

| Nominal aim with ±3° error | Lowest path light | Highest vertical spill |
|---|---:|---:|
| −5° | 15.44 lux at −8° | 13.11 lux at −2° |
| −6.8° | 14.26 lux at −9.8° | 12.07 lux at −3.8° |

**Reviewer’s decision.** In this simulated comparison, a reviewer favoured **−6.8° for further review**. At fixed output, it was the only one of the two that met both limits. Peak spill fell by 1.04 lux, but the path cleared its minimum by just 0.26 lux. The two extremes occur at different angles.

**What to verify on site.** The reviewer saw little room for lower output. They would check the installed angle, lamp output and position of the protected boundary, then measure light at the darkest points on the path and vertical spill along the boundary. We summarised their reasoning anonymously with permission.

**Team Broll’s check.** At −6.8°, a 2% drop in output lowers the path minimum from 14.26 to 13.98 lux, below the 14 lux requirement. Neither aim passes the separate ±2% output test. [See our screenshot](evidence/Team-Liwa-output-check.png) or [repeat the output check](https://krazzioso.github.io/tatweer-environment/Liwa.html?case=output). Select **Try −6.7°**. This is the nearest passing step. It gives a path minimum of **14.0419 lux** and a spill maximum of **12.3695 lux** across ±3° aim and ±2% output. The printable summary records both tests. Select **Return to −6.8°** before the next check.

**Does the fixed view still apply?** Tap **Installed 0°**. S3 reads 14.27 lux, but that angle is outside the new range of −9.8° to −3.8°. Tap **Peak spill** at the top or **Inspect the 96 locations → Peak spill angle** to see 12.07 lux at −3.8°. The path low at that angle is 18.17 lux. The minimum across the range is 14.26 lux at −9.8°.

**What would overturn the pass?** Keep the band at 200° to 215° and the aim at −6.8°. Change one assumption at a time.

1. **Lamp output.** Choose **Check all aim ranges**. The main verdict assumes fixed output. A separate [sensitivity check](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L569-L586) lets all intensities vary together between 98% and 102%. With ±3° aiming error, **3 of 15** fixed-output choices survive both output extremes (−6.7°, −6.6° and −6.5°). The 2% is hypothetical.
2. **Zero direct spill.** Under **Challenge the example**, select **I need zero direct spill**. The verdict and printable summary switch to **Hold**. The lamp meets the example cap, but 12.07 lux still lights the boundary. Discuss shielding, lamp position or operating hours. Restore **Check the proposed boundary**.
3. **Installation error.** Switch back to **±5°**. At −6.8° the path can fall to 13.68 lux and spill can reach 13.23 lux. No aim on the dial passes.

## How professional feedback changed Broll

**When should an installer rethink the layout?** A lighting designer tried our original one-lamp simulator and asked when to adjust the angle, tighten installation tolerances or reconsider the design. The designer also suggested testing multiple fixtures and spill at the boundary. That led to the [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html). In Liwa, going from ±5° to ±3° brings back 15 choices. If the installer cannot achieve ±3°, those choices cannot justify the installation.

**Where could two readings miss spill?** A second technical reviewer examined the original simulator and recommended checking a wider area near the walkway, vegetation and possible habitat. The reviewer also asked us to distinguish light reaching the ground from light escaping upwards.

We added a [96-location inspection grid](https://krazzioso.github.io/tatweer-environment/Liwa.html) and a separate continuous boundary check. Choose **Reset → Inspect the 96 locations → Installed 0° → Ground**. The data support only 48 of the 96 ground readings. The other 48 remain unknown. Neither plane measures upward emission or skyglow.

### Follow-up on the Liwa update

Two reviewers went through the updated Liwa example and gave us permission to summarise their feedback anonymously.

- **Checking spill.** One reviewer said the ground and vertical views made spill easier to see than two readings alone. They valued the checks for aiming error and small changes in lamp output and would use Broll for preliminary outdoor lighting reviews.
- **Planning camp paths.** The other reviewer said the example matched how they plan lighting for paths between tents, dining and toilets while keeping the dunes darker. They would use Broll in early planning discussions to check what happens if the installed angle differs from the plan.

[Read the reviewer’s decision](#a-reviewer-compares-two-aims) or [try the model](https://krazzioso.github.io/tatweer-environment/Liwa.html). The lamp calculation uses a fixed, fictional layout.

### Local collaboration

**A farm road after dark.** A farm owner in Mahdar Shah, Liwa, described the dirt track his workers use at night for irrigation and equipment checks. He said one lamp leaves long stretches dark, slowing work and making the route feel unsafe for workers and drivers.

<a href="evidence/Farm-access-road.jpg"><img src="evidence/Farm-access-road.jpg" width="260" alt="A lamp lights part of a dirt track beside a palm and fence. The track continues towards the dunes."></a>

*The owner’s [photo of the access road](evidence/Farm-access-road.jpg), shared with permission. The lighting observations are his.*

**After trying the updated simulator**, he favoured directing light along the track while keeping the dunes and distant edges darker. He found it easy to compare lamp angles and said he would consider using Broll for a project on the farm. He asked for a clearer view of spill and more terrain options.

The [signed letter](evidence/Broll-Liwa-Farm-Letter.pdf) documents his earlier advice on 18 December to mark where light should stop and compare lamp angles. The reading copy adds dark backing behind the original white signature and date. The owner approved the separate follow-up summary above.

#### Seeing the spill in the camp example

In response, we plotted the planned and peak spill at S3 on one scale. Both values come from the **fictional camp**. We have no light measurements from the farm.

![Simulated spill at S3 is 11.37 lux as aimed and 14.27 lux at the peak, above the example cap of 12.5 lux.](evidence/S3-spill.svg)

Try [Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html) → **Reset → Include S3 → As aimed → Peak spill**. With ±5° installation error, a lamp aimed at −5° can land at 0°. The plan passes at −5° but fails the full tolerance check. The model does not yet let users change the terrain.

## What Broll adds to a lighting review

In the [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html), the problem shows up at the edge. **Which record should we check first?** The answer depends on what the crew needs to decide. Both dimmers use whole percentages. Each lamp can deliver 3% more or less light than requested.

1. **Can we keep the proposal?** In **1 Proposal**, assume the path labels are correct. With A at 69% and B off, the edge can reach 7.8177 lux as listed or 12.7926 lux reversed. Check the edge to decide whether this proposal meets the 12.5 lux cap.
2. **Can we find a replacement after just one check?** Open [4 Records](https://krazzioso.github.io/tatweer-environment/Guide.html?case=records) with both rows unknown. Either row’s lamp labels can be reversed independently. No single pair out of 10,201 covers every possibility. The crew can select a new pair after learning the answer. Under **E · Edge**, try **As listed**, then **Reversed**. Choose **Make both unknown** and repeat for **P · Path**.

| Record verified | As listed | Reversed |
|---|---|---|
| Edge only | 0 passing pairs | 0 passing pairs |
| Path only | 278 pairs, prefer A at 58% and B off | 278 pairs, prefer B at 58% and A off |

**Ask which lamp gave the 28-lux path reading.** The two lists of 278 whole-percent pairs have no setting in common. If they shared even one pair, it would also pass with both records unknown. Select **Make both unknown** to confirm zero. Open **Could either list work if we guessed wrong?** If you choose any of the 278 settings for the wrong path order, the path will be too dim. Even with both lamps at +3% output, the path gets at most **11.4536 lux** against a **14 lux minimum**. The [independent check](verify-guide.cjs) tests every setting in both lists.

**Could a finer dimmer save a wrong guess?** The exact ceiling rises, but the wrong path still fails. Here is a check using the table in **Records, assumptions & calculation**.

At the highest allowed outputs, a pair chosen after checking only the path must keep **both possible edge readings** within 12.5 lux. Their sum is at most 25. For the same outputs, adding both possible path readings multiplies that sum by (28 + 4) ÷ (11 + 18). That gives at most **25 × 32 ÷ 29 ≈ 27.59 lux**. Two passes would need 28. The intended path order already passes, so the other must fail, even between dial steps. Less light cannot rescue it.

**When would the question change?** If one wiring swap reverses both rows together, checking either record resolves both. Confirm how the records were made before choosing which one to request.

Broll compares what each answer would let the reviewer do **before anyone requests a record**. The edge record can settle the original proposal when the path is known. Starting with both rows uncertain, the path record reveals a replacement. [How this fits alongside lighting software and worksheets](Broll-Tools-and-Alternatives.md)

The [83-second film](https://krazzioso.github.io/tatweer-environment/Film.html) uses a fictional waterfront, separate from the camp. It uses the same two-lamp inputs as the Guide. For the 10.2% comparison, the path labels are known and the edge order stays unknown. Start at A 56% and B 14%, then try A 58% and B off. Choose **2 Setting → Try the film setting → Preferred**. The path lower bound stays at 15.7528 lux. The upper bound at one simulated edge point falls from 11.9686 to 10.7532 lux, a 10.2% drop. Both settings pass for either edge order. The percentage describes light at that point. It gives no estimate of energy savings.

## Why a 5 m pole can still miss a 5 m limit

In the separate [24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html), select **Inspect → Try the 13 m example → 5 m**. Raising the lamps from 4.5 m to 5 m solves the example’s uniformity problem. Now choose **Criteria → Add 5 m check**.

The optional check models the [Abu Dhabi Dark Sky Policy’s proximity provision](Layout-sources.md). If buildings start at the two ends of the route, two poles centred 13 m apart each sit **(24 − 13) ÷ 2 = 5.5 m** from the nearest building. Raising them changes the lighting. It cannot shorten that horizontal distance.

A reviewer must confirm the building footprints, site classification and applicable requirements. This exercise does not assess colour temperature, shielding, motion controls or curfew.

## What runs and what is simulated

The map and homepage illustrations show the scenario. The homepage switches between precomputed results. The exercises recalculate in JavaScript in the browser. These walkthroughs use fictional layouts and illustrative limits. Choosing a camp route changes the discussion prompt. The 8 m lamp calculation uses fixed geometry and no sensor feed. The printed summary records the operator’s objection if one is selected. The code runs locally and sends no answers to a server.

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
    L["As aimed, peak spill or fixed angle"] --> M
```

- **Liwa inputs.** Each row of the [preliminary lamp table](https://github.com/Krazzioso/tatweer-environment/blob/main/examples/lighting-tolerance/input.json) gives one bearing and three intensity values in candela. The [model](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L361-L460) interpolates between the 69 values and accounts for distance and incidence angle. [Source and limitations](https://github.com/Krazzioso/tatweer-environment/blob/main/SOURCES.md#lighting-tolerance).
- **Liwa result.** The entire installation error interval must fit inside the passing range. In this example the [suggested aim](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L498-L507) is the middle choice on the passing dial. The [inspection grid](https://github.com/Krazzioso/tatweer-environment/blob/main/Liwa.html#L610-L704) shows one angle separately. **Installed 0° → Ground · 0 m** leaves 48 of 96 locations outside the extract. Unknown readings cannot establish darkness. The vertical cap applies only to upright receivers.
- **Two lamps.** Each row holds full-output lux from A and B, plus a label order. [The solver](https://github.com/Krazzioso/tatweer-environment/blob/main/Guide.html#L195-L237) checks 101 × 101 whole-percent pairs against every remaining order and ±3% output variation. It prefers the pair with the largest clearance to the nearer limit. [The records panel](https://github.com/Krazzioso/tatweer-environment/blob/main/Guide.html#L289-L327) compares both possible answers and checks the brightest path under the opposite labels. These readings are invented.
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

Expect 81,002 boundary checks, 10,201 dimmer pairs, 61 restart commands and 120 layout and grid checks respectively. The Guide script independently enumerates the lamp settings and the highest possible path reading with reversed path labels. Use **4 Records** above to check the interface itself.

## What would a real camp need?

[Abu Dhabi’s Dark Sky Policy](https://www.dmt.gov.ae/-/media/Project/DMT/DMT/E-Library/10-24/02/Abu-Dhabi-Dark-Sky-Policy_Version-10_GeoUpdate.pdf) covers Al Dhafra. The limits in Broll belong to the exercises alone.

- **Operator.** Mark the route guests actually walk, the first area that should stay dark and the hours when both matter. Use the printable summary to brief the facilities lead. A missing route, a fixed lamp or a need for zero spill puts the example on hold.
- **Facilities lead and lighting reviewer.** Verify which lamp produced each reading, the available aim adjustment and the restart settings. Agree on site criteria and model the actual layout. Measure the route and both sides of the proposed boundary with calibrated instruments, including background readings. Compare normal operation with restart.
- **Cost and benefit.** The browser exercise has no software fee or server requirement on an existing device. A camp operator would budget for staff time, site access, professional review, instruments and any physical changes. The immediate benefit is a specific request the crew can investigate before changing lights. For guests and the surrounding desert, the intended outcome is a lit walk with less stray light.

A field trial would compare the darkest point along the route and the highest vertical reading beyond it before and after any change, under comparable conditions. We have no measured deployment costs, savings, sky brightness changes or wildlife effects. The model cannot certify safety, glare or compliance.
