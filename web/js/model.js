export function berksonHospital(pa = 0.15, pb = 0.15) {
  // Independent A & B; admitted iff A OR B
  const pAB = pa * pb;
  const pAonly = pa * (1 - pb);
  const pBonly = (1 - pa) * pb;
  const pB_given_A = pAB / (pAB + pAonly); // equals exact pb
  const pB_given_notA = pBonly / pBonly;   // equals exact 1.0! (extreme collider)
  // Smooth version with background admission rate bg = 0.03
  const bg = 0.03;
  const a1b1 = pa * pb;
  const a1b0 = pa * (1 - pb);
  const a0b1 = (1 - pa) * pb;
  const a0b0 = (1 - pa) * (1 - pb) * bg;
  const pbA = a1b1 / (a1b1 + a1b0);
  const pbNotA = a0b1 / (a0b1 + a0b0);
  return { pB_given_A: pbA, pB_given_notA: pbNotA, oddsRatio: (a1b1 * a0b0) / (a1b0 * a0b1) };
}
