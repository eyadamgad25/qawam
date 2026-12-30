"""Tests for ml/eval/movi_gate_eval.py on made-up units."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "ml" / "eval"))

import movi_gate_eval as movi  # noqa: E402


def _units(wrong_front: int = 0) -> list[dict]:
    """20 people x 2 cameras x 4 reps: front is right with a long arm, side is wrong with a short one.

    wrong_front=1 makes the front view wrong too for every second person."""
    units = []
    for person in range(20):
        for camera in ("PG1", "PG2"):
            for rep in range(4):
                front = camera == "PG1"
                units.append({"person_id": person, "camera": camera, "detected": 1, "frontalness": 0.65 if front else 0.2,
                              "arm_short": (0.9 if front else 0.3) + person / 1000,
                              "wrong": int(not front or (person % 2 < wrong_front))})
    return units


def test_passes_when_the_signal_separates_the_cameras():
    report = movi.build_report(_units(), front_cut=0.5)
    gate = report["gates"]["arm shortening"]
    assert gate["pass"] and gate["PG1"]["spoken"] > 70 and gate["overall"]["wrong"] <= 2
    assert not report["gates"]["always speak"]["pass"]
    assert report["auroc"]["arm_short"] == 1.0


def test_stays_silent_when_errors_are_too_common():
    gate = movi.build_report(_units(wrong_front=1), front_cut=0.5)["gates"]["arm shortening"]
    assert not gate["pass"]


def test_cut_off_matches_the_exact_bound_and_ignores_undetected():
    units = _units()
    cut = movi.cut_off(units, "arm_short")
    spoken = [u for u in units if u["arm_short"] >= cut]
    assert movi.clopper_pearson_upper(sum(u["wrong"] for u in spoken), len(spoken)) <= movi.ALPHA
    missing = {"person_id": 99, "camera": "PG1", "detected": 0, "arm_short": None, "frontalness": 0.0, "wrong": 1}
    assert movi.cut_off([*units, missing], "arm_short") == cut
    assert movi.held_out([*units, missing], "arm_short")(missing) is False


def test_twenty_eight_clean_units_are_too_few_and_twenty_nine_enough():
    unit = {"person_id": 1, "camera": "PG1", "detected": 1, "arm_short": 0.9, "frontalness": 0.6, "wrong": 0}
    assert movi.cut_off([unit] * 28, "arm_short") is None
    assert movi.cut_off([unit] * 29, "arm_short") == 0.9
