# First stable release execution plan

Status: historical 0.2.0 execution record, including the owner-authorized
publication on 2026-12-03. The 0.2.0 commands below refer to an isolated checkout
of `61b90c01aeb65208d9137c6c4998452ed6f43cb9`; they are not commands for the
current 0.2.1 source tree. Consult the current VERSION and README for new releases.

**Goal:** Publish Aikya Forge v0.2.0 with genuine reviewed provider evidence, verified native assets and working public installers.

**Architecture:** Preserve the existing separation between technical integration and publication readiness. Capture real trials against the exact packaged runtime, commit reviewed evidence through develop and publish from main using the existing Forge workflow.

**Tech stack:** Python acceptance CLI, Pi runtime, GitHub Actions, native distributions and GitHub Pages.

**Spec:** [Provider acceptance procedure](../validation/forge-provider-procedure.md) and [automatic release contract](../deployment/automatic-releases.md).

## Constraints

- Execute real authenticated trials in the separately agreed environment; no provider calls or paid work are authorized by this planning document.
- Preserve VERSION 0.2.0 unless the final release contract requires a deliberate reviewed change. Never invent evidence, move existing tags or overwrite published assets.
- Use the existing checkout and develop for necessary changes. Do not create worktrees or enable the retired legacy release workflow.
- Keep secrets, prompts and project paths out of the committed evidence.
- No release is approved by a passing local test or by this plan.

## Review focus

- Source changes after trials: recalculate the packaged-runtime fingerprint and repeat affected trials if it changes.
- Unknown, incomplete or cumulative usage: retain it as diagnostic evidence; never count it as an independent positive observation.
- Native artifacts expire: prepare the same source again rather than substituting artifacts from another commit.
- Tag or release creation partially succeeds: inspect the exact state before retrying; preserve immutable provenance.
- Pages fails after publication: recover installers from the existing release assets without rebuilding or republishing that release.

## 1. Freeze and prepare the candidate

**Files:** VERSION, CHANGELOG.md, scripts/ci/release_contract.py, .github/workflows/forge-release.yml.

- [x] Confirm the intended main snapshot and that VERSION and its matching changelog section describe the final release. Include relevant Unreleased entries in the release section before final preparation.
- [x] Check the latest preparation run and retained artifacts; inspect failed stages only when diagnosing an existing failure.
- [x] Validate the final version contract with `python scripts/ci/release_contract.py check` in the contributor environment.
- [x] Finish any necessary runtime correction on develop before running real acceptance; record the final packaged-runtime fingerprint using `python scripts/ci/forge_release_gate.py --fingerprint`.

**Exit:** Installable, technically validated candidate with a recorded runtime identity. Publication remains blocked.

## 2. Execute real-provider acceptance externally

**Files:** aikya/docs/validation/forge-provider-procedure.md and private disposable trial projects.

- [ ] Install the verified managed candidate in the agreed external environment. Fix provider, model, effort, task, cache conditions and finite call/token/time limits.
- [ ] Run three independent positive comparative trials using separate pristine copies of the same project and separate local ledgers. Record comparison conditions and measured outcomes; do not promise a token saving.
- [ ] Cover all nine required checks: positive_budget, exhaustion, unknown_usage, cancellation, compaction, resumption, independent_review, quota_provenance and comparative_trials.
- [ ] Validate real terminal resizing, themes, confirmations, cancellation and restart on intended native hosts. Document unavailable hosts honestly.
- [ ] Export once per independent project with `aikya acceptance export --target /absolute/project --output aikya/docs/validation/observation-01.json`, using a fresh filename per trial.

**Exit:** At least three genuine, complete independent positive observations, separate scenario evidence and an independent review. Local exports alone cannot establish provider provenance.

## 3. Assemble and validate the reviewed dossier

**Files:** aikya/docs/validation/forge-provider-acceptance.json, reviewed observation JSON files under the same directory, aikya/docs/indice.md.

- [ ] Inspect exports for privacy, exact version/fingerprint, complete usage and independent trial provenance. Keep exported `provider_verified=false` unchanged.
- [ ] Record actual review results, cache conditions, observation paths and a substantive human review note. Set accepted only after every required scenario passes.
- [ ] Run `python scripts/ci/forge_release_gate.py --version 0.2.0 --report /absolute/source/aikya/docs/validation/forge-provider-acceptance.json` against the final candidate. Require successful strict validation.
- [ ] If changing gate or planner behavior is necessary, first reproduce that defect in tests/test_forge_release_gate.py or tests/test_forge_release_plan.py, apply the minimal correction and verify those tests. Do not relax the publication requirements.

**Exit:** A genuine reviewed dossier accepted by the strict gate for the final runtime.

## 4. Integrate the evidence

- [ ] Commit the reviewed dossier and any necessary release-note changes on develop; run appropriate checks for the actual diff.
- [ ] Review the develop-to-main PR and confirm that packaged source still matches the tested fingerprint. Repeat real trials if runtime identity changed.
- [ ] Integrate through the approved PR process. Do not claim that accepting the JSON proves the truth of the external trials.

**Exit:** main contains the final release contract and its reviewed evidence.

## 5. Publish using the canonical workflow

**File:** .github/workflows/forge-release.yml.

- [x] Confirm an authorized publication path. On 2026-12-03 the owner explicitly authorized a one-time operator publication exception for v0.2.0 while real-provider readiness remains pending. Automated readiness requirements for subsequent new releases are unchanged.
- [x] Verify completed technical checks, all seven native builds and same-commit assembly; rehash the original artifact files and verify every uploaded asset digest. The owner waived the pending provider condition for this publication only; no provider trial was recorded as passed.
- [x] Confirm tag v0.2.0 points to the intended source commit, the stable GitHub release contains all expected assets and checksums, and Pages deploys from those published bytes.

**Exit:** The tag, release and installer site exist with consistent source identity.

## 6. Validate the public installation path

- [x] Verify public install.sh, install.ps1.txt and provenance.json against the published release bytes.
- [x] Confirm the published distribution reuses the exact candidate whose clean installation, version reporting and lifecycle passed on all seven native CI targets. Check the public shell entry's inert --dry-run output; no new cross-platform installation or human visual review is claimed.
- [x] Record observed results under aikya/docs/validation/ and update the index. Recover Pages from the original published release as described in the release contract.

**Exit:** Public installation resolves to the intended release and validation records contain observed results only.

## Execution boundary

Candidate preparation and local validation can proceed in this workspace. Actual provider acceptance requires the agreed external test environment and an independent reviewer; this is the dependency that currently prevents publication. Trial duration and provider cost depend on the chosen models, workloads and explicit limits; no reliable amount has been measured here.

## Execution record: 2026-11-26

Candidate preparation is complete. Main preparation run 45670440963 succeeded,
including verification, all seven native targets and assembly; publication and
Pages were skipped. Recent notes were consolidated into v0.2.0, the version
contract passed, and 45 focused local tests passed. No runtime correction was
needed. Runtime fingerprint remains
`94d041b3571f2d5d8c51445613cd2cb898ebd77cd19d330d20743c923e703dbe`.
An external packet was generated with no provider calls and its ZIP was verified.
See the [handoff](../deployment/forge-0.2.0-external-trials.md) and
[validation record](../validation/2026-11-26-first-stable-release-preparation.md).
At that preparation checkpoint, steps 2 through 6 remained open pending genuine
externally reviewed evidence; no dossier had been accepted or release published.

## Subsequent owner-authorized publication: 2026-12-03

The owner subsequently authorized a one-time publication exception while real
provider trials remain pending. v0.2.0 was published from the original verified
main candidate, after validating all local checksums and all 17 remote upload
digests. The tag and public release now exist. Provider trial and dossier tasks
remain incomplete; publication is not provider acceptance. The automated gate for
future new releases is unchanged. See the
[publication record](../validation/2026-12-03-first-release-exception.md) for exact
source identity, authorization, release URL and installer deployment results.

GENERATED BY AIKYA FORGE
