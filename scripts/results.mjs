import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { berksonHospital } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.pairs.map(p=>({ ...p, ...berksonHospital(p.pa, p.pb) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['pair,true_p,pb_given_a,pb_given_not_a,fake_odds_ratio', ...rows.map(r=>`${r.id},${r.pa},${r.pB_given_A.toFixed(2)},${r.pB_given_notA.toFixed(3)},${r.oddsRatio.toFixed(3)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Berkson’s Collider Selection Trap', '',
  `Conditioning on **admission (A OR B, 3% background other)** flips two **completely independent 15% diseases (true OR = 1.00)** into a massive **fake protective effect (OR = ${rows[1].oddsRatio.toFixed(2)})**: inside hospital charts, **P(B | A) = 15%** while **P(B | not A) = ${(rows[1].pB_given_notA*100).toFixed(1)}%**.`, '',
  '## What This Calculation Cannot Say',
  '- Berkson’s paradox also hits dating apps (‘attractive vs. kind’), college admissions (‘grades vs. sports’), and tech hiring.', ''
].join('\n'));
console.log('Wrote Berkson collider results');
