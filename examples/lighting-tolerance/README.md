# Reproduce the outdoor aiming comparison

From the portable folder root with Node.js:

```sh
node examples/lighting-tolerance/run.cjs --verify
```

This runs both algorithms, the analytic and spatial checks, and compares their derived results with the committed JSON. No dependencies, network requests or writes. Omit `--verify` to print the result. To inspect a different nominal yaw and symmetric angle allowance on this same installation model:

```sh
node examples/lighting-tolerance/run.cjs --aim -5 --error 5
```

Angles are degrees. Illuminance is direct lux. A nominal outside [−20,20] produces a range error. The state includes the connected component, signed-direction allowances and whether a positive symmetric tolerance exists. A requested allowance extending beyond a searched edge remains unresolved there unless a known in-domain violation already disproves it. A failing nominal has null tolerances. Only the printed results use decimal rounding; calculations use double precision.

## Inputs

`input.json` fixes all geometry, illustrative targets, nominal cases and angle allowances. Position for each receptor is (h tan γ cos β, h tan γ sin β, z), with h=8−z in metres. β is world bearing and γ is measured from downward vertical. The task forms a finite sector of a ground plane. The two spill detectors have horizontal normals facing the pole. Physical geography, true north and a statistical error model are unspecified.

The 69 candela entries are the selected cells needed for this comparison in a BEGA-attributed preliminary 84659K4 photometric file. Columns are gamma 42.5, 45 and 47.5°. First entry of each row is a C-plane angle followed by absolute cd. The archived LM-63 file has one lamp, absolute flag −1, multiplier 1 and 68 W; no further normalization. No entire proprietary IES file is bundled. See the [source record](../../SOURCES.md#lighting-tolerance) for the exact file, the angular range and the reason we rejected the 84 717 extraction.

The offline comparison uses only the packaged extract. Separately, an optional source check is available to someone holding the exact [external file](https://raw.githubusercontent.com/mrdoob/three.js/0af9729d0c143a86a1d725d6e2c3ad83301f3f34/examples/ies/02a7562c650498ebb301153dbbf59207.ies):

```sh
node examples/lighting-tolerance/verify-source.cjs path/to/original.ies
```

The verifier accepts a path or `-` for raw bytes on standard input. It checks both the SHA-256 and Git blob ID, the header, all 69 retained cells, the source peak and an integrated-lumen cross-check. A text editor that changes line endings will change the hash.

## Two executable methods

- `tolerance.cjs` constructs Cartesian positions and normals, rotates each ray into the luminaire frame, interpolates intensity and intersects each receptor's complete set of permitted yaw angles. A nonmonotone photometric cut can yield multiple disjoint intervals.
- `ordinary.cjs` is independent and imports no candidate functions. It represents each point as one worksheet row, using C=β−yaw, γ and an analytic geometry factor. It tests equally spaced yaw samples, then partitions the full yaw range at every source-table knot and solves every linear row inside each partition. It can report the same connected feasible set without guessing monotonicity. Empty arrays of grid steps skip only the redundant uniform sweep in spatial refinements.
- `run.cjs` checks analytic illuminance, independent endpoint roots, boundary/error cases, nominal decisions and a whole-sector spatial bound. `results.json` is its deterministic output. The two algorithms share only numerical inputs and conventions. Exhaustive grid and threshold interpolation are both available to the ordinary user.

Per-receptor E is piecewise linear in yaw because a vertical-axis rotation changes only C. The continuous yaw statement is conditional on bilinear cd interpolation, constant geometry and the enumerated source domain. Replacing yaw by pitch or adding reflector/obstruction effects changes that argument. The check certifies neither a real beam between published directions nor illuminance at other spill locations.
