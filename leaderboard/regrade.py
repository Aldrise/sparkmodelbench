#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-only
"""Regrade a run's saved RigMark Quality receipts with the pinned grader.

Usage: python3 leaderboard/regrade.py leaderboard/runs/RUN

No model is called. The recorded tool calls rebuild each result, the pinned
grader checks it, and quality_review.json records the outcome. The original
receipts are not changed. Coding tasks need Docker and the runtime image.
"""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
import tempfile

SUITE = Path(__file__).resolve().parent.parent / "upstream" / "rigmark-quality"
sys.path.insert(0, str(SUITE))
from quality_suite import cli, runtime, tasks, tools  # noqa: E402

DOCKER_TASKS = {"python-expiry", "node-idempotency", "go-worker-pool",
                "go-transfer-ledger", "statement-redact"}


def receipts(run_dir):
    return sorted((Path(run_dir) / "quality").glob("*.json"))


def regrade(path):
    receipt = json.loads(path.read_text())
    task = receipt["task"]
    with tempfile.TemporaryDirectory(prefix="smb-regrade-") as directory:
        workspace = cli.make_workspace(task, Path(directory), None)
        box = tools.ToolBox(task, workspace, runtime.DEFAULT_IMAGE)
        for call in receipt["calls"]:
            # Test runs do not change the submission, so there is no need to repeat them.
            if call["name"] != "run_tests":
                box.call(call["name"], call["arguments"])
        if task in DOCKER_TASKS:
            for name in tasks.TASKS[task]["editable"]:
                if sha256((workspace / name).read_bytes()).hexdigest() != receipt["changes"][name]["sha256"]:
                    raise ValueError(f"{path.name}: rebuilt {name} differs from the receipt")
            checks, _ = cli.grade_coding(task, workspace, runtime.DEFAULT_IMAGE, None)
        else:
            if [c["result"] for c in box.calls] != [c["result"] for c in receipt["calls"]]:
                raise ValueError(f"{path.name}: replayed tool results differ from the receipt")
            checks = box.grade(receipt["answer"])
    return {"checks": checks, "turns": receipt["steps"],
            "sha256": sha256(path.read_bytes()).hexdigest()}


def main(run_dir):
    grader = subprocess.check_output(["git", "-C", str(SUITE), "rev-parse", "HEAD"], text=True).strip()
    if subprocess.check_output(["git", "-C", str(SUITE), "status", "--porcelain"], text=True).strip():
        raise SystemExit("The pinned grader has local changes.")
    review = {"reason": "protocol_4_regrade", "grader": grader,
              "tasks": {json.loads(p.read_text())["task"]: regrade(p) for p in receipts(run_dir)}}
    (Path(run_dir) / "quality_review.json").write_text(json.dumps(review, indent=2) + "\n")
    for task, row in review["tasks"].items():
        failed = [name for name, passed in row["checks"].items() if not passed]
        print(f"{task}: {'fail ' + ', '.join(failed) if failed else 'pass'}")


if __name__ == "__main__":
    main(sys.argv[1])
