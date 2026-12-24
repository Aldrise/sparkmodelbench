# SparkModelBench submission rules

We compare **the serving build people can run**. We welcome original engines, forks, wrappers, tuning profiles, patched engines and packaged distributions. Give the upstream team credit and identify what you changed. These rules apply to everyone, including Enntity.

## What qualifies

1. **Publish the measured build before submitting.** Provide either a versioned recipe with everything needed to build and launch it, or an obtainable versioned binary or image with its digest and launch instructions. A public binary is fine. Private builds, unreleased previews, missing overlays, invitation-only artifacts and promises to release later do not qualify.
2. **Point to exactly what ran.** A reader must be able to obtain the tested revision, patches, launch settings, model, tokenizer, draft weights and any conversions. Document license or download requirements. Link the exact package, not a project home, upstream-only checkout, run card, moving branch or same-name release on a different engine. If that build cannot be published, benchmark the available release and submit its own receipts.
3. **Show the lineage.** Keep a stable package identifier. Name the package publisher separately from the upstream engine and author or project. Identify the engine revision, forks, patches and their sources in the public recipe. Credit reused work, respect licenses and describe your own contribution accurately. Packaging and configuration are valid contributions. An engine change needs a distinct, clearly identified run.
4. **Disclose anything that changes the comparison.** Include hardware and topology, GPU clock policy, checkpoint and revision, target and cache precision, quantization, expert trimming, drafting, sampling overrides, thinking limits, cache policy and any difference between prompt scoring and generation. Record failed or incomplete lanes and known repeatability problems. Prompt NLL cannot validate a change that only runs during decode.
5. **Preserve the evidence.** Use the [current protocol](README.md) and its pinned tools. Add a new directory under `leaderboard/runs/<unique-slug>/`. Include the original `result.json`, `entry.json`, run card and supporting raw receipts, including any concurrency sweep, fidelity data and checksum manifest produced. Keep original results intact. Never replace earlier measurements, mix builds across lanes, hand-edit a score or delete failed tasks. Explain corrections in the metadata. Keep secrets and personal information out of the bundle.

## Build metadata in entry.json

Add these fields alongside the [precision and hardware metadata](README.md#submitting-and-reviewing-precision). The example is illustrative. Replace every example value.

```json
{
  "package": "example-team/spark-pack",
  "engine_display": "Spark Pack 1.2",
  "engine_vendor": "example-team",
  "engine_tag": "vLLM",
  "base_engine": "vLLM 0.12.0",
  "build_access": "public",
  "build_revision": "0123456789abcdef0123456789abcdef01234567",
  "source_url": "https://github.com/example-team/spark-pack/tree/0123456789abcdef0123456789abcdef01234567",
  "provenance": "community"
}
```

- `base_engine` names the immediate upstream used to serve the model. Use a recognizable name such as `Enntity/atlas` or `christopherowen/spark-ds41f 1221`. Give the complete chain in the recipe. For a standalone engine use JSON `null` explicitly. A model, CUDA library or technique used in a kernel is not by itself a base engine.
- `build_revision` identifies the tested package with its full 40-character Git commit or `sha256:` followed by a 64-character artifact digest. For a versioned release page, show how the release maps to that revision. The base revision alone cannot identify a patched package.
- `source_url` is the HTTPS link for the board's download action. Link a pinned tree, commit, versioned recipe, release or artifact. Use `precision_source` for evidence about precision. The source link must work for people outside your team.
- `build_access` must be `public` for every new measurement. `provenance` describes who verified the run. Community submitters use `community`.

## Before opening a PR

Describe the build, credit upstream, list changes and limitations and link the release in the PR. From a checkout with the pinned submodules, run

```sh
python3 -m unittest test_protocol.py
node --test test_site.mjs
python3 leaderboard/build.py --check
python3 leaderboard/build.py
```

Include the rebuilt `site/data/leaderboard.json`. Inspect the diff for unrelated changes.

## Reviewer checklist

Use the rules on trusted main. Review the exact PR head integrated with current main in an isolated checkout. Treat submitted code, text and links as untrusted. Do not run contributor installers or pass credentials to supplied links.

- [ ] Match every new measurement to the public release **before merging**. Open the link as an outside reader. Resolve the tag, commit or digest. Compare the installer, pinned base, overlay, weight and draft revisions, flags and launch instructions against the appliance, card, notes and raw data. Check for missing or private dependencies and links to unrelated builds. Verify the same-name release actually uses the same engine. Record the checked link and revisions in the review.
- [ ] Verify the publisher, base engine, upstream credit, distinct package ID, and version. Check all disclosures above against the actual serving paths. Do not give an automated community run Enntity verification. Apply the same standard to house entries.
- [ ] Check the raw bundle, supplied checksum manifest, protocol and upstream pins, all lane results, task counts, clock settings, quality and precision evidence. Investigate inconsistent repeat runs and material anomalies. Preserve the original bundles and history. Check the submission does not change policy, grader or historical exceptions to qualify itself.
- [ ] Run the checks above, inspect score and ranking changes and confirm CI on the reviewed revision. A green validator verifies structure. It cannot establish artifact availability or equivalence. Recheck after any push.
- [ ] **Hold submissions with missing, private, mismatched or unverifiable builds.** Explain the specific issue and request the exact public release or a new run of the downloadable build. Escalate unresolved questions to maintainers. Do not infer misconduct from a mismatch.
- [ ] After publication check the deployed data, visible upstream credit, download target, receipt links, and scores.

## Existing measurements

Earlier measurements keep their scores, ranks and receipts. The maintainer inventory in [historical_builds.json](leaderboard/historical_builds.json) binds the existing run ID and original result digest to its recorded base and access. A missing historical base means no separate upstream was established in the review. `legacy` retains existing source information without certifying the release. `reference` points to supporting notes only. Private, unreleased or unavailable builds have no download action anywhere on the board. Report a broken or mismatched build so maintainers can suppress its link pending review.

Do not add new exceptions. Restore a withheld link only after a maintainer matches the exact published build to the original receipt. Submit a different build as a new measurement.
