# Broll · Where should light stop in Liwa?

**Team Broll · Tatweer Edition 2 · Environment · Al Dhafra**

A Liwa camp operator wants guests to see the paths between tents, dining and toilets while the dunes stay dark. We built Broll to help the operator and a lighting reviewer decide where to check for spill before anyone moves a lamp.

**At ±5° of aiming error, checking about 61 cm farther rules out all 25 passing aims in the Liwa simulation.** The lamp, path and limits stay the same.

**[Try the two checks](https://krazzioso.github.io/tatweer-environment/)** · [Judges’ guide](JUDGES.md) · [Eight-slide pitch](Broll-Pitch.pdf) · [Signed farm letter](evidence/Broll-Liwa-Farm-Letter.pdf)

## Can the crew fix it by turning the lamp?

Start with the **−5°** plan. Switch off either check on the homepage, then restore both. The example caps vertical spill at **12.5 lux**.

| Points checked | At exactly −5° | Peak with ±5° error |
|---|---:|---:|
| Two original points | 8.66 lux | 11.37 lux |
| Include S3, about 61 cm beyond S1 | 11.37 lux | **14.27 lux** |

In the [Liwa simulator](https://krazzioso.github.io/tatweer-environment/Liwa.html), select **Include S3**. At ±5° the count falls from 25 of 401 to zero. At fixed output, the path and spill limits leave **7.47°** of room, even with a continuously adjustable lamp. The installer needs **10°**.

[Compare two settings](https://krazzioso.github.io/tatweer-environment/Liwa.html?case=output) with S3 included across the whole band and a tighter ±3° tolerance. A reviewer favoured −6.8° over −5° for further investigation. Our replay shows why the installer should also check output. A 2% drop takes the path below its 14 lux minimum. Try **−6.7°**. One dial step raises the minimum from **13.98 to 14.04 lux**, with peak spill still below the cap.

## What changed after people tried Broll?

- **A lighting designer** suggested testing multiple lamps. In the [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html?case=records), the proposal can fail at the edge. If each record’s lamp labels can flip independently, checking the edge alone leaves zero reliable replacements. Ask which lamp gave the 28 lux path reading. Either answer gives **278 whole-percent settings**. The lists share none.
- **A second technical reviewer** asked about spill near vegetation. We added a grid of 96 locations and a continuous boundary check. [Two reviewers described how they would use the update](JUDGES.md#follow-up-on-the-liwa-update) in preliminary reviews and camp planning.
- **A farm owner in Mahdar Shah, Liwa** tried Broll and asked for a clearer view of spill. [See his access road and our response](https://krazzioso.github.io/tatweer-environment/Evidence.html#farm). The chart uses the camp simulation.

[Watch the two-lamp film · 1:23](https://krazzioso.github.io/tatweer-environment/Film.html) · [Existing tools and AI use](Broll-Tools-and-Alternatives.md) · [Abu Dhabi’s 5 m proximity check](JUDGES.md#why-a-5-m-pole-can-still-miss-a-5-m-limit)

## Run offline

Choose **Code → Download ZIP**, extract it and open `index.html` with JavaScript enabled. The exercises run without an account or server. Keep `Broll.mp4` beside `Film.html` for offline playback. The film has English captions and a transcript. [Walkthroughs for all exercises](DEMO.md) · [Run the four Node.js checks](JUDGES.md#run-it-yourself)

## From simulation to a site review

The operator can print a brief for the installer. If the operator requires zero direct spill, Broll puts the decision on **Hold**. A 12.5 lux cap still allows light across the boundary.

Broll runs on an existing device with no software fee. A [site trial](JUDGES.md#what-would-a-real-camp-need) needs staff time, verified fixture records and calibrated readings on the path and beyond its edge. All results here are simulations. The fixed Liwa layout uses preliminary lamp data. The two-lamp, restart and pole exercises use illustrative inputs.

[One-lamp inputs and method](examples/lighting-tolerance/README.md) · [Layout calculations](Layout-checks.md) · [Layout references](Layout-sources.md) · [Sources and attribution](SOURCES.md) · [Licence](LICENSE)

[Milestone 3 snapshot](https://github.com/Krazzioso/tatweer-environment/tree/1f0625ba511cf2291ab1a6399da69fa85eba42a2) · [Check-in 2 history](https://github.com/Krazzioso/tatweer-environment/blob/1f0625ba511cf2291ab1a6399da69fa85eba42a2/README.md#check-in-2--environment-first-work-archived-as-of-9-december) · [Archived soil work](archive/soil-history/README.md)
