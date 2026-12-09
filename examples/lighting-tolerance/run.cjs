'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const input = require('./input.json');
const candidate = require('./tolerance.cjs');
const ordinary = require('./ordinary.cjs');

const near = (x, y, tol = 1e-8) => assert.ok(Math.abs(x - y) <= tol, 'Mismatch: ' + x + ' vs ' + y);
function sameSets(a, b) {
  assert.equal(a.length, b.length);
  a.forEach((pair, i) => pair.forEach((x, j) => near(x, b[i][j])));
}

function boundary(input, model, yaw) {
  const p = candidate.summarize(input, model, yaw);
  const taskSlack = Math.abs(p.taskMin - input.task.min);
  const spillSlack = Math.abs(p.spillMax - input.spill.max);
  return { yaw, receptor: taskSlack < spillSlack ? p.taskId : p.spillId,
    illuminance_lx: taskSlack < spillSlack ? p.taskMin : p.spillMax };
}

function grade(input, model, intervals, yaw, allowance) {
  const p = candidate.summarize(input, model, yaw);
  const failures = [];
  if (p.taskMin < input.task.min - 1e-9) failures.push(p.taskId);
  if (p.spillMax > input.spill.max + 1e-9) failures.push(p.spillId);
  return { ...p, nominal_limiting_failures: failures, ...candidate.classify(input, intervals, yaw, allowance) };
}

function checks() {
  const positive = candidate.positiveSet;
  sameSets(positive([0, 1, 2, 3, 4], [-1, 1, -1, 1, -1]), [[0.5, 1.5], [2.5, 3.5]]);
  sameSets(positive([0, 1, 2], [-1, 0, -1]), [[1, 1]]);
  sameSets(positive([0, 1], [-3, -1]), []);
  sameSets(candidate.intersect([[0, 1],[3, 5]], [[1, 4]]), [[1, 1],[3, 4]]);
  assert.equal(candidate.classify(input, [[0, 0]], 0, 1).state, 'only nominal point');
  assert.equal(candidate.classify(input, [[0, 1]], 0, 1).positive_symmetric_tolerance_supported, false);
  assert.equal(candidate.classify(input, [input.domain], 15, 6).allowance, 'unresolved outside search domain');
  assert.throws(() => candidate.classify(input, [input.domain], 25, 1), RangeError);
  const virtual = { origin: [0,0,1], table: { gamma: [0,60], planes: [90,270],
    rows: [[90,16,16],[270,16,16]] } };
  const r = { xyz: [-Math.sqrt(3),0,0], normal:[0,0,1] };
  near(candidate.rayLux(virtual, r, 0), 2);
  near(candidate.rayLux(virtual, { ...r, normal:[1,0,0] }, 0), 2 * Math.sqrt(3));
  near(candidate.rayLux(virtual, { ...r, normal:[0,0,-1] }, 0), 0);
  near(candidate.rayLux({ ...virtual, origin:[0,0,2] }, { ...r, xyz:[-2*Math.sqrt(3),0,0] }, 0), 0.5);
  virtual.table.rows = [[90,16,16],[270,32,32]];
  near(candidate.rayLux(virtual, r, 90), 2);
  near(candidate.rayLux(virtual, r, -90), 4);
  assert.throws(() => candidate.rayLux(virtual, r, 135), RangeError);
}

// Independent spatial check. For fixed gamma use every allowable C interval.
// An entire interval of task bearings must fit into ONE component. For gamma
// between adjacent knots log(I*cos^3 gamma) is concave wherever I is positive.
function wholeSector() {
  const deg = Math.PI / 180;
  const table = input.photometry;
  const c = table.rows.map(row => row[0]);
  let ranges = [input.domain];
  const constraints = [];
  for (const [j, g] of table.gamma.entries()) {
    const needed = input.task.min * input.height ** 2 / Math.cos(g * deg) ** 3;
    const accepted = candidate.positiveSet(c, table.rows.map(row => row[1+j] - needed));
    const yaw = accepted.map(([a,b]) => [input.task.bearing[1] - b, input.task.bearing[0] - a])
      .filter(([a,b]) => a <= b).reverse();
    ranges = candidate.intersect(ranges, yaw);
    constraints.push({ gamma_deg:g, required_cd:needed });
  }
  const taskOnly = ranges;
  const model = candidate.prepare(input, 'coarse');
  const spillOnly = candidate.allowed(input, { ...model, receptors: model.receptors.filter(p => p.surface === 'spill') });
  return { constraints, task_only:taskOnly, spill_only:spillOnly, jointly:candidate.intersect(ranges,spillOnly) };
}

function compare() {
  checks();
  const log = {};
  let primary;
  for (const step of ['coarse', 0.5, 0.25]) {
    const model = candidate.prepare(input, step);
    const intervals = candidate.allowed(input, model);
    const standard = ordinary.solve(input, step, step === 0.5 ? [0.25, 0.05] : []);
    sameSets(intervals, standard.intervals);
    const cases = input.nominal.map(y => grade(input, model, intervals, y, input.allowance));
    let maxDiff = 0;
    cases.forEach((p,i) => {
      const o = standard.nominals[i];
      maxDiff = Math.max(maxDiff, Math.abs(p.taskMin-o.taskMin), Math.abs(p.spillMax-o.spillMax));
      near(p.taskMin, o.taskMin); near(p.spillMax, o.spillMax);
    });
    log[String(step)] = { task_count:model.receptors.length-input.spill.points.length,
      candidate:intervals, ordinary:standard.intervals, max_nominal_lux_difference:maxDiff };
    if (step === 0.5) {
      let unequal = 0;
      for (const [stepKey, samples] of Object.entries(standard.samples)) {
        for (let i=0; i<samples.count; i++) {
          const y = input.domain[0] + i * Number(stepKey);
          const contains = set => set.some(([a,b]) => y >= a-1e-9 && y <= b+1e-9);
          if (contains(samples.ranges) !== contains(intervals)) unequal++;
        }
      }
      assert.equal(unequal, 0);
      primary = { cases, boundaries:intervals.flatMap(pair => pair.map(y => boundary(input,model,y))),
        allowed_nominal_for_full_allowance:intervals.map(([a,b]) => [a+input.allowance,b-input.allowance])
          .filter(([a,b]) => a<=b), ordinary_angle_samples:standard.samples, sample_classification_disagreements:unequal,
        conservative_for_cd_rounding:candidate.allowed(input,model,0.05),
        optimistic_for_cd_rounding:candidate.allowed(input,model,-0.05) };
    }
  }
  const spatial = wholeSector();
  sameSets(spatial.jointly, log['0.5'].candidate);
  // Hand-derived threshold roots for the two limiting receptors using raw cells.
  const neededTask = 14*64 / Math.cos(47.5*Math.PI/180)**3;
  const neededSpill = 12.5*49 / (Math.sin(Math.PI/4)*Math.cos(Math.PI/4)**2);
  const lower = 155-(165+5*(2933.2-neededTask)/(2933.2-2672));
  const upper = 205-(200+5*(1977.9-neededSpill)/(1977.9-1576.3));
  sameSets([[lower,upper]],spatial.jointly);
  return { scope:'One preliminary source distribution; full synthetic task sector and two discrete spill points; direct light only.',
    yaw_domain_deg:input.domain, illustrative_allowance_deg:input.allowance, ...primary, spatial_grids:log,
    continuous_sector_model_check:spatial, independent_hand_roots_deg:[lower,upper] };
}

const args = process.argv.slice(2);
if (args[0] === '--aim' && args.length === 4 && args[2] === '--error') {
  const model = candidate.prepare(input, 0.5);
  const y = Number(args[1]), e = Number(args[3]);
  console.log(JSON.stringify(grade(input,model,candidate.allowed(input,model),y,e),null,2));
} else {
  if (args.length && !(args.length === 1 && args[0] === '--verify')) {
    throw new Error('Usage: node run.cjs [--verify | --aim DEGREES --error NONNEGATIVE_DEGREES]');
  }
  const output = JSON.stringify(compare(), (_,v) => typeof v==='number' ? Number(v.toFixed(8)) : v, 2)+'\n';
  if (args[0] === '--verify') {
    assert.equal(output,fs.readFileSync(path.join(__dirname,'results.json'),'utf8').replace(/\r\n/g,'\n'));
    console.log('Verified published results, geometry, interval edge cases and independent ordinary comparison.');
  } else process.stdout.write(output);
}
