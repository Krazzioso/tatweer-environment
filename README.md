# Broll · Where should light stop in Liwa?

**Team Broll · Tatweer Edition 2 · Environment · Al Dhafra**

A Liwa camp operator wants guests to find their way between tents, dining and toilets while the dunes stay dark. With permission, we turned that question into a simulation.

**[Try the two checks](https://krazzioso.github.io/tatweer-environment/)** · [Judges’ guide](JUDGES.md) · [Eight-slide pitch](Broll-Pitch.pdf) · [Signed farm letter](evidence/Broll-Liwa-Farm-Letter.pdf)

## Can the crew fix it by turning the lamp?

**At fixed output the crew needs 10° of room. The path and the boundary leave just 7.47°.**

Try the **−5°** plan on the homepage. Switch off either check, then restore both.

- **Three points, exact aim.** Peak spill is 11.37 lux at S3. Pass.
- **Two points, ±5° error.** Peak spill is 11.37 lux at S1. Pass.
- **Three points, ±5° error.** The lamp can land at 0°. S3 receives **14.27 lux** against a 12.5 lux example cap. Fail.

In the [Liwa simulator](https://krazzioso.github.io/tatweer-environment/Liwa.html), start with **Reset → Include S3**. Extending the check about 61 cm beyond S1 cuts passing aims from **25 of 401 to zero**. Compare **As aimed → Peak spill**. The reading changes. The verdict still covers the full error range.

**What would change the decision?** Choose **Whole band → ±3°**. Now 15 aims work. Select **Try -6.8° in the model**. The path clears the 14 lux minimum by 0.26 lux. Under **Check all aim ranges**, a separate 2% output drop erases that margin. Only three aims survive ±2% output variation. Ask how the crew will verify both angle and output.

If the operator needs darkness, select **Challenge the example → I need zero direct spill**. Even a passing lamp can light the boundary. The printable verdict switches to **Hold**.

## What would you ask the installer?

A lighting designer tried our original simulator and asked when to re-aim a lamp or reconsider the layout. Their suggestion to model several lights led to a second question. **If the proposal can fail at the edge, is the edge record the first one you need?**

In the separate [two-lamp example](https://krazzioso.github.io/tatweer-environment/Guide.html), choose **4 Records → Make both unknown**. Each row’s lamp labels could be reversed independently. To find a replacement, ask which lamp gave the 28 lux **path** reading. Checking only the edge leaves zero reliable settings. Either path answer gives **278 whole-percent pairs**, with **none in common**. Pick from the wrong list and the path falls below 12 lux even at 3% extra output. It needs 14.

[Watch the two-lamp film · 1:23](https://krazzioso.github.io/tatweer-environment/Film.html) · [Existing tools, our contribution and AI use](Broll-Tools-and-Alternatives.md)

## Changes since Milestone 3

A second technical reviewer asked about spill near paths and vegetation. We added ground and vertical views across 96 locations and a continuous boundary check over the full aim tolerance. An operator can challenge the assumptions and print a handover for a lighting reviewer.

[Two reviewers described how they would use the update](JUDGES.md#follow-up-on-the-liwa-update) for outdoor lighting reviews and camp planning. In [a comparison of two aims](JUDGES.md#a-reviewer-compares-two-aims), a reviewer favoured −6.8° for further investigation and recommended checks on site. Our replay shows why lamp output matters. A 2% drop takes the path below the minimum.

A farm owner in Mahdar Shah [recommended marking where light should stop](evidence/Broll-Liwa-Farm-Letter.pdf) beside access roads. After trying the updated simulator, he asked for a clearer view of spill. See [his farm road, his feedback and the new comparison](JUDGES.md#local-collaboration). The comparison uses the fictional camp. The film uses a separate fictional waterfront.

[How we used the feedback](https://krazzioso.github.io/tatweer-environment/Evidence.html) · [Try the 5 m building-distance check](JUDGES.md#why-a-5-m-pole-can-still-miss-a-5-m-limit)

## Run offline

Choose **Code → Download ZIP**, extract it and open `index.html` with JavaScript enabled. The exercises run without an account or server. Keep `Broll.mp4` beside `Film.html` for offline playback. The film has English captions and a transcript. [Walkthroughs for all exercises](DEMO.md) · [Run the four Node.js checks](JUDGES.md#run-it-yourself)

## Scope and sources

Choosing a camp route changes the discussion prompt. The fixed geometry places the lamp 8 m high. Its calculation uses a preliminary BEGA-attributed intensity extract. The two-lamp and restart readings are invented. The pole layout uses synthetic lamps. All layouts, limits and tolerances are illustrative.

An operator and reviewer can run Broll on an existing device with no software fee. A site review requires staff time, site access, agreed criteria, verified fixture and control records, professional modelling and calibrated measurements on the route and beyond the protected edge. Broll cannot import or approve a site. Safety, glare, reflections, upward light and compliance need separate assessment. We have no measured costs, savings, changes in sky brightness or wildlife outcomes.

[One-lamp inputs and method](examples/lighting-tolerance/README.md) · [Layout calculations](Layout-checks.md) · [Layout references](Layout-sources.md) · [Sources and attribution](SOURCES.md) · [Licence](LICENSE)

[Milestone 3 snapshot](https://github.com/Krazzioso/tatweer-environment/tree/1f0625ba511cf2291ab1a6399da69fa85eba42a2) · [Check-in 2 history](https://github.com/Krazzioso/tatweer-environment/blob/1f0625ba511cf2291ab1a6399da69fa85eba42a2/README.md#check-in-2--environment-first-work-archived-as-of-9-december) · [Archived soil work](archive/soil-history/README.md)
