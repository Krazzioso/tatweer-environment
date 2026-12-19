# Broll · Where should light stop in Liwa?

**Team Broll · Tatweer Edition 2 · Environment · Al Dhafra**

**[Judges’ walkthrough](JUDGES.md)** · [Start with Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html) · [Watch the two-lamp film · 1:26](https://krazzioso.github.io/tatweer-environment/Film.html)

[Eight-slide pitch](Broll-Pitch.pdf) · [Existing tools, our contribution and AI use](Broll-Tools-and-Alternatives.md) · [Signed farm letter](evidence/Broll-Liwa-Farm-Letter.pdf)

A Liwa camp operator wants guests to find their way between tents, dining and toilets while keeping the dunes dark. We used that scenario with permission. Broll helps an operator and lighting reviewer decide where to check for spill and what to ask the installer before choosing an aim.

A farm owner in Mahdar Shah, Al Dhafra, recommended marking where spill should stop beside access roads and comparing lamp angles. Try both steps in the fictional camp exercise.

## Would two readings be enough?

In the **[one-lamp simulation](https://krazzioso.github.io/tatweer-environment/Liwa.html)**, choose **Reset → Include S3**. The lamp stays put. S3 lies outside the span from S1 to S2, about 61 cm from S1. Adding that simulated observation point rules out all 25 previously passing aims at ±5° installation error. To see why, choose **Inspect the 96 locations → Installed 0°**. The third reading reaches **14.27 lux** against a 12.5 lux example cap. Keep S3 included. Choose **Whole band → ±3° → Try -6.8° in the model**. At the same ±3° tolerance, changing the aim from −5° to −6.8° cuts peak spill from 13.11 to 12.07 lux. The path minimum falls from 15.44 to 14.26 lux.

**Is 12.07 lux dark enough?** Under **Challenge the example**, choose **I need zero direct spill**. The verdict and printable summary switch to **Hold**. The lamp still meets the example cap, but the cap allows light where the operator wants none.

## Which record would you request first?

A lighting designer’s feedback about multiple fixtures and boundary spill helped shape the [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html). It opens on a different proposal, A 69% and B off, which can fail if the edge labels are reversed. Use **2 Setting → Try the film setting → Preferred** to replay the [homepage](https://krazzioso.github.io/tatweer-environment/) comparison.

To find a replacement, go to **4 Records → Make both unknown**. Each row can have its labels reversed independently. Try either edge answer alone. Neither leaves a reliable setting. Reset both rows to unknown and try either path answer alone. Each gives **278 settings**, with **none in common**. Watch the preferred lamp switch. A prepared worksheet can reproduce this result.

The [24 m walk](https://krazzioso.github.io/tatweer-environment/Layout.html) opens at 14 m spacing. Choose **Inspect → Try the 13 m example** to see how the darkest spot can brighten while the path becomes less even. The [original aiming exercise and worksheet](https://krazzioso.github.io/tatweer-environment/Aiming.html) let you compare a single lamp by hand.

## Changes since Milestone 3

We added the Liwa boundary test, a two-lamp record check and a pole layout comparison. [Two early testers](https://github.com/Krazzioso/tatweer-environment/blob/011a80a656969b26f8df6bcd9b212c96e21b51d4/README.md#L32) prompted clearer verdicts and a drawing.

We recruited adults new to lighting to compare an earlier Broll screen with a prepared worksheet across four fictional cases. In 12 completed anonymous sessions, each view scored 4/24 for a correct decision and reason. Five more starts had no answers. On decisions alone the worksheet led 13/24 to 9/24. In the power-cut case the worksheet led 5/6 to 1/6. The other three cases totalled 8/18 in each view. The [redesigned restart exercise](https://krazzioso.github.io/tatweer-environment/Restart.html) shows night and restart together with new numbers. It awaits a fresh user test.

[Results and limits](Comparison.md) · [What we changed](https://krazzioso.github.io/tatweer-environment/Evidence.html)

## Run offline

Choose **Code → Download ZIP**, extract it and open `index.html` with JavaScript enabled. The exercises run without an account or server. Keep `Broll.mp4` beside `Film.html` for offline playback. The film has English captions and a transcript. [Walkthroughs for all exercises](DEMO.md) · [Run the four Node.js checks](JUDGES.md#run-it-yourself)

## Scope and sources

Choosing a camp route changes the discussion prompt. The fixed geometry places the lamp 8 m high. Its calculation uses a preliminary BEGA-attributed intensity extract. The two-lamp and restart readings are invented. The pole layout uses synthetic lamps. All layouts, limits and tolerances are illustrative.

An operator and reviewer can run Broll on an existing device with no software fee. A site review requires staff time, site access, agreed criteria, verified fixture and control records, professional modelling and calibrated measurements on the route and beyond the protected edge. Broll cannot import or approve a site. Safety, glare, reflections, upward light and compliance need separate assessment. We have no measured costs, savings, changes in sky brightness or wildlife outcomes.

[One-lamp inputs and method](examples/lighting-tolerance/README.md) · [Layout calculations](Layout-checks.md) · [Layout references](Layout-sources.md) · [Sources and attribution](SOURCES.md) · [Licence](LICENSE)

[Milestone 3 snapshot](https://github.com/Krazzioso/tatweer-environment/tree/1f0625ba511cf2291ab1a6399da69fa85eba42a2) · [Earlier check-in and soil investigation](https://github.com/Krazzioso/tatweer-environment/blob/1f0625ba511cf2291ab1a6399da69fa85eba42a2/README.md#check-in-2--environment-first-work-archived-as-of-9-december)
