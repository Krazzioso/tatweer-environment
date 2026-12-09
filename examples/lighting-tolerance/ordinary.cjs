'use strict';

// Stand-alone worksheet equivalent. World bearing and positive yaw run from C0
// toward C90. Rotation about vertical changes C only; gamma is fixed per row.
const ANGLE_EPS = 1e-10;
const LUX_EPS = 1e-10;
const radians = degrees => degrees * Math.PI / 180;

function within(value, lo, hi, label) {
  if (!Number.isFinite(value) || value < lo - ANGLE_EPS || value > hi + ANGLE_EPS) {
    throw new RangeError(label + ' ' + value + ' outside [' + lo + ', ' + hi + ']');
  }
  return Math.min(hi, Math.max(lo, value));
}

function grid(lo, hi, step) {
  if (!(step > 0) || !Number.isFinite(step)) throw new RangeError('Invalid grid step');
  const points = [];
  for (let i = 0; lo + i * step < hi - ANGLE_EPS; i++) {
    points.push(Number((lo + i * step).toFixed(10)));
  }
  points.push(hi);
  return points;
}

function bracket(axis, value, label) {
  value = within(value, axis[0], axis.at(-1), label);
  let left = 0;
  let right = axis.length - 1;
  while (right - left > 1) {
    const mid = Math.floor((left + right) / 2);
    if (axis[mid] <= value) left = mid;
    else right = mid;
  }
  return [left, (value - axis[left]) / (axis[right] - axis[left])];
}

function prepare(input, p, planes) {
  const h = input.height - (p.z ?? 0);
  if (!(h > 0)) throw new RangeError('Receptor must be below the optical centre');
  const angle = radians(p.gamma);
  const cosine = Math.cos(angle);
  if (p.surface !== 'task' && p.surface !== 'spill') throw new Error('Unknown receiver normal');
  const incidence = p.surface === 'task' ? cosine : Math.sin(angle);
  const factor = incidence * cosine * cosine / (h * h);
  const [g, fraction] = bracket(input.photometry.gamma, p.gamma, 'gamma');
  // Columns after each printed C label are cd in increasing gamma order.
  const illuminances = input.photometry.rows.map(row =>
    (row[1 + g] + fraction * (row[2 + g] - row[1 + g])) * factor);
  return {
    p,
    at(yaw) {
      const [c, t] = bracket(planes, p.bearing - yaw, 'photometric C');
      return illuminances[c] + t * (illuminances[c + 1] - illuminances[c]);
    }
  };
}

function pointLux(input, p, yaw) {
  within(yaw, ...input.domain, 'yaw');
  return prepare(input, p, input.photometry.rows.map(row => row[0])).at(yaw);
}

function pointsFor(input, spatialStep) {
  const task = input.task;
  const isCoarse = spatialStep === 'coarse';
  const cAxis = grid(...task.bearing, isCoarse ? (task.bearing[1] - task.bearing[0]) / 2 : spatialStep);
  const gAxis = grid(...task.gamma, isCoarse ? (task.gamma[1] - task.gamma[0]) / 2 : spatialStep);
  const points = [];
  for (const bearing of cAxis) {
    for (const gamma of gAxis) {
      points.push({ id: 'T(' + bearing + ',' + gamma + ')', surface: 'task', z: 0, bearing, gamma });
    }
  }
  return points.concat(input.spill.points);
}

function merge(ranges, low, high) {
  if (low > high + ANGLE_EPS) return;
  if (low > high) low = high = (low + high) / 2;
  const last = ranges.at(-1);
  if (last && low <= last[1] + ANGLE_EPS) last[1] = Math.max(last[1], high);
  else ranges.push([low, high]);
}

function solve(input, spatialStep, gridSteps = [0.25, 0.05]) {
  const [lo, hi] = input.domain;
  const planes = input.photometry.rows.map(row => row[0]);
  const rows = pointsFor(input, spatialStep).map(p => prepare(input, p, planes));
  function summary(yaw) {
    within(yaw, lo, hi, 'yaw');
    let taskMin = Infinity, spillMax = -Infinity, taskId, spillId;
    for (const row of rows) {
      const lux = row.at(yaw);
      if (row.p.surface === 'task' && lux < taskMin) {
        taskMin = lux;
        taskId = row.p.id;
      }
      if (row.p.surface === 'spill' && lux > spillMax) {
        spillMax = lux;
        spillId = row.p.id;
      }
    }
    return { aim: yaw, taskMin, spillMax, taskId, spillId };
  }

  // Ordinary discrete settings: record all consecutive runs of passing samples.
  const samples = {};
  for (const step of gridSteps) {
    const ranges = [];
    let inRun = false;
    const angles = grid(lo, hi, step);
    for (const yaw of angles) {
      const { taskMin, spillMax } = summary(yaw);
      const pass = taskMin >= input.task.min - LUX_EPS && spillMax <= input.spill.max + LUX_EPS;
      if (pass && !inRun) ranges.push([yaw, yaw]);
      if (pass && inRun) ranges.at(-1)[1] = yaw;
      inRun = pass;
    }
    samples[String(step)] = { count: angles.length, ranges };
  }

  // Add every in-domain lookup breakpoint from every receptor. Within each
  // adjacent pair, every worksheet row is linear even if the limiting row
  // changes. Solve every individual inequality before retaining a cell.
  const bounds = new Set([lo, hi]);
  for (const { p } of rows) {
    for (const c of planes) {
      const yaw = p.bearing - c;
      if (yaw > lo && yaw < hi) bounds.add(yaw);
    }
  }
  const knots = [...bounds].sort((a, b) => a - b);
  const intervals = [];
  function margin(row, yaw) {
    const lux = row.at(yaw);
    const m = row.p.surface === 'task' ? lux - input.task.min : input.spill.max - lux;
    return Math.abs(m) < LUX_EPS ? 0 : m;
  }
  for (let i = 1; i < knots.length; i++) {
    const a = knots[i - 1], b = knots[i];
    let left = a, right = b;
    for (const row of rows) {
      const ma = margin(row, a), mb = margin(row, b);
      if (ma < 0 && mb < 0) { left = Infinity; break; }
      if (ma < 0 || mb < 0) {
        const root = a + (b - a) * ma / (ma - mb);
        if (ma < 0) left = Math.max(left, root);
        else right = Math.min(right, root);
      }
      if (left > right + ANGLE_EPS) break;
    }
    merge(intervals, left, right);
  }
  return { intervals, samples, nominals: input.nominal.map(summary) };
}

module.exports = { solve, pointLux };
