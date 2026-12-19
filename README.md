# Broll · Where should light stop in Liwa?

**Team Broll · Tatweer Edition 2 · Environment · Al Dhafra**

**[Judges’ walkthrough](JUDGES.md)** · [Start with Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html) · [Watch the two-lamp film · 1:26](https://krazzioso.github.io/tatweer-environment/Film.html)

[Eight-slide pitch](Broll-Pitch.pdf) · [Existing tools, our contribution and AI use](Broll-Tools-and-Alternatives.md) · [Signed farm letter](evidence/Broll-Liwa-Farm-Letter.pdf)

A Liwa camp operator wants guests to find their way between tents, dining and toilets while keeping the dunes dark. We used that scenario with permission. Broll helps an operator and lighting reviewer decide where to check for spill and what to ask the installer before choosing an aim.

**Start with the camp.** The film uses a separate fictional waterfront to show how two lamps interact. The [farm letter](evidence/Broll-Liwa-Farm-Letter.pdf) records local feedback on access roads. All three raise the same question. Where should useful light stop?

## Would two readings be enough?

Choose **[Start with Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html) → Reset → Include S3**. The lamp stays put. S3 lies about 61 cm from S1, outside the original span. At ±5° installation error, adding S3 rules out all **25** previously passing aims. At an installed angle of 0°, S3 receives **14.27 lux** against a 12.5 lux example limit.

With S3 included, choose **Whole band → ±3° → Try -6.8° in the model**. Peak spill falls to 12.07 lux. Under **Challenge the example**, require zero direct spill. Both the verdict and printable summary switch to **Hold**. Meeting the cap still allows light where the operator wants none.

## Would a 5 m pole pass the 5 m check?

Abu Dhabi’s [Dark Sky Policy](Layout-sources.md) includes a distance from the building limits. In the [24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html), choose **Inspect → Try the 13 m example → 5 m**. Raising the lamps meets the four example lighting limits. Now choose **Criteria → Add 5 m check**. Assuming buildings at both ends, each pole is still 5.5 m from the nearest building. The crew would have to check the footprint and reconsider the positions.

## Which record would you request first?

In the [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html), a proposal can fail at the edge. For a replacement, choose **4 Records → Make both unknown**. The labels can flip independently on each row. Checking only the edge leaves no reliable setting. Checking the path first gives **278 choices per answer, with none in common**. The preferred lamp switches. A prepared worksheet can reproduce the numbers.

## Changes since Milestone 3

A lighting designer tried our original one-lamp simulator and asked when to re-aim a lamp, tighten installation tolerances or rethink the layout. The designer suggested checking multiple lamps and spill at the boundary. We built the two-lamp exercise so a reviewer can test both lamps together and see which record to check first.

A second technical reviewer pointed out that two readings can miss spill elsewhere. They suggested a wider grid of ground and vertical readings near the path and vegetation. In the [Liwa exercise](https://krazzioso.github.io/tatweer-environment/Liwa.html), choose **Inspect the 96 locations** to examine one installed angle or **Whole band** to check the selected area across the full error range.

[How we used the feedback](https://krazzioso.github.io/tatweer-environment/Evidence.html) · [Earlier worksheet comparison and limitations](Comparison.md)

## Run offline

Choose **Code → Download ZIP**, extract it and open `index.html` with JavaScript enabled. The exercises run without an account or server. Keep `Broll.mp4` beside `Film.html` for offline playback. The film has English captions and a transcript. [Walkthroughs for all exercises](DEMO.md) · [Run the four Node.js checks](JUDGES.md#run-it-yourself)

## Scope and sources

Choosing a camp route changes the discussion prompt. The fixed geometry places the lamp 8 m high. Its calculation uses a preliminary BEGA-attributed intensity extract. The two-lamp and restart readings are invented. The pole layout uses synthetic lamps. All layouts, limits and tolerances are illustrative.

An operator and reviewer can run Broll on an existing device with no software fee. A site review requires staff time, site access, agreed criteria, verified fixture and control records, professional modelling and calibrated measurements on the route and beyond the protected edge. Broll cannot import or approve a site. Safety, glare, reflections, upward light and compliance need separate assessment. We have no measured costs, savings, changes in sky brightness or wildlife outcomes.

[One-lamp inputs and method](examples/lighting-tolerance/README.md) · [Layout calculations](Layout-checks.md) · [Layout references](Layout-sources.md) · [Sources and attribution](SOURCES.md) · [Licence](LICENSE)

[Milestone 3 snapshot](https://github.com/Krazzioso/tatweer-environment/tree/1f0625ba511cf2291ab1a6399da69fa85eba42a2) · [Check-in 2 history](https://github.com/Krazzioso/tatweer-environment/blob/1f0625ba511cf2291ab1a6399da69fa85eba42a2/README.md#check-in-2--environment-first-work-archived-as-of-9-december) · [Archived soil work](archive/soil-history/README.md)
