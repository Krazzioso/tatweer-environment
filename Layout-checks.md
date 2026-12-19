# Calculation and verification record

Broll pole layout · 19 December 2026 UAE · [Model](Layout.html) · [Test program](verify-layout.cjs) · [Source basis](Layout-sources.md)

## Reproduce

From the root of a downloaded copy of this repository, use a current Node.js runtime. The first command needs no packages. The optional second check needs a locally resolvable Playwright package and installed Chrome. Both read the adjacent HTML. No server or external photometry is needed.

```sh
node verify-layout.cjs
node verify-layout.cjs --browser
```

**Reproduced on 19 December.** The checks ran in Node.js and Chrome 158. The browser used four emulated viewports. These checks used simulated screen sizes and lighting conditions.

## A brighter low point can still fail

Use **Inspect → Try the 13 m example**. The guest limits are unchanged. Set s = 13 m, h = 4.5 m, Φ = 1,950 lm per lamp, nominal yaw −10°, each error independently in [−10°, +10°], upright spill at y = 4 m, and no building filter. This is a deliberately selected challenge. It gives no estimate of the frequency of such cases in the field.

### Two installations on the 0.5 m grid

| A / B yaw errors | Headings relative to transverse | Low point station, y (m) | Maintained minimum (lx) | Maintained mean (lx) | U₀ | Initial spill (lx) |
|---|---|---|---:|---:|---:|---:|
| −10° / −10° | −20° / −20° | 12, −1 | 4.090032 | 13.551312 | 0.301818 | 11.830599 |
| +10° / +10° | 0° / 0° | 0, +1 (one tie) | 4.137407 | 13.920856 | 0.297209 | 12.217740 |

The low point brightens by 1.16% while the mean increases by 2.73%. Uniformity falls through the illustrative 0.30 floor. Both states clear the other three limits. Testing just the darkest installation would accept a layout whose allowed set includes a failing installation. The fixed-pair check establishes this reversal on all three grids. On the shifted grid the actual minimum occurs at a mixed pair, 4.114955 lx versus 4.118018 lx for both errors −10°. The page labels its two witness buttons for the main grid and recomputes the controlling pairs after a change.

### Which change works in this example?

Only the listed inputs vary. Bounds use the continuous independent yaw intervals at sampled positions. The mean, minimum and spill columns use the 0.5 m grid. The final decision checks all four rows separately on each of the three grids.

| h (m) | Error | Mean lx | Minimum lx | Peak lx | U₀ main | U₀ shifted | U₀ fine | Decision |
|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 4.5 | ±10° | 13.55131 | 4.09003 | 12.21774 | 0.297209 | 0.297073 | 0.296527 | U₀ misses all |
| 5.0 | ±10° | 12.14836 | 4.29639 | 11.99598 | 0.345611 | 0.345472 | 0.344905 | All meet |
| 4.5 | ±9° | 13.57679 | 4.15172 | 12.21359 | 0.299931 | 0.299794 | 0.299242 | U₀ misses all |
| 4.5 | ±8° | 13.60157 | 4.18820 | 12.20781 | 0.302653 | 0.302515 | 0.301957 | All meet |
| 5.0 | ±8° | 12.19544 | 4.37077 | 11.98536 | 0.351820 | 0.351679 | 0.351100 | All meet |

**Why equal increases in output cannot fix uniformity.** For a common positive multiplier g with fixed geometry, orientation, errors, loss factor and a proportional linear response, every direct reading and weighted mean is multiplied by g, as is the spill peak. Within a single state, min(gE)/mean(gE) = min(E)/mean(E). Therefore the worst U₀ over those states is unchanged. Lumens can change an absolute lux decision but equal scaling cannot repair the offending ratio. At zero output there is no ratio. The argument gives no necessary redesign and makes no prediction for different per-lamp gains, nonlinear optics, ambient additions or altered geometry. It also cannot change the proximity of a pole to a building.

**Attempts to break the alternatives.**

- The 5 m height succeeds at 1,950 lm. Raising further to 5.5 m gives a better main-grid U₀ of 0.39113 but only 10.93730 lx mean. All grids miss the mean. At exactly 5 m, reducing output to 1,920 lm lowers that mean to 11.96146 lx. Verify head height, allowed mounting options and actual output.
- At 4.5 m, ±9° almost looks like 0.30. All three grids reject it before rounding. At ±8° the failing +10° pair has been excluded as an assumption. Actual alignment, instrument uncertainty and repeatability must justify that exclusion.
- **Two centimetres lower.** Retain ±8° and put both heads at 4.48 m. U₀ becomes 0.300641, 0.300503 and 0.299947. Only the fine grid detects the failure. The separate readout uses an actual fine solve at the off-step height. It leaves the selected trial unchanged.
- **Two centimetres farther out per pole.** In the separate 14 m example at h = 5 m, nominal yaw 0°, both errors −14° and 2,010 × 0.99 = 1,989.9 lm per lamp, the physical midpoint at y = −1 receives a modeled 4.015677 lx. At 14.04 m it falls to 3.984302 lx. The main and fine grids contain the midpoint. The shifted grid misses it, giving 4.006022 lx at its own lowest sample. The position filter still clears. The discrete search was conditional on exact dimensions.
- At s = 13 m, activating the end-wall filter gives 5.5 m plan offset. Both height alternatives then miss that hypothetical location check. Confirm the building footprints before drawing a site conclusion.

### Regression coverage

The suite checks all six height/error combinations offered by Inspect, both same-sign endpoint pairs at each setting and three grids. This gives 36 direct fixed-state comparisons using fresh polar rays and independent quadrature, plus 72 scaled cases at 10, 1,000, 2,000 and 20,000 lm. It checks the two fixed poses as well as the worst bounds. The 120 layout/grid checks include 18 new interactive cases and 12 additional cases covering 4.48 m, 5.5 m, 14 m and 14.04 m. The 132,000 controller checks remain a separate enumeration.

We also reproduced both 13 m ratios and the 14 m placement example separately. Restoring the original advice that spacing or optics had to change caused the regression test to fail. Setting the light loss factor to 1 caused the independent numerical test to fail. Both checks pass with the distributed files.

The DOM substitute exercises reversible case changes, plots and markers, near-threshold values, restoration of custom inputs and profiles, stale searches, input errors, zero, objections, selection and print wiring. It verifies the shared note contains the limits and relevant caveats. It does not render, operate a device or print. The browser option adds case buttons, keyboard focus, target size, touch, copy selection, print visibility and overflow checks to the four existing viewport runs.

## Test scene and units

The route is finite, level and empty. Station runs from 0 to 24 m. Internally x = station − 12 and y spans −1 to +1 m. Poles A and B sit at (−s/2, −1.5, h) and (+s/2, −1.5, h) metres. Changing s moves them symmetrically. No neighbouring bays contribute. The fixed comparison changes only s to 12 m. Defaults are s = 14 m, h = 5 m, 2,000 lm per head, zero nominal yaw, independent ±8° yaw errors and a line at y = 4 m. Changing height holds lamp orientation fixed in space. All distances and directions are recalculated.

Let r be the unit ray from a lamp to a receiver, d its range in metres, w = −r_z, and u the dot product of r with the lamp heading (σ sin θ, cos θ, 0). Here σ is +1 at A and −1 at B. θ is the nominal yaw plus that lamp’s independent installation error. Positive yaw turns the two heads toward the middle. Arguments in degrees are converted to radians.

- **Intensity in cd.** For w > 0 use I = (Φ/π) w (1 + 0.9u), with Φ the initial lumens of one lamp. Use zero elsewhere by definition of this synthetic optic. The factor in parentheses stays between 0.1 and 1.9. The integral of w over the lower hemisphere is π and the term wu integrates to zero by azimuthal symmetry. The total flux is Φ for every yaw. No measured rays are extended.
- **Illuminance in lx.** Add I × max(0, −n·r) / d² from each head at the same point with unit receiver normal n. The ground faces up at z = 0. Multiply the ground path sum by 0.80 for maintained readings. The vertical spill line at z = 1.5 faces −y and the horizontal spill line at z = 0 faces up. Both use initial flux. The conditional zone comparison takes the largest single-source intensity toward the upright stations in kcd, assuming visibility.
- **Eye exposure.** The walker stays on y = 0, z = 1.0–1.8 m. The front plane faces ±x. The display gives nominal contributions, angle off horizontal gaze and the worst initial sum over allowed errors. A rear source contributes zero to the front plane. The model provides neither retinal exposure nor a glare rating.
- **Missing evidence.** Output zero makes the mean and hence the ratio undefined. Unsupported ray geometry is rejected. Blank, negative, nonnumeric or out-of-range criteria cannot clear a decision. No ambient, interreflection, surface optics, obstruction, tilt uncertainty, driver nonlinearity, actual building or site standard is silently inferred.

## Space and installation errors

For each axis take half the length of each neighbouring interval, summed at the node. Multiply the two axis weights and divide by 48 m². These tensor trapezoidal weights sum to one, including partial intervals at the edges. The maintained minimum covers the full sampled width and both ends. “Between poles” uses |x| ≤ s/2. “End” uses |x| = 12.

| Trial grid at reset | Ground points | Points per spill plane | Average lx | Minimum lx | U₀ | Upright peak lx |
|---|---:|---:|---:|---:|---:|---:|
| 0.5 m | 49 × 5 | 49 | 12.49460 | 4.38787 | 0.35118 | 12.24465 |
| Shifted 0.5 m | 50 × 6 | 50 | 12.49960 | 4.41112 | 0.35290 | 12.23089 |
| 0.25 m | 97 × 9 | 97 | 12.52103 | 4.38787 | 0.35044 | 12.24465 |

The shifted grid includes both limits and starts its interiors 0.25 m from each lower limit on both axes. Every grid uses its own longitudinal stations on the boundary. The board compares both layouts on the 0.5 m grid. The headline checks trial-row decisions across all three and holds on disagreement. Select 12 m as the trial to inspect its other grids. A cap of 12.24 lx reverses the shifted result relative to the other two grids. The opening limits yield matching decisions. Sampling can miss a darker or brighter point between receivers. No continuous spatial bound is asserted.

At a fixed point each lamp contributes a + b cos δ + c sin δ. A weighted sum at a shared angle per lamp has the same form. Test the two endpoints and any relevant interior stationary angle of each term. Since the errors are independent, the sum of the two term minima is attainable there. Use maxima for spill. A worst area mean uses the **averaged coefficients** before minimization. Summing different local minima would generally describe no installation.

For positive mean M, the worst uniformity U₀ is the minimum over both angles and all ground points i of Eᵢ/M evaluated together. Starting at q = 1, minimize Eᵢ − qM over the full angle rectangle and all points using the same harmonic calculation. Update q to the attained Eᵢ/M. At the optimum the smallest residual is zero because M is positive. Until then a negative residual gives a strictly smaller attainable ratio. Stop when the change is below 10⁻¹³, or raise an error after 28 iterations. This is floating-point optimization with a convergence check. Comparisons use unrounded values, without a pass allowance. Display precision and numerical tolerances confer no field accuracy.

**Failure case.** At 12 m, dividing the separately minimized path reading by the separately minimized mean gives 0.2602836022. This would clear a 0.26 requirement incorrectly. The worst of four angle corners is 0.2586611346. The actual sampled U₀ is 0.2585742955, attained for example at A +8°, B −2.98874573°, station 0, y = −1. An interior angle controls the answer.

## What changes the decision?

The invented guest brief uses maintained ground average ≥12 lx, minimum ≥4 lx, U₀ ≥0.30 and initial upright peak ≤12.5 lx. Each column below has its own extremizing pair. This is a collection of bounds, not one snapshot.

| Spacing | Worst average lx | Worst between lx | Worst end lx | U₀ | Upright peak lx | Guest result |
|---|---:|---:|---:|---:|---:|---|
| 12 m | 12.89175 | 6.52246 | 3.35551 | 0.25857 | 12.45393 | Minimum and U₀ miss |
| 14 m | 12.49460 | 4.38787 | 4.96563 | 0.35118 | 12.24465 | All four meet |
| 16 m | 11.90626 | 3.00857 | 7.20350 | 0.25269 | 12.12887 | Average, minimum and U₀ miss |

Single changes from reset expose distinct effects.

- Raise the heads to 6 m. U₀ improves to 0.47177 and the lowest mean falls to 10.16534 lx. Moving only the line to y = 3.5 m instead raises the upright peak to 14.23702 lx with no path change. Turning both nominal headings inward by 15° moves the lowest reading to an end, 4.18267 lx.
- At station 9, eye height 1.5 m, toward station 24, nominal A + B is 0 + 1.91398 lx and maximum is 2.11084 lx. Turning toward 0 gives 11.92298 + 0 lx and maximum 12.76938 lx. Ground values do not change.
- At reset the US average misses 22 lx while the worst average/minimum 2.84753 clears 3. The conditional access-path floor is 5.48483 lx initially and 4.38787 lx maintained. Both miss 30 lx. The LZ1 illustration gives 12.24465 lx upright, 9.04391 lx ground, 0% direct uplight and a maximum sampled individual source of 0.60130 kcd. The source clears the earlier limit and misses the late one when on. These are partial comparisons only.

### Combined spacing and output challenge

For positive common scaling, light levels scale together while U₀ stays fixed. At each spacing reject failed uniformity and any active location constraint first. For each grid the minimum command is the current lumens times the larger of required/current mean and required/current minimum. The maximum command is current lumens times cap/current peak. Intersect the three intervals. Round inward to 10 lm ticks within 10–20,000 lm. For the separate drift test divide the lower bound by 0.99 and the upper by 1.01 before rounding. This assumes common proportional output variation with unchanged optics. It says nothing about independent gain errors or available hardware.

- At 2,000 lm, 3 of the 33 half-metre spacings from 6 to 22 m survive the light checks at ±8° (13, 13.5 and 14 m). At ±15° only 13.5 m remains. With hypothetical building limits at both ends that spacing exceeds 5 m proximity by 0.25 m.
- With the location filter active and ±15°, only 14 m at 2,020 or 2,030 lm works across the sweep. At 2,010 lm the minimum is 3.99783 lx even though ordinary two-decimal rounding would show 4.00. At 2,040 lm peak spill is 12.50928 lx. At 2,020 lm the main grid gives 12.46832 lx mean, 4.01772 lx minimum, 0.32223 U₀ and 12.38664 lx peak.
- **Counterexample.** At 14 m, ±15°, the intersection before rounding is 2,011.089862–2,038.487339 lm. A common ±1% drift requires at least 2,031.403901 lm and at most 2,018.304296 lm. Even continuous commands cannot satisfy both. No other tested spacing survives with the placement filter. At ±14° the same sweep has precisely one drift-tolerant pair, 14 m and 2,010 lm. Without that filter 13.5 m at 2,000 lm can already tolerate the drift at ±15°. The building assumption matters.

## Independent checks and residual risk

1. The verifier reconstructs direct contributions via polar angle, azimuth and physical normals in a translated coordinate system. Four direct readings at 0°, 180° and ±90° reconstruct the harmonic coefficients. For arc half-width t and R = hypot(b,c), its independent minimum is a − R if b ≤ −R cos t, else a + b cos t − |c| sin t. Negation gives the maximum. The tested angle ranges are below 90°.
2. Independent weights are built interval by interval. Check total area, the residual for every point at the claimed ratio, an attaining state, other witness pairs and the nine endpoint/zero combinations. Absolute comparison tolerance is 2 × 10⁻⁹ for ordinary numerical assertions. The suite covers 120 layout/grid cases and 55,218 receiver instances including both boundary planes, with repeated cases included.
3. Single-source nadir, inverse-square scaling, two-source addition, mirroring, translation, high angles, kcd conversion, output scaling, zero, exact equality, strict bounds, unsupported rules and malformed limits are tested. The wrong mixed ratio and corners-only shortcuts are explicitly rejected. In a separate memory-only fault injection changing the maintenance factor to 1 failed the independent floor test, 5.484833 vs 4.387867 lx.
4. A separate enumeration at ±14° and ±15° checks 33 spacings × 2,000 positive commands × 2 error widths, both with and without common drift, by scaling solved values directly. It checks both endpoints of the lone surviving command again through full geometry. This validates interval selection independently of its inversion formula. It shares the geometry solver tested above.
5. A minimal DOM substitute exercises actual page scripts, diagram cells and ring position, repeated and reversed changes, controls, observer independence, source profiles, invalid limits, hold paths, stale result clearing, output buttons, inspection and reset. Static checks reject external asset and storage hooks. No browser layout engine is involved.
6. Chrome ran the offline page at 320×568, 390×844, 768×1024 and 1366×810. Tests covered request and page errors, overflow, touch and click actions, keyboard edits, profile switches, reset, joint search, selection and print visibility. Device behaviour, assistive technology, physical printouts and usability with first-time users need separate review.
