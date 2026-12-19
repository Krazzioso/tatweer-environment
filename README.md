# Broll · Where should the light stop?

**Team Broll · Tatweer Edition 2 · Environment · Al Dhafra**

**[Try the simulator](https://krazzioso.github.io/tatweer-environment/)** · [Watch the 86-second film](https://krazzioso.github.io/tatweer-environment/Film.html) · [Reproduce the demo](DEMO.md) · [See the evidence](https://krazzioso.github.io/tatweer-environment/Evidence.html)

At a Liwa desert camp, guests need to see the walk between their tents, the dining area and the toilets. The operator also wants the dunes beyond the walk to stay dark. Where should the light stop, and what would make a proposed setting unacceptable?

Broll lets an operator and a lighting reviewer explore that question before commissioning a site study. Each exercise shows a condition that changes the decision, such as a wider boundary, a start-up setting or a lamp record with reversed labels. The examples are fictional and run in a browser.

## Try this first

Open [the two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html). The proposed pair can fail at the edge. Imagine either record could have its lamp labels reversed and you can request just one corrected record. **Which would you ask for?**

In **4 Records**, try fixing the edge row while the path remains unknown. Either answer still leaves zero pairs that meet both limits in every remaining case. Select **Make both unknown** and try fixing just the path. Either answer gives **278 choices**, and the preferred lamp changes with the answer. A reviewer now has a specific reason to request the path record first.

In **2 Setting**, compare the film preset with **Preferred**. With the path record as listed, the edge record uncertain and ±3% output variation, Broll checks all 10,201 whole-percent pairs.

| Night setting | Path lower bound | Edge upper bound |
|---|---:|---:|
| A 56%, B 14% | 15.7528 lx | 11.9686 lx |
| A 58%, B off | 15.7528 lx | 10.7532 lx |

The **10.2% reduction** applies to the upper bound at one simulated edge point. It says nothing about energy use, overall light pollution or wildlife. The model ranks choices by the smaller margin to the two limits. A worksheet can reproduce the calculations.

## Changes since Milestone 3

- **Professional feedback.** A lighting designer tried an earlier Broll exercise and asked when to re-aim a fixture, tighten the installation tolerance or rethink the design. His feedback on multiple fixtures and boundary spill helped shape the two-lamp exercise.
- **Local use.** A Liwa operator described night walks and the surrounding dunes. The [camp exercise](https://krazzioso.github.io/tatweer-environment/Liwa.html) asks where darkness should start. In a separate synthetic model, widening the protected band by about 61 cm at its inner radius removes all 25 selectable aims at ±5°. The camp sketch is illustrative. The route changes the question. The lamp geometry stays fixed.
- **Spatial coverage.** The camp exercise also compares upright and ground readings at 96 locations and marks missing data as unknown. It keeps upward light and sky brightness outside the calculation.
- **Pole layout.** Open [the 24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html) and choose **Inspect → Try the 13 m example**. Compare **Lowest light** and **Least even**. The darkest spot gets brighter, yet the layout fails because the average rises faster. Raise the lamps from 4.5 to 5 m to meet all four illustrative limits on three grids without moving the poles. The extra output test assumes the two lamps drift together. Eye exposure and selected reference checks leave glare and site compliance unresolved.
- **Real-user trials.** Two early testers highlighted confusing terms and the need for a drawing. We simplified the verdicts and illustrated the later model. We also recruited adults with no lighting experience for a separate four-case comparison. In 12 complete anonymous sessions the earlier Broll view and prepared worksheet each scored **4/24** for decision plus reason. On decisions alone the worksheet led **13/24 to 9/24**. [Read all counts and limitations](Comparison.md).
- **Restart redesign.** The weakest Broll case involved a power cut. The [new exercise](https://krazzioso.github.io/tatweer-environment/Restart.html) keeps night and restart readings together. Compare 98% and 99%. A fresh user test is still needed.

The original [one-lamp simulator](https://krazzioso.github.io/tatweer-environment/Aiming.html) remains available with its ordinary worksheet. Try 0°, then −5°, then change the tolerance to ±7°. [Milestone 3 snapshot](https://github.com/Krazzioso/tatweer-environment/tree/1f0625ba511cf2291ab1a6399da69fa85eba42a2) · [Earlier check-in and soil investigation](https://github.com/Krazzioso/tatweer-environment/blob/1f0625ba511cf2291ab1a6399da69fa85eba42a2/README.md#check-in-2--environment-first-work-archived-as-of-9-december)

## A practical first use

The operator marks a guest route and the first place they want to keep dark while the route is lit. The facilities lead checks what is adjustable and what happens after a power cut. The lighting reviewer uses the exercises to show which missing record or condition could change the decision, then requests the real data.

The exercises require an existing browser and no account or new equipment. A real assessment still needs staff time, site access, verified fixture and control records, professional modelling and calibrated field measurements. We have no measured savings or deployment costs. Broll cannot import or approve a real site. Check background light, obstructions, spill beyond the boundary and light on both horizontal and vertical surfaces. Upward emission, reflected light, skyglow, glare and ecological effects require separate evidence.

## Run and verify

Download the repository, unzip the files and open **index.html** in a browser with JavaScript enabled. Each exercise also runs as a standalone HTML file. The film page uses **Broll.mp4** in the same directory. English captions are on screen and the [transcript](https://krazzioso.github.io/tatweer-environment/Film.html) is available below the player.

With Node.js installed, run these checks at the repository root.

```sh
node verify-guide.cjs
node verify-restart.cjs
node verify-liwa.cjs --baseline Aiming.html
node verify-layout.cjs
```

The checks enumerate the two-lamp choices, compare restart readings across output extremes, and test the boundary and grid against the original aiming model. The layout checks also reconstruct the light levels and test uniformity for pairs of installation errors. [Layout calculations](Layout-checks.md) · [Layout references](Layout-sources.md). These checks verify software behaviour. [One-lamp geometry and calculations](examples/lighting-tolerance/README.md) · [Sources and attribution](SOURCES.md) · [Licence](LICENSE)

The one-lamp and Liwa exercises use the same preliminary BEGA-attributed photometric extract. The label and restart exercises use invented readings. The pole layout uses a synthetic light distribution. All layouts, criteria and tolerances are illustrative.
