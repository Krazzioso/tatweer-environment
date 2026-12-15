# Outdoor lighting | Choosing an angle under installation error

**[Open the live simulator](https://krazzioso.github.io/tatweer-environment/)** · No account or installation required.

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
