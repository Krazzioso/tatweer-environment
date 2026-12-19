# Broll in Liwa

## What already exists

Lighting designers can use [DIALux](https://www.dialux.com/en-GB/outdoor-lighting) to place and aim lights and assess calculation surfaces. [ReluxObtrusiveLight](https://www.relux.com/knowledge-hub/knowledge-db/relux-obtrusive-light/vertical-measuring-surface) supports vertical measuring surfaces. A prepared spreadsheet can reproduce the calculations in our examples. We reviewed the software documentation. We ran a [user comparison with a worksheet](https://github.com/Krazzioso/tatweer-environment/blob/main/Comparison.md), with no head-to-head test against either lighting package.

## What Broll adds

Broll lets an operator and a lighting reviewer test which missing fact would change their next decision. In [Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html), adding one point outside the original span rules out all 25 previously passing aims at ±5° error. A tighter tolerance brings some choices back. If the operator needs zero direct spill, the printable summary puts the decision on hold even when the example cap is met.

The [two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html) separates two questions. Can we keep the proposed setting? If we trust the path record, the edge record settles that. Can we find a replacement when both records are uncertain? Suppose the lamp labels on each row can be reversed independently. Broll checks the consequences of both answers to each question before the reviewer requests a record. Checking the edge alone leaves zero reliable settings either way. Checking the path gives 278 settings per answer. The two lists share none.

This is a way to plan the next check. Our comparison found no advantage for the earlier Broll screen on decisions with correct reasons. The revised screen still needs a user test.

## AI tools

We used OpenAI ChatGPT and Codex to research the problem, develop and review code, run checks, analyse anonymous results and prepare the documentation and pitch. We used Anthropic Claude during early research to explore ideas and challenge assumptions. The exercises run JavaScript with documented inputs in the browser. They need no AI service to calculate light levels or check settings.

[Try Broll](https://krazzioso.github.io/tatweer-environment/) or [inspect the calculations and tests](https://github.com/Krazzioso/tatweer-environment/blob/main/JUDGES.md).
