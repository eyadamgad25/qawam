"""Arm-shortening gate on MoVi jumping jacks: new people, front and side camera.

MoVi (Ghorbani et al., PLOS ONE 2021; doi 10.5683/SP2/JRHDRN; non-commercial
research, no redistribution) films people with two cameras synchronised with
motion capture. ``notebooks/movi_full_kaggle.ipynb`` writes the same .npz
format as Fit3D and runs this script inside the private Kaggle notebook.

Rules are fixed in docs/experiments.md (2026-12-15): units as in
fit3d_gate_eval.py; the cut-off for each person is chosen on everyone else as
the one that speaks most while its exact 95% upper bound is <= 0.10.

  py -3.14 ml\\eval\\movi_gate_eval.py --features FOLDER --out FOLDER
"""

from __future__ import annotations

import argparse
import csv
import json
import sys
from collections.abc import Callable, Sequence
from pathlib import Path
from typing import Any

import numpy as np

EVAL_DIR = Path(__file__).resolve().parent
for path in (str(EVAL_DIR.parent), str(EVAL_DIR)):
    if path not in sys.path:
        sys.path.insert(0, path)

from fit3d_gate_eval import build_units, load_videos  # noqa: E402
from gate_eval import auroc, person_rate_interval  # noqa: E402
from qawam_ml.rehab24 import REPO_ROOT  # noqa: E402
from qawam_ml.selective import binomial_cdf, clopper_pearson_upper  # noqa: E402

ALPHA = 0.10
MIN_COVERAGE = 0.20

Unit = dict[str, Any]


def cut_off(units: Sequence[Unit], signal: str) -> float | None:
    """Lowest cut-off (speaks most) whose spoken units have an exact 95% upper bound <= ALPHA."""
    seen = sorted((u for u in units if u["detected"]), key=lambda u: -u[signal])
    best, wrong = None, 0
    for n, unit in enumerate(seen, 1):
        wrong += unit["wrong"]
        tied = n < len(seen) and seen[n][signal] == unit[signal]
        if not tied and binomial_cdf(wrong, n, ALPHA) <= 0.05:  # same as clopper_pearson_upper <= ALPHA
            best = unit[signal]
    return best


def held_out(units: Sequence[Unit], signal: str) -> Callable[[Unit], bool]:
    """Speak/refuse decision for each unit, with the cut-off chosen on the other people."""
    cuts = {p: cut_off([u for u in units if u["person_id"] != p], signal) for p in {u["person_id"] for u in units}}
    return lambda u: bool(u["detected"]) and cuts[u["person_id"]] is not None and u[signal] >= cuts[u["person_id"]]


def summary(units: Sequence[Unit], speaks: Callable[[Unit], bool]) -> dict[str, Any]:
    spoken = [u for u in units if speaks(u)]
    wrong = sum(u["wrong"] for u in spoken)
    people = [[u["wrong"] for u in spoken if u["person_id"] == p] for p in sorted({u["person_id"] for u in spoken})]
    interval = person_rate_interval([(sum(w), len(w)) for w in people])
    return {
        "units": len(units), "spoken": len(spoken), "wrong": wrong,
        "coverage": round(len(spoken) / len(units), 3) if units else 0.0,
        "rate": round(wrong / len(spoken), 3) if spoken else None,
        "upper95": round(clopper_pearson_upper(wrong, len(spoken)), 4) if spoken else None,
        "people_spoken_to": interval["people"],
        "person_upper": interval["person_ci95"][1] if spoken else None,
    }


def passes(s: dict[str, Any]) -> bool:
    return bool(s["spoken"]) and s["upper95"] <= ALPHA and s["person_upper"] <= ALPHA and s["coverage"] >= MIN_COVERAGE


def build_report(units: Sequence[Unit], front_cut: float) -> dict[str, Any]:
    gates = {
        "always speak": lambda u: True,
        "arm shortening": held_out(units, "arm_short"),
        "facing the camera, cut-off from REHAB24-6": lambda u: bool(u["detected"]) and u["frontalness"] >= front_cut,
        "facing the camera, cut-off from the other people": held_out(units, "frontalness"),
    }
    seen = [u for u in units if u["detected"]]
    report: dict[str, Any] = {
        "people": len({u["person_id"] for u in units}),
        "not_detected": len(units) - len(seen),
        "auroc": {s: round(auroc([u[s] for u in seen], [1 - u["wrong"] for u in seen]), 3) for s in ("arm_short", "frontalness")},
        "gates": {},
    }
    for name, speaks in gates.items():
        overall = summary(units, speaks)
        report["gates"][name] = {"pass": passes(overall), "overall": overall} | {
            camera: summary([u for u in units if u["camera"] == camera], speaks) for camera in sorted({u["camera"] for u in units})}
    return report


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--features", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args(argv)
    units = build_units(load_videos(args.features), swap=False)  # sides checked on person 1
    if not units:
        print("no scored repetitions", file=sys.stderr)
        return 1
    rule = json.loads((REPO_ROOT / "rules" / "gate" / "view-rule.json").read_text(encoding="utf-8"))
    report = build_report(units, rule["front_pack_min_frontalness"])
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / "summary.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    with open(args.out / "units.csv", "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(units[0]))
        writer.writeheader()
        writer.writerows(units)
    print(f"{report['people']} people, not detected {report['not_detected']}, AUROC {report['auroc']}")
    for name, gate in report["gates"].items():
        print(f"\n{name}: {'PASS' if gate['pass'] else 'fail'}")
        for group, s in gate.items():
            if group != "pass":
                print(f"  {group}: spoke {s['spoken']}/{s['units']}, wrong {s['wrong']}, rate {s['rate']}, upper {s['upper95']}, by person {s['person_upper']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
