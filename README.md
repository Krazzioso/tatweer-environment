# Outdoor lighting in Al Dhafra | Team Broll

**Milestone 3 · Environment track · 15 December 2026**

**[Open the live simulator](https://krazzioso.github.io/tatweer-environment/)** · [Try four settings and see the results](DEMO.md) · [Offline copy](Aiming.html) · [Calculation and data](examples/lighting-tolerance/README.md)

A light can be aimed correctly on paper and still spill too much light beyond a path after installation. Choose an angle for one fixture and check every possible installed angle within a stated tolerance. The simulator explains which requirement rules out a setting and when no choice works.

We selected the outdoor lighting example from Check-in 2 for this working prototype. The proposed use is planning lighting near an Al Dhafra waterfront path. The layout, light limits and installation errors are synthetic. We have no field measurements or evidence of ecological benefit at a real site.

---

# Check-in 2 | Environment first work (archived as of 9 December)

Khalifa Nasser and Mansoor Eisa · Grade 12, ATS Bani Yas · Personal student project  
Tatweer Hackathon Edition 2 · Environment track · Liwa and wider Al Dhafra · 9 December 2026 UAE

This package contains two completed computational examples. The soil-history investigation is our original first-work record. The outdoor-lighting comparison is supplementary. **The final MVP task and intended user are unresolved.** Neither example is a local field validation, a tested product or evidence that the real-person milestone has been met.

## Original first work · Soil treatment history

We asked whether the order of an existing water or gypsum allocation affects soil permeability, and whether that effect establishes an advantage over ordinary treatment. Published nonlocal laboratory experiments show that treatment history can change measured hydraulic conductivity.

In a published gypsum experiment, conductivity at hour 24 was 0.094 cm/hour with the whole dose incorporated before leaching, 0.110 with equal dissolved doses and 0.119 with decreasing dissolved doses. The gap between the two dissolved schedules was 0.009 cm/hour, below the reported 1% least significant difference of 0.016. The difference between those schedules stayed below the reported threshold at every measurement time. A smaller real difference remains possible. [Şahin, Öztaş and Anapalı, 2003, Table 3](https://doi.org/10.1002/jpln.200321115)

In a separate equal-budget study, increasing water pulses left an estimated 3.71 g less sodium on exchange sites than equal pulses, conditional on the reported geometry, representative depth means and unchanged exchange capacity. Another 3.71 g in pore water, solids or other retained pools would cancel that apparent export advantage. The available measurements leave extra total sodium export over competent conventional treatment unresolved. A different claim, such as delivering a specified water volume sooner or at lower head, would require its own whole-profile service comparison. [Şahin, Anapalı and Hanay, 2002, Tables 1–4](https://doi.org/10.1079/SUM2002109)

[Soil example instructions](examples/soil-history/README.md) · [Soil inputs](examples/soil-history/inputs.json) · [Soil results](examples/soil-history/results.json)

## Supplementary work · Outdoor-lighting aiming tolerance

We asked which nominal aim angles keep a synthetic task area lit and limit direct spill at two specified points when installation aim varies. The model uses one preliminary manufacturer-attributed BEGA 84659K4 photometric extract. With a 14 lx task minimum, 12.5 lx spill cap and illustrative ±5° yaw allowance, only the −5° setting passed throughout the allowance among the five tested. The model’s acceptable nominal band is approximately −5.53° to −3.06°, or −5.5° to −3.1° rounded inward to tenths.

An equally informed ordinary calculation returned the same limits and decisions. The example establishes no measured practitioner time or error benefit, local compliance or environmental saving. The limits apply to the disclosed direct-light geometry, with no actual site, background light or measured aiming-error distribution supplied.

[Lighting example instructions](examples/lighting-tolerance/README.md) · [Lighting inputs](examples/lighting-tolerance/input.json) · [Lighting results](examples/lighting-tolerance/results.json)

## Run both examples

With Node.js available, run these commands from the root of this folder. Both use the bundled input and recorded results. They require no additional packages, network access or private archive access.

```sh
node examples/soil-history/run.cjs --verify
node examples/lighting-tolerance/run.cjs --verify
```

[Public sources, assumptions and provenance](SOURCES.md)
