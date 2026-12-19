# Broll in Liwa

## Which record is worth requesting?

The crew has time to check one record. The proposed setting can fail at the edge of the lit area. Should the crew check the edge first?

In [Broll’s two-lamp exercise](https://krazzioso.github.io/tatweer-environment/Guide.html?case=records), the answer depends on the decision.

| Decision | Useful record | Reason |
|---|---|---|
| Keep the proposal when the path record is trusted | Edge | Reversing the edge labels changes the proposal from pass to fail. |
| Find a replacement when either row can be reversed independently | Path | Both possible answers leave 278 settings each. Checking the edge alone leaves zero either way. |

Broll evaluates both answers before the crew requests a record. The two sets of 278 settings share none. A single shared wiring swap would change the decision, because checking either row would resolve both. [Check the assumptions and arithmetic](JUDGES.md#what-broll-adds-to-a-lighting-review)

## Where Broll fits

[DIALux](https://www.dialux.com/en-GB/outdoor-lighting) supports outdoor layouts, aiming and calculation surfaces. [ReluxObtrusiveLight](https://www.relux.com/knowledge-hub/knowledge-db/relux-obtrusive-light/vertical-measuring-surface) supports vertical measuring surfaces. We compared their published features. A prepared worksheet can reproduce Broll’s arithmetic.

Broll gives the operator and lighting reviewer a short exercise before a site study. In [Liwa](https://krazzioso.github.io/tatweer-environment/Liwa.html), they can move the boundary of the check, try a different aiming tolerance and print the resulting question for the installer. Choosing zero direct spill puts the example on hold even if the numerical cap is met.

## AI tools

We used OpenAI ChatGPT and Codex to research the problem, develop and review code, run checks, analyse results and prepare the documentation and pitch. We used Anthropic Claude during early research to explore ideas and challenge assumptions. The exercises run JavaScript with documented inputs in the browser. They need no AI service to calculate light levels or check settings.

[Try Broll](https://krazzioso.github.io/tatweer-environment/) or [inspect the calculations and tests](https://github.com/Krazzioso/tatweer-environment/blob/main/JUDGES.md).
