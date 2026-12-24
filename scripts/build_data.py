#!/usr/bin/env python3
"""Generate web/data/study.json for berksons-paradox-hospital-selection-trap."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "berkson-v1",
  "pairs": [
    {
      "id": "rare_5",
      "label": "Two 5% traits (e.g. rare conditions)",
      "pa": 0.05,
      "pb": 0.05
    },
    {
      "id": "std_15",
      "label": "Two 15% traits (hospital classic)",
      "pa": 0.15,
      "pb": 0.15
    },
    {
      "id": "common_30",
      "label": "Two 30% traits (common conditions)",
      "pa": 0.3,
      "pb": 0.3
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
