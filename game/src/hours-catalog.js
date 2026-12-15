// Central Hour Catalog & Automated Structural Integrity Verifier (`verifyAllHours`)
import { ACT1_HOURS } from './scenes-act1.js';
import { ACT2_HOURS } from './scenes-act2.js';
import { ACT3_HOURS } from './scenes-act3.js';
import { ACT4_HOURS } from './scenes-act4.js';

export const HOURS_CATALOG = [
  ...ACT1_HOURS,
  ...ACT2_HOURS,
  ...ACT3_HOURS,
  ...ACT4_HOURS,
];

export function verifyAllHours() {
  const expectedCounts = [10, 10, 10, 12, 12, 12, 14, 14, 14, 16, 16, 16];
  const errors = [];
  let totalDiffs = 0;
  let minPairDist = Infinity;

  if (HOURS_CATALOG.length !== 12) {
    errors.push(`Expected 12 hours, got ${HOURS_CATALOG.length}`);
  }

  for (let i = 0; i < HOURS_CATALOG.length; i++) {
    const h = HOURS_CATALOG[i];
    if (h.id !== i) errors.push(`Hour ${i} id mismatch: ${h.id}`);
    if (h.diffs.length !== expectedCounts[i]) {
      errors.push(`Hour ${i} (${h.title}) diff count ${h.diffs.length} !== ${expectedCounts[i]}`);
    }
    totalDiffs += h.diffs.length;

    for (let a = 0; a < h.diffs.length; a++) {
      const da = h.diffs[a];
      if (da.x < 0.06 || da.x > 0.94 || da.y < 0.06 || da.y > 0.94) {
        errors.push(`Hour ${i} diff #${da.id} (${da.label}) out of safe bounds (${da.x}, ${da.y})`);
      }
      if (da.r < 0.04 || da.r > 0.065) {
        errors.push(`Hour ${i} diff #${da.id} unusual radius ${da.r}`);
      }
      for (let b = a + 1; b < h.diffs.length; b++) {
        const db = h.diffs[b];
        const dist = Math.hypot(da.x - db.x, da.y - db.y);
        if (dist < minPairDist) minPairDist = dist;
        if (dist < 0.10) {
          errors.push(`Hour ${i} overlap #${da.id} vs #${db.id}: dist=${dist.toFixed(4)} < 0.10`);
        }
      }
    }
  }

  if (totalDiffs !== 156) {
    errors.push(`Expected total 156 diffs, got ${totalDiffs}`);
  }

  return {
    ok: errors.length === 0,
    hours: HOURS_CATALOG.length,
    totalDiffs,
    minPairDist: Number(minPairDist.toFixed(4)),
    errors,
  };
}
