# Forge 0.2.0 external trial handoff

Status: historical candidate handoff prepared on 2026-11-26. v0.2.0 was published
on 2026-12-03 with an explicitly authorized exception; real-provider and human
visual acceptance remain pending. This guide preserves that snapshot and does not
certify the external trials. Its 0.2.0 commands apply only to an isolated checkout
of commit `61b90c01aeb65208d9137c6c4998452ed6f43cb9`, not the current 0.2.1 tree.
Use the current README and VERSION for the release now being prepared.

## Candidate identity and availability

- Version: 0.2.0; published tag: v0.2.0.
- Successful main preparation: [run 45670440963](https://github.com/jlema0590/aikya-forge/actions/runs/45670440963).
- Prepared source commit: `61b90c01aeb65208d9137c6c4998452ed6f43cb9`.
- Packaged-runtime fingerprint: `94d041b3571f2d5d8c51445613cd2cb898ebd77cd19d330d20743c923e703dbe`.
- Universal candidate: [forge-reviewed-release artifact](https://github.com/jlema0590/aikya-forge/actions/runs/45670440963/artifacts/15063386910), approximately 1.70 GB compressed; API expiry observed as 2026-12-25 21:07 UTC. Recheck availability before transfer.
- Seven targets: macOS Intel/ARM, Windows x64/ARM, Linux GNU x64/ARM and Linux musl x64. Verification, each native job and assembly succeeded; publish and Pages were skipped.

These links identify the original GitHub Actions candidate artifacts. The same
native assets were subsequently published in stable release v0.2.0.
Repository access may require GitHub authentication. No provider credentials are
needed to download or install them. Changes restricted to CHANGELOG.md or records
under aikya/docs/ do not alter this runtime fingerprint. Packaged documentation,
including README.md, README.es.md, docs/AGENT_LOOP.md and docs/SECURITY_CONTROLS.md,
is part of the fingerprint. Recompute after any documentation change and repeat
trials if the identity differs.

## Download the prepared candidate

Use GitHub's artifact download on the run page or an authenticated GitHub CLI:

```sh
gh run download 45670440963 --repo jlema0590/aikya-forge \
  --name forge-reviewed-release --dir /absolute/new/candidate
```

Select a new output folder. The extracted folder contains the universal installers,
platform archives, SHA256SUMS and release.json. Confirm release.json identifies
the version, source commit and expected runtime fingerprint above for all seven
platforms. Verify SHA256SUMS before installation: use `sha256sum --check SHA256SUMS`
on Linux or `shasum -a 256 -c SHA256SUMS` on macOS from that folder. The installers
also verify the selected platform's payload. On Windows, compare SHA-256 values
using Get-FileHash against SHA256SUMS before invoking the local installer.

## Isolated trial installation

Choose a new private application root and disposable projects. Avoid modifying the
normal installation or PATH. The following are templates: replace every absolute
path with a new path on the external test machine.

macOS/Linux:

```sh
AIKYA_INSTALL_ROOT=/absolute/new/qa-application \
  sh /absolute/new/candidate/install.sh \
  --offline-dir /absolute/new/candidate --no-path

/absolute/new/qa-application/bin/aikya --help
```

Windows PowerShell:

```powershell
$env:AIKYA_INSTALL_ROOT = 'C:\new\qa-application'
& 'C:\new\candidate\install.ps1' -OfflineDir 'C:\new\candidate' -NoPath
& 'C:\new\qa-application\bin\aikya.exe' --help
```

Use the installed CLI's help to start the native terminal in each disposable
project. Configure the intended provider locally using F2 or /aikya-settings;
never paste credentials into the dossier or a chat. Apply explicit positive
token/call/time limits before actual inference. Installed exports must identify
the verified managed runtime; editable-source exports with null identity cannot pass.

## Trial and review requirements

Follow the [authoritative procedure](../validation/forge-provider-procedure.md).
Keep model, provider, effort, task, tools and cache conditions fixed. Prepare at
least three pristine copies of the same fixture project, each with its own new
local ledger and session. Repeated exports from one project are cumulative totals,
not independent trials. Record the comparison baseline and observed results without
assuming token savings or inventing account quota percentages.

Cover all nine scenarios and independently review their evidence. Positive
comparative observations must have known positive calls/tokens, no uncertain calls,
no truncated groups, and the exact version/fingerprint. Retain failed or unknown
usage scenario evidence separately. Also review actual terminal appearance, themes,
keyboard input, cancellation and resize on intended native hosts.

Export exactly once per fresh project using its installed native application:

```sh
/absolute/new/qa-application/bin/aikya acceptance export \
  --target /absolute/new/trial-01 \
  --output aikya/docs/validation/observation-01.json
```

On Windows use the corresponding bin/aikya.exe path. Repeat with trial-02 and
trial-03 and distinct output names. Keep exports unchanged, including
provider_verified=false; human review establishes real provider provenance.

## Historical evidence and publication procedure

The following steps preserve the originally planned acceptance process for the
0.2.0 snapshot. Publication has already occurred under the recorded owner exception.
Do not run the 0.2.0 validation commands against the current source checkout.

Only after genuine independent review, copy the observations into the source
repository's aikya/docs/validation/ and complete forge-provider-acceptance.json
with the exact version, runtime fingerprint, relative paths, trial count, cache
conditions, nine outcomes and meaningful review note. Do not mark accepted merely
because the local exporter succeeded.

Recheck the final source fingerprint, then validate in the contributor environment:

```sh
python scripts/ci/forge_release_gate.py --fingerprint
python scripts/ci/forge_release_gate.py --version 0.2.0 \
  --report /absolute/source/aikya/docs/validation/forge-provider-acceptance.json
```

Integrate the reviewed dossier through develop and the approved main PR process.
Runtime changes require new matching trials. The main push can then select publish;
a deliberate manual retry uses the Forge release workflow on main with publish=true.
Technical and seven-platform checks still run before tag, release and Pages creation.
If native artifacts expire first, prepare the same runtime again and compare its
identity. Never substitute artifacts with a different fingerprint or move an existing tag.

GENERATED BY AIKYA FORGE
