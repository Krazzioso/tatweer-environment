'use strict';
// Optional provenance check against the external source file; never writes it.
const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const input = require('./input.json');
const arg = process.argv[2];
if (!arg) throw Error('Pass the pinned .ies filename or - for standard input');
const bytes = fs.readFileSync(arg === '-' ? 0 : arg);
const hash = crypto.createHash('sha256').update(bytes).digest('hex');
assert.equal(hash, input.source.sha256, 'Source SHA-256 differs');
const blob = crypto.createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
assert.equal(blob, input.source.blob);
const text = bytes.toString('ascii');
assert.ok(text.includes('[LUMINAIRE] 84659K4 (Preliminary)'));
const n = text.split('TILT=NONE')[1].trim().split(/\s+/).map(Number);
const [heads, lampLumens, multiplier, ng, nc, type] = n;
assert.deepEqual([heads, lampLumens, multiplier, ng, nc, type], [1, -1, 1, 37, 37, 1]);
const g = n.slice(13, 13 + ng);
const c = n.slice(13 + ng, 13 + ng + nc);
const cd = n.slice(13 + ng + nc);
assert.equal(cd.length, ng * nc);
const at = (plane, tilt) => cd[c.indexOf(plane) * ng + g.indexOf(tilt)] * multiplier;
for (const [plane, ...values] of input.photometry.rows) {
  assert.deepEqual(values, input.photometry.gamma.map(tilt => at(plane, tilt)));
}
// The whole-file hashes above pin the original values. Check orientation
// and peak location directly without embedding extra intensities here.
assert.deepEqual(g, Array.from({length: ng}, (_, i) => 2.5 * i));
assert.deepEqual(c, Array.from({length: nc}, (_, i) => 90 + 5 * i));
assert.ok(cd.every(value => Number.isFinite(value) && value >= 0));
assert.ok(at(90, 50) > at(270, 50));
assert.equal(at(155, 60), Math.max(...cd));
assert.equal(cd.filter(value => value === at(155, 60)).length, 1);
const rad = Math.PI / 180;
let halfFlux = 0;
// Integrate I(C,gamma) sin(gamma) over each bilinear patch. Averaging
// adjacent C planes is exact in C; integrate the linear gamma term analytically.
for (let j = 0; j < nc - 1; j++) {
  for (let i = 0; i < ng - 1; i++) {
    const a = g[i] * rad, b = g[i + 1] * rad;
    const ia = (at(c[j], g[i]) + at(c[j + 1], g[i])) / 2;
    const ib = (at(c[j], g[i + 1]) + at(c[j + 1], g[i + 1])) / 2;
    const slope = (ib - ia) / (b - a);
    halfFlux += (c[j + 1] - c[j]) * rad * (ia * (Math.cos(a) - Math.cos(b)) +
      slope * (Math.sin(b) - Math.sin(a) - (b - a) * Math.cos(b)));
  }
}
assert.ok(Math.abs(2 * halfFlux - 9600) < 1);
console.log(JSON.stringify({ bytes: bytes.length, sha256: hash, git_blob: blob,
  verified_extract_cells: input.photometry.rows.length * input.photometry.gamma.length,
  half_domain_lm: halfFlux, reflected_downward_lm: 2 * halfFlux }));
