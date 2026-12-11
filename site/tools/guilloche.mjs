// Draws the guilloche plates the site prints on its security paper.
// Run: node tools/guilloche.mjs   (writes assets/guilloche-rosette.svg and assets/guilloche-band.svg)
// Plain Node, no dependencies. The output is committed; nothing runs in the browser.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const out = (name, svg) => writeFileSync(join(here, '..', 'assets', name), svg);
const f = (n) => n.toFixed(1);

// Rosette: a family of epitrochoids, each a closed path, rotated through a few degrees.
function rosette(size = 640) {
  const c = size / 2;
  const paths = [];
  const layers = [
    { R: 196, r: 14, d: 62, turns: 1, copies: 12, op: 0.55 },
    { R: 150, r: 10, d: 44, turns: 1, copies: 9, op: 0.45 },
    { R: 96, r: 8, d: 30, turns: 1, copies: 7, op: 0.4 },
  ];
  for (const L of layers) {
    for (let k = 0; k < L.copies; k++) {
      const rot = (k / L.copies) * (2 * Math.PI / ((L.R + L.r) / L.r));
      let d = '';
      const steps = 260;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * 2 * Math.PI * L.turns;
        const x = (L.R + L.r) * Math.cos(t) - L.d * Math.cos(((L.R + L.r) / L.r) * t);
        const y = (L.R + L.r) * Math.sin(t) - L.d * Math.sin(((L.R + L.r) / L.r) * t);
        const xr = x * Math.cos(rot) - y * Math.sin(rot) + c;
        const yr = x * Math.sin(rot) + y * Math.cos(rot) + c;
        d += (i ? 'L' : 'M') + f(xr) + ' ' + f(yr);
      }
      paths.push('<path d="' + d + 'Z" stroke-opacity="' + L.op + '"/>');
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" fill="none" stroke="currentColor" stroke-width="0.6">' + paths.join('') + '</svg>\n';
}

// Band: interleaved sine strands, the border of a certificate.
function band(w = 1200, h = 56) {
  const paths = [];
  const strands = 9;
  for (let s = 0; s < strands; s++) {
    const phase = (s / strands) * Math.PI * 2;
    let d = '';
    for (let x = 0; x <= w; x += 4) {
      const y = h / 2 + Math.sin(x / 19 + phase) * (h * 0.32) * Math.cos(x / 157 + phase / 3);
      d += (x ? 'L' : 'M') + f(x) + ' ' + f(y);
    }
    paths.push('<path d="' + d + '"/>');
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="0.7">' + paths.join('') + '</svg>\n';
}

out('guilloche-rosette.svg', rosette());
out('guilloche-band.svg', band());
