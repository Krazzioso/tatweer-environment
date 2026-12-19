# Show a decision in under a minute

[Open the two-lamp simulator](https://krazzioso.github.io/tatweer-environment/Guide.html) · [Watch the 86-second demo](https://krazzioso.github.io/tatweer-environment/Film.html) · [Download English captions](Broll-EN.srt)

## You can check one record. Which one?

1. In **1 Proposal**, the edge exceeds its limit if the two lamp labels there were reversed. The path record is assumed correct for the first three steps.
2. In **2 Setting**, choose **Try the film setting** and then **Preferred**. The lower bound at the path point stays at 15.7528 lx. The upper bound at the edge point falls from 11.9686 to 10.7532 lx.
3. In **4 Records**, both rows can now be wrong independently. Leave the path unknown. Set the edge to **As listed**, then **Reversed**. Neither answer makes a single setting work for all remaining orders.
4. Press **Make both unknown**. Leave the edge unknown. Try each path order. Each gives 278 passing pairs out of 10,201. The preferred lamp switches. In this example the path record is worth requesting first, even though the original failure was at the edge.

The inputs are fictional contributions in lux. A and B each have 101 whole-percent commands. The model checks a minimum of 14 lx at one path point and a maximum of 12.5 lx at one edge point, allowing ±3% relative variation around each requested output. It ranks feasible pairs by their smaller clearance from those two limits. Expand **Records, assumptions & calculation** to see the inputs and tie rules. The unrounded calculations use integers in units of 0.0001 lx.

## Which part of the desert stays dark?

[Open the Liwa exercise](https://krazzioso.github.io/tatweer-environment/Liwa.html). Pick a walk. The sketch changes the question for the operator. A separate fictional 8 m lamp is used for the calculation.

1. At ±5°, try **Whole band** with a 205° start bearing. There are 25 selectable aims. The band extends to 215°.
2. Choose **Include S3 · 200°**. The protected band now reaches about 61 cm farther at its 7 m inner radius. No selectable aim works. This is a change in the area protected. The original band did not include the extra point.
3. Try **±3°**. There are 15 choices. The original −5° aim still fails. Try −6.8°. A real installer would have to establish whether the tighter tolerance is achievable.
4. Reset, then open **Inspect the 96 locations** and choose **Ground**. At a 0° installed angle, 48 of the 96 ground positions lack supporting data. Unknown values cannot count as darkness. The separate upright readings use another plane.

The direct-light calculation and grid use preliminary fixture data. Neither represents measured camp conditions. A reviewer can record a missing route, fixed lamp or other mismatch and hold the decision. The summary stays on the device unless the reviewer copies or prints it.

## Can the night setting survive a restart?

[Open the restart exercise](https://krazzioso.github.io/tatweer-environment/Restart.html). The 55% night command stays fixed. At 98% restart the edge maximum is 12.4156 lx. At 99% it reaches 12.5423 lx and breaches the 12.5 lx cap. At 45% the path falls below its minimum. This is a separate set of lamp contributions. The previous user test used different cases.

## The original one-lamp test

**[Open the live simulator](https://krazzioso.github.io/tatweer-environment/Aiming.html)** · No account or installation required.

Start at 0° with ±5° error. Check why the chosen angle passes but the installation can fail. Select −5°, then switch the installation error to ±7° without changing the angle. Use **Ordinary worksheet** to compare the same inputs and results in a table.

For offline use, download [Aiming.html](Aiming.html) using the GitHub download button and open it in a desktop browser with JavaScript enabled. The calculation runs offline. The source link requires internet access.

This synthetic exercise models one light beside a path. The path needs at least 14 lx across the modelled ground sector. Two spill sample points each allow at most 12.5 lx. Try the angle buttons and change the installation error.

| Chosen angle | Allowed error | Installed range | Result |
| --- | --- | --- | --- |
| 0° | ±5° | −5° to +5° | The chosen angle alone works. At +5° one spill point exceeds the limit. |
| −9° | ±5° | −14° to −4° | At −14° part of the path is too dim. |
| −5° | ±5° | −10° to 0° | Every angle in this range passes both checks. |
| −5° | ±7° | −12° to +2° | This fails. No alternative angle can fit the entire 14° window within the roughly 12.47° acceptable interval. |

The acceptable installed range is approximately −10.5255° to +1.9436°. With ±5° installation error the available choices at tenth-degree resolution include 25 settings running from −5.5° to −3.1°. The task minimum limits the low end and spill at S1 limits the high end. At ±7°, no setting works. Both calculation methods agreed on the pass or fail decision at all 401 choices spaced 0.1° apart from −20° to +20° for each tolerance. This is a software check, separate from the user feedback.

See the [geometry, data and reproduction steps](https://github.com/Krazzioso/tatweer-environment/tree/485b571e91f5c3805ae09ab7f89458a4e944d3a8/examples/lighting-tolerance). The model uses preliminary BEGA-attributed photometry, direct light and yaw only. It omits reflections and obstructions. All thresholds and installation errors are illustrative. These outputs do not establish site compliance, ecological benefit or the amount of light reaching a real waterfront.
