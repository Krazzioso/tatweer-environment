'use strict';

const deg = Math.PI / 180;
const EPS = 1e-9;
const dot = (a, b) => a.reduce((total, v, i) => total + v * b[i], 0);
const lerp = (a, b, t) => a + t * (b - a);

function bracket(axis, value) {
  if (!Number.isFinite(value) || value < axis[0] - EPS || value > axis.at(-1) + EPS) {
    throw new RangeError('Direction ' + value + ' outside photometric extract [' + axis[0] + ', ' + axis.at(-1) + ']');
  }
  const v = Math.min(axis.at(-1), Math.max(axis[0], value));
  const j = Math.max(1, axis.findIndex(x => x >= v));
  return [j - 1, j, (v - axis[j - 1]) / (axis[j] - axis[j - 1])];
}

function intensity(table, plane, gamma) {
  const [i, j, t] = bracket(table.planes, plane);
  const [k, l, u] = bracket(table.gamma, gamma);
  const across = column => lerp(table.rows[i][column + 1], table.rows[j][column + 1], t);
  return lerp(across(k), across(l), u);
}

function prepare(input, step) {
  const table = { ...input.photometry, planes: input.photometry.rows.map(row => row[0]) };
  const task = input.task;
  function axis([a, b], spacing) {
    const divisions = step === 'coarse' ? 2 : Math.round((b - a) / spacing);
    if (!(divisions > 0) || (step !== 'coarse' && Math.abs(divisions * spacing - (b - a)) > EPS)) {
      throw new RangeError('Spatial step must divide both task spans');
    }
    return Array.from({ length: divisions + 1 }, (_, i) => lerp(a, b, i / divisions));
  }
  const defined = [];
  for (const bearing of axis(task.bearing, step)) {
    for (const gamma of axis(task.gamma, step)) {
      defined.push({ id: 'T(' + bearing + ',' + gamma + ')', surface: 'task', z: 0, bearing, gamma });
    }
  }
  defined.push(...input.spill.points);
  const receptors = defined.map(p => {
    const b = p.bearing * deg, heightDifference = input.height - p.z;
    const radius = heightDifference * Math.tan(p.gamma * deg);
    const xyz = [radius * Math.cos(b), radius * Math.sin(b), p.z];
    const normal = p.surface === 'task' ? [0, 0, 1] : [-Math.cos(b), -Math.sin(b), 0];
    return { ...p, xyz, normal };
  });
  return { table, receptors, origin: [0, 0, input.height] };
}

function rayLux(model, p, yaw, cdOffset = 0) {
  const ray = p.xyz.map((v, i) => v - model.origin[i]);
  const r = Math.hypot(...ray);
  if (!(r > 0)) throw new RangeError('Coincident source and receptor');
  const u = ray.map(v => v / r);
  const a = yaw * deg;
  const x = u[0] * Math.cos(a) + u[1] * Math.sin(a);
  const y = -u[0] * Math.sin(a) + u[1] * Math.cos(a);
  const c = (Math.atan2(y, x) / deg + 360) % 360;
  const gamma = Math.atan2(Math.hypot(x, y), -u[2]) / deg;
  const cd = intensity(model.table, c, gamma) + cdOffset;
  return Math.max(0, cd) * Math.max(0, -dot(u, p.normal)) / r ** 2;
}

function append(intervals, lo, hi) {
  if (hi < lo - EPS) return;
  const last = intervals.at(-1);
  if (last && lo <= last[1] + EPS) last[1] = Math.max(last[1], hi);
  else intervals.push([lo, Math.max(lo, hi)]);
}

// Closed positive set of a specified piecewise-linear signed margin, including
// a single touching point. The full sorted knot list is required.
function positiveSet(knots, margins) {
  const out = [];
  for (let i = 1; i < knots.length; i++) {
    const a = knots[i - 1], b = knots[i];
    const ma = Math.abs(margins[i - 1]) < 1e-10 ? 0 : margins[i - 1];
    const mb = Math.abs(margins[i]) < 1e-10 ? 0 : margins[i];
    if (ma < 0 && mb < 0) continue;
    if (ma >= 0 && mb >= 0) append(out, a, b);
    else {
      const crossing = lerp(a, b, ma / (ma - mb));
      append(out, ma < 0 ? crossing : a, mb < 0 ? crossing : b);
    }
  }
  return out;
}

function intersect(a, b) {
  const out = [];
  for (const x of a) for (const y of b) append(out, Math.max(x[0], y[0]), Math.min(x[1], y[1]));
  return out;
}

function allowed(input, model, cdUncertainty = 0) {
  let result = [input.domain.slice()];
  const [lo, hi] = input.domain;
  for (const p of model.receptors) {
    const internal = model.table.planes.map(c => p.bearing - c).filter(a => a > lo && a < hi);
    const knots = [lo, ...internal.sort((a, b) => a - b), hi];
    const margins = knots.map(a => p.surface === 'task'
      ? rayLux(model, p, a, -cdUncertainty) - input.task.min
      : input.spill.max - rayLux(model, p, a, cdUncertainty));
    result = intersect(result, positiveSet(knots, margins));
  }
  return result;
}

function summarize(input, model, yaw) {
  if (!Number.isFinite(yaw) || yaw < input.domain[0] - EPS || yaw > input.domain[1] + EPS) {
    throw new RangeError('Yaw outside declared search domain');
  }
  let taskMin = Infinity, spillMax = -Infinity, taskId, spillId;
  for (const p of model.receptors) {
    const e = rayLux(model, p, yaw);
    if (p.surface === 'task' && e < taskMin) { taskMin = e; taskId = p.id; }
    if (p.surface === 'spill' && e > spillMax) { spillMax = e; spillId = p.id; }
  }
  return { aim: yaw, taskMin, taskId, spillMax, spillId };
}

function classify(input, intervals, aim, allowance) {
  if (!Number.isFinite(aim) || !Number.isFinite(allowance) || allowance < 0) throw new RangeError('Invalid yaw or allowance');
  const [lo, hi] = input.domain;
  if (aim < lo || aim > hi) throw new RangeError('Nominal outside declared search domain');
  const component = intervals.find(([a, b]) => aim >= a - EPS && aim <= b + EPS);
  if (!component) return { state: 'nominal fails', component: null, symmetric_deg: null, allowance: 'fails at nominal' };
  const minus = Math.max(0, aim - component[0]), plus = Math.max(0, component[1] - aim);
  const limited = [Math.abs(component[0] - lo) < EPS, Math.abs(component[1] - hi) < EPS];
  const allowanceFits = allowance <= Math.min(minus, plus) + EPS;
  const knownFailure = aim - allowance < component[0] - EPS && !limited[0] ||
    aim + allowance > component[1] + EPS && !limited[1];
  return { state: component[1] - component[0] <= EPS ? 'only nominal point'
      : limited.some(Boolean) ? 'domain-limited component' : 'bounded component',
    positive_symmetric_tolerance_supported: Math.min(minus, plus) > EPS,
    component, minus_deg: minus, plus_deg: plus, symmetric_deg: Math.min(minus, plus),
    domain_limited_sides: limited,
    allowance: allowanceFits ? 'passes throughout' : knownFailure ? 'fails within allowance' : 'unresolved outside search domain' };
}

module.exports = { prepare, rayLux, positiveSet, intersect, allowed, summarize, classify };
