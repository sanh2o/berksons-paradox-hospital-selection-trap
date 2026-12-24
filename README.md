# Berkson’s Collider Selection Trap

**Question:** How can two completely unrelated diseases appear NEGATIVELY correlated inside hospital charts?

> Exact 2×2 collider conditioning: admitting anyone with A OR B makes P(B|A, admitted) < P(B|not A, admitted) even when A and B are independent!

Part of the open-calculation Tier 3 series (`#398`, `Meta-patterns & edge of civilization`). Parent scaffold: `PlaceboAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/berksons-paradox-hospital-selection-trap/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Illustrates pure OR-gate selection; real collider bias varies continuously with admission probabilities.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
