# SPDX-License-Identifier: AGPL-3.0-only
"""Validate build identity offline. Reviewers verify public access per SUBMISSIONS.md."""
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

# Only the pre-policy measurements qualify for historical display. A replacement
# under an existing slug must satisfy the same rules as any other new result.
HISTORY = json.loads(Path(__file__).with_name("historical_builds.json").read_text())
DENIED = {"private", "unreleased", "unavailable"}


def public_source(entry):
    url = entry.get("source_url")
    if not isinstance(url, str) or re.search(r"[\s\\]", url):
        raise ValueError("source_url must link to the public build or recipe")
    parsed = urlsplit(url)
    if (not url.startswith("https://") or not parsed.hostname or parsed.username is not None
            or not parsed.path.strip("/")):
        raise ValueError("source_url must be an HTTPS build or recipe link")
    revision = entry.get("build_revision")
    if not isinstance(revision, str) or not re.fullmatch(r"[a-fA-F0-9]{40}|sha256:[a-fA-F0-9]{64}", revision):
        raise ValueError("build_revision must be a full Git SHA or sha256: artifact digest")
    if parsed.hostname in {"github.com", "www.github.com", "huggingface.co"}:
        parts = parsed.path.strip("/").split("/")
        if len(parts) < 4 or parts[2] not in {"blob", "tree", "commit", "releases", "resolve"}:
            raise ValueError("source_url must identify a versioned recipe or release, not a repository home")
        ref = parts[3]
        if parts[2] == "releases":
            if ref not in {"tag", "download"} or len(parts) < 5:
                raise ValueError("source_url must identify a specific release")
            ref = parts[4]
        if not ref or ref.lower() in {"main", "master", "head", "latest", "dev"}:
            raise ValueError("source_url must identify a specific revision")
        if re.fullmatch(r"[0-9a-fA-F]{40}", ref) and revision.lower() != ref.lower():
            raise ValueError("source_url commit differs from build_revision")
    return url


def metadata(entry, result_bytes, serving_engine=""):
    old = HISTORY.get(entry["id"])
    if old and hashlib.sha256(result_bytes).hexdigest() == old["result_sha256"]:
        access = old["access"]
        if access not in DENIED | {"legacy", "reference"}:
            raise ValueError("invalid historical build classification")
        if any(k in entry for k in ("build_access", "build_revision", "base_engine")):
            raise ValueError("historical build corrections require maintainer review")
        return dict(base_engine=old["base_engine"], build_access=access,
                    source_url="" if access in DENIED else entry.get("source_url", ""))
    if entry.get("build_access") != "public":
        raise ValueError("new runs require a public measured build (build_access=public). See SUBMISSIONS.md")
    # Reject explicit contradictions in the build description. Private networking
    # or private test data alone say nothing about access to the serving build.
    description = f"{serving_engine}\n{entry.get('engine_display', '')}"
    if re.search(r"\bprivate (?:[\w'.-]+ ){0,4}(?:build|engine|overlay|preview)\b"
                 r"|\b(?:unreleased|unpublished)\b", description, re.I):
        raise ValueError("build description contradicts public access. See SUBMISSIONS.md")
    base = entry.get("base_engine")
    if "base_engine" not in entry or (base is not None and (
            not isinstance(base, str) or len(base) > 100 or not base.strip()
            or base != base.strip() or not base.isprintable()
            or base.lower() in {"unknown", "none", "n/a", "private", "tbd"})):
        raise ValueError("base_engine must name the upstream engine, or be null for a standalone engine")
    return dict(base_engine=base, build_access="public", source_url=public_source(entry),
                build_revision=entry["build_revision"])
