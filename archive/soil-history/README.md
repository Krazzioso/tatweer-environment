# Archived check-in 2 · Soil investigation

This earlier investigation is preserved for reproducibility. Broll’s [lighting simulator](../../README.md) runs independently.

From the portable folder root, run:

```sh
node archive/soil-history/run.cjs
node archive/soil-history/run.cjs --verify
```

Built-in Node.js modules only. See the [sources and assumptions](../../SOURCES.md#soil-history). The first command prints all derived quantities as JSON. The second recomputes and checks the saved output, including the closure identities and the buffered null. Neither command alters a file. Output numbers are rounded to eight decimals for reproducibility. Scientific precision follows the source tables.

## What each input represents

| Input | Origin and extraction rule |
|---|---|
| `sahin2002` | S1 Tables 1–4. Transcribed mean ESP in percent and water depths in cm. Multiplied the Table 3 means and LSD by 0.01 for cm/h. Decimal points and ± signs in the two-column text were checked against author text, table headings and depth means. No plot heights or fabricated repeats. |
| `sahin2003` | S2 Tables 1–3 and water chemistry in Methods. Sampled means at the four printed diagnostic times. Dissolved doses were applied in water events 1, 3 and 5. Table 2 rates are rounded, so the equal arm sums to 3.819 rather than 3.820 Mg/ha. Actual solution assays for each dose are unavailable. |
| `adeyemo2022` | S3 Fig. 3a and associated author's text. Use the two stated relative recoveries. These are published group results rounded as reported, not values obtained by fitting curves. |
| `yacine2025` | S4 Tables 4–5. Use same-SAR means of both branches, cm/h, and one common turning measurement per path. Array order is ascending SAR for pairing. The decreasing experimental branch ran in reverse order. The nine post-turn targets exclude the shared turn. Table 4 gives 1.89 for the ±30 initial K, while Table 6 gives 1.87. Use Table 4 consistently; uncertainty columns in Table 6 also differ. This is a retrospective comparison of treatment means in one experiment. |
| `shainberg1981` | S6 Table 3. Selected unamended-soil relative K values under the same SAR-20 protocol. Zero is reported at the table's resolution. |
| `gupta2015` | S7 Tables 2, 7, 9. B denotes best available water, S the saltier source, M a 50:50 blend. Actual yield in each reported season and mean 0–15 cm harvest extract EC. The paper's separate interpolations and simulations are excluded. |
| `i01` | F3 I01 assumption check. Values describe an illustrative balance. They have no statistical weight as observations. |
| `constants` | Formula masses for pure dihydrate gypsum and sodium; molc denotes moles of positive charge. |

## Interpreting the checks

ESP is exchangeable sodium percentage, CEC is cation exchange capacity, SAR is sodium adsorption ratio, and LSD is the study’s least significant difference. The F3 I01 input is a synthetic mass-balance scenario showing how reducing salt input and reducing drainage can change retained salt in opposite directions. Its inputs and assumptions are included in this folder.

The profile-stock calculation assumes the depth means represent equal masses with a common CEC. All plotted or published standard errors remain source-level summaries. Do not interpret the arithmetic as independent layers or use the three layers as extra column replicates. The pore-water equivalent divides missing Na by the whole saturated pore volume solely to make the scale tangible.

The ion ledger verifies the stoichiometry of gypsum, and reports the balancing charge omitted from the *listed* base-water ions. An aqueous charge balance alone cannot identify individual chloride, sulfate or carbonate loads. Water and Na closure fields are explicitly null for the actual column experiments where the necessary measurements are absent. The equal-stock identity and F3 check are algebraic unit and limiting-case tests. No observed closure residual can be computed from them.

The two ordinary predictors each have access to the same outward observations up to the turn. One reuses outward conductivity at the returning SAR. The other carries the last measured conductivity at the turn. Cell-weighted and equal-trajectory-weighted errors are both printed. No fitting, holdout site, p-value or prospective hydraulic prediction is claimed. The script checks the original studies' reported LSD at each time or season. Those pointwise comparisons neither establish aggregate significance nor equivalence. No artificial hydraulic time integration or numerical grid is involved.
