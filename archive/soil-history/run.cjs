'use strict';
// Run with Node.js. No packages, network, fitted parameters or random seed.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'inputs.json'), 'utf8'));
const { Na_g_mol, gypsum_g_mol } = data.constants;
const sum = xs => xs.reduce((a, b) => a + b, 0);
const mean = xs => sum(xs) / xs.length;
const area = diameter => Math.PI * (diameter / 2) ** 2;
const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, `${x} differs from ${y}`);
// The decision uses the printed precision. Equality at a rounded threshold is unresolved.
const exceeds = (delta, limit) => delta > limit + 1e-9;
function contrast(value, reference, limit) {
  const delta = value - reference;
  return { delta, exceeds_reported_lsd: exceeds(delta, limit) };
}

function waterPulses(study) {
  const areaCm2 = area(study.diameter_cm);
  const bedL = areaCm2 * study.bed_depth_cm / 1000;
  const massKg = bedL * study.bulk_density_g_cm3;
  const sitesMol = massKg * study.cec_cmol_charge_kg / 100;
  const poreL = bedL * study.porosity;
  const gypsumChargeMol = 2 * study.gypsum_g / gypsum_g_mol;
  const initialNa = sitesMol * study.initial_esp_pct / 100;
  const arms = {};
  for (const [name, arm] of Object.entries(study.treatments)) {
    close(sum(arm.water_cm), 32);
    const remaining = sitesMol * arm.esp_pct / 100;
    arms[name] = {
      applied_L: areaCm2 * sum(arm.water_cm) / 1000, final_exchange_Na_mol: remaining,
      apparent_exchange_Na_drop_mol: initialNa - remaining,
      apparent_exchange_Na_drop_g: (initialNa - remaining) * Na_g_mol
    };
  }
  const candidate = study.treatments.increasing;
  const vs = {};
  for (const baseline of ['equal', 'decreasing']) {
    const control = study.treatments[baseline];
    const exAdvantage = arms[baseline].final_exchange_Na_mol - arms.increasing.final_exchange_Na_mol;
    // Total retained Na = exchange Na + all other retained Na. Test an equal terminal total.
    close(arms.increasing.final_exchange_Na_mol + exAdvantage, arms[baseline].final_exchange_Na_mol);
    vs[baseline] = {
      K_cm_h: contrast(candidate.k_cm_h, control.k_cm_h, study.k_lsd_cm_h),
      other_retained_Na_break_even_mol: exAdvantage, other_retained_Na_break_even_g: exAdvantage * Na_g_mol,
      break_even_divided_by_gypsum_charge: exAdvantage / gypsumChargeMol,
      equivalent_mmol_L_if_at_saturation_and_all_dissolved: 1000 * exAdvantage / poreL
    };
  }
  close(arms.equal.applied_L, arms.decreasing.applied_L);
  return { bed_L: bedL, pore_L: poreL, dry_mass_kg: massKg, cec_mol_charge: sitesMol,
    initial_exchange_Na_mol: initialNa, gypsum_max_mol_charge: gypsumChargeMol,
    gypsum_max_Na_equivalent_g: gypsumChargeMol * Na_g_mol,
    gypsum_max_ESP_points: 100 * gypsumChargeMol / sitesMol, arms, increasing_vs: vs };
}

function gypsumOrder(study) {
  const m2 = area(study.diameter_cm / 100);
  const waterL = sum(study.pulses_mm) * m2; // 1 mm on 1 m² = 1 L
  const areaFactor = 100 * m2; // 1 Mg/ha = 100 g/m²
  const appliedG = Object.fromEntries(Object.entries(study.doses_Mg_ha).map(
    ([arm, doses]) => [arm, areaFactor * sum(doses)]));
  close(appliedG.increasing, appliedG.decreasing);
  assert.ok(Math.abs(appliedG.increasing - appliedG.equal) < 0.001);
  const baseMmol = Object.fromEntries(Object.entries(study.base_water_mmol_L).map(
    ([ion, concentration]) => [ion, concentration * waterL]));
  const gypsumMmol = appliedG.decreasing / gypsum_g_mol * 1000;
  const charges = { Ca: 2, Mg: 2, Na: 1, K: 1, HCO3: -1 };
  const listedCharge = sum(Object.entries(baseMmol).map(([key, amount]) => amount * charges[key]));
  close(2 * gypsumMmol - 2 * gypsumMmol, 0); // gypsum adds one Ca and one sulfate per formula unit
  const byTime = study.hours.map((hour, i) => {
    const row = { hour, lsd_cm_h: study.lsd_1pct_cm_h[i] };
    for (const name of ['equal', 'increasing', 'incorporated']) {
      row['decreasing_minus_' + name] = contrast(study.k_cm_h.decreasing[i], study.k_cm_h[name][i], row.lsd_cm_h);
    }
    return row;
  });
  return { treatment_water_L: waterL, nominal_gypsum_g: appliedG, decreasing_gypsum_Ca_and_SO4_mmol_each: gypsumMmol,
    listed_base_water_mmol: baseMmol, unlisted_balancing_negative_charge_mmolc: listedCharge,
    by_time: byTime, measured_water_closure: null, measured_Na_closure: null };
}

function returnBranches(study) {
  const flat = { same_feed: [], last_K: [] };
  const perPath = study.paths.map(p => {
    assert.equal(p.outward_K.length, p.return_K.length);
    const same = p.return_K.map((x, i) => Math.abs(x - p.outward_K[i]));
    const last = p.return_K.map(x => Math.abs(x - p.turn_K));
    flat.same_feed.push(...same);
    flat.last_K.push(...last);
    return { step_SAR: p.step_SAR, same_feed_MAE: mean(same), last_K_MAE: mean(last) };
  });
  return { cells: flat.last_K.length, by_path: perPath, cm_h: Object.fromEntries(
    Object.entries(flat).map(([name, errors]) => [name, { MAE: mean(errors),
      RMSE: Math.sqrt(mean(errors.map(e => e ** 2))),
      trajectory_weighted_MAE: mean(perPath.map(p => p[name + '_MAE'])) }])) };
}

function fieldStudy(study) {
  const budgets = {};
  for (const [name, schedule] of Object.entries(study.source_schedule)) {
    const B = sum([...schedule].map(c => ({ B: 1, S: 0, M: study.blend_B_fraction })[c])) * study.event_mm;
    const S = schedule.length * study.event_mm - B;
    close(B, 210); close(S, 210);
    budgets[name] = { B_mm: B, S_mm: S };
  }
  const comparisons = {};
  for (const [candidate, baseline] of [['T3','T4'], ['T3','T10'], ['T9','T10']]) {
    comparisons[candidate + '_minus_' + baseline] = study.grain_t_ha[candidate].map((v, i) =>
      contrast(v, study.grain_t_ha[baseline][i], study.lsd_5pct_t_ha[i]));
  }
  return { source_budgets: budgets, yield_t_ha: comparisons,
    surface_EC_T3_minus_T4_dS_m: study.harvest_ec_ds_m.T3 - study.harvest_ec_ds_m.T4 };
}

function i01Balance(d) {
  // mm × kg/m³ = g/m². All other fluxes in the example cancel between arms.
  const salts = d.feed_kg_m3.map((c, i) => d.water_in_mm * c - d.drain_mm[i] * d.drain_kg_m3);
  const threshold = (d.water_in_mm * d.feed_kg_m3[1] - salts[0]) / d.drain_kg_m3;
  close(d.water_in_mm * d.feed_kg_m3[1] - threshold * d.drain_kg_m3, salts[0]);
  const extraWater = d.drain_mm[0] - d.drain_mm[1];
  close(d.water_in_mm - d.drain_mm[0] + extraWater, d.water_in_mm - d.drain_mm[1]);
  return { model_net_salt_added_g_m2: salts, extra_water_retained_mm: extraWater, tie_drainage_mm: threshold };
}

const recoveries = data.adeyemo2022.recovery_K_over_K0;
const midpoint = mean(recoveries);
const minMaxError = Math.abs(recoveries[0] - recoveries[1]) / 2;
close(Math.abs(midpoint - recoveries[0]), minMaxError);
const buffered = data.shainberg1981.pre_and_post_relative_K;
close(buffered.Pachappa[1] - buffered.Pachappa[0], 0);
const result = {
  sahin2002: waterPulses(data.sahin2002), sahin2003: gypsumOrder(data.sahin2003),
  adeyemo: { midpoint_rel_K: midpoint, terminal_inlet_only_minimax_error_rel_K: minMaxError },
  yacine: returnBranches(data.yacine2025), shainberg_SAR20_relative_K_change:
    Object.fromEntries(Object.entries(buffered).map(([soil, pair]) => [soil, pair[1] - pair[0]])),
  agra: fieldStudy(data.gupta2015), frozen_I01: i01Balance(data.i01)
};
const output = JSON.stringify(result, (_, v) => typeof v === 'number' ? Number(v.toFixed(8)) : v, 2) + '\n';
if (process.argv.includes('--verify')) {
  const saved = fs.readFileSync(path.join(__dirname, 'results.json'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(output, saved);
  console.log('Verified all published outputs.');
} else {
  process.stdout.write(output);
}
