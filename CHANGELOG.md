# Changelog

All notable changes to this project are documented here.

## 0.6.1 - Unreleased

- Fix ShellCheck compatibility for the runtime supervisor's trap-invoked signal
  handler without changing runtime behavior.

## 0.6.0 - Unreleased

- Accept explicit null pagination cursor fields returned by published OpenCode
  2.2.1/2.2.2 terminal pages while still rejecting empty/malformed tokens. Add
  matching deterministic fixtures and a local-CLI mode for the isolated real
  deletion acceptance harness, alongside the existing Docker CI lanes.
- Retain and accumulate observed retention family IDs across pagination refreshes;
  defer without a marker if a known member disappears or changes linkage/location.
  Directly recheck every member's identity/linkage/location/age before final
  inbox/activity checks, and verify deletion against the accumulated family.
  Add deterministic moving-cursor and direct-refresh regressions; cleanup remains
  best-effort rather than atomic.
- Ship the migration runbook with installed assets; isolate symlinked backup roots
  and use verified retained image IDs for rollback without pulls/builds/updates.
- Add real pinned v1 transcript/config/dummy-auth migration and restore acceptance,
  plus bounded browser navigation and overall deadlines.

- Migrate to scoped `@opencode/cli`: automatically resolve exact stable 2.x once,
  with explicit pins taking precedence. Registry outages retain compatible image
  versions even on rebuild; fresh/incompatible images use tested baseline 2.2.1.
  Keep Node 22 and persistent config/data roots; reject malformed/3.x registry results.
- Forward required wrapper password as preferred `OPENCODE_PASSWORD`, reject custom
  usernames. Retention is ported to stable 2.x APIs: default disabled, automatic
  best-effort family-age cleanup with migration deferral, running/queued checks,
  opaque pagination, serial DELETE 204 and root/descendant 404 verification.
  Recent descendants protect their families. Persistent weekly markers and
  preview remain; activity checks have documented background/TOCTOU limits,
  not an atomic guarantee. Add deterministic v2 mocks and baseline/latest
  real-image deletion/persistence acceptance.
- Update proxy/API guidance and real-image CI for v2 UI/assets, auth, SSE and
  persistent session recreation. Add copy-first migration/backup/restore runbook.

## [0.5.0] - 2026-09-20

- Added persistent `OPENCODE_WEB_STARTUP_VACUUM_TERM_TIMEOUT_SECONDS` configuration, defaulting to 300 seconds, with bounded positive-integer validation in the wrapper and entrypoint, Docker propagation, and health/dry-run visibility. SQLite's 5000 ms busy timeout and fixed 5-second KILL escalation remain unchanged.

## [0.4.0] - 2026-09-20

- Made the runtime release the owner of the fixed `node:22-slim` base image and `opencode-ai` package, with Node 22 build assertions and image metadata validation.
- Added compatibility rebuilds that force Docker `--pull` for legacy, missing, or non-Node-22 image metadata, including after wrapper self-update and `--no-pull` invocations.
- Changed generated config to a secure, override-only commented template and stopped honoring stale release-owned runtime settings without rewriting existing user config.
- Preserved `OPENCODE_WEB_AUTO_PULL` as a persistent config override while retaining mandatory pulls for missing or incompatible images.

## [0.3.0] - 2026-09-13

- Switched runtime launches from `opencode web` to `opencode serve`.
- Added startup SQLite VACUUM maintenance for existing OpenCode databases, with mapped-user execution, a 5000 ms lock wait, TERM after 300 seconds, KILL escalation after 5 more seconds, and warning-only failure handling.
- Added `sqlite3` to the runtime image.

## [0.2.2] - 2026-09-02

- Fixed self-update and streamed installation to use a validated GitHub branch archive snapshot, including repair of incomplete installs at an equal version. Promotion is retry-safe with `VERSION` last, and malformed or incomplete releases fail closed before Docker build. Historical 0.1.10 installs on stock macOS/BSD may need the latest `install.sh` because their old updater depends on GNU `sort -V`.

## [0.2.1] - 2026-09-01

- Hardened retention against cross-directory active descendants, stale root refreshes, stale DELETE responses, unsupported OpenCode versions, stalled APIs, unsafe pagination boundaries, signal/process-tree issues, and scheduler misconfiguration. Deletion verification now requires direct 404/not-found responses, and documentation explicitly records the API's residual delete-if-idle race.

## [0.2.0] - 2026-09-01

- Added optional weekly retention for inactive OpenCode root sessions, using the authenticated OpenCode API with persistent success-marker scheduling, active-session protection, dry-run support, and mapped-user lifecycle management.

## [0.1.10] - 2026-08-21

- Made Playwright durability and version-pin behavior deterministic: truthy build toggles normalize to canonical metadata values, explicit Playwright pins remain effective when version checks are skipped, and matching image metadata no longer causes unnecessary rebuilds.

## [0.1.9] - 2026-08-20

- Added explicit `--wrangler` support for an optional Wrangler-enabled image and read-write host Wrangler config mount, with credential-risk warnings.

## [0.1.8] - 2026-05-02

- Optimized Dockerfile layer ordering/caching for Playwright-enabled runtime builds to improve rebuild efficiency without changing runtime behavior.

## [0.1.7] - 2026-05-02

- Added an optional Playwright runtime image build flag so operators can include Playwright dependencies only when needed.
- Updated release metadata, documentation, and tests to cover the new Playwright build-path behavior and rebuild/version-discipline expectations.

## [0.1.6] - 2026-03-03

- Defaulted `OPENCODE_WEB_YOLO_REPO` to `laurenceputra/opencode_web_yolo` so managed installs can resolve remote version checks without requiring manual repo configuration.
- Updated wrapper-generated config guidance and docs to reflect the default self-update repo and branch behavior.

## [0.1.5] - 2026-03-03

- Fixed wrapper rebuild behavior to pass resolved OpenCode npm version into Docker build args so `latest` updates invalidate cache correctly.
- Added regression coverage that asserts rebuilds use the resolved `OPENCODE_VERSION` when image/runtime version drift is detected.

## [0.1.4] - 2026-02-21

- Switched the default runtime base image from `node:20-slim` to `node:22-slim` to track current Node.js LTS.
- Updated wrapper and README defaults so generated config and manual rebuild examples use `node:22-slim`.

## [0.1.3] - 2026-02-21

- Updated the behavioral test runner to invoke each test via `bash`, removing executable-bit dependence for test scripts.
- Bumped release metadata after runtime script updates so version discipline checks pass in CI.

## [0.1.2] - 2026-02-20

- Ensured shellcheck follows wrapper-sourced config to avoid CI false positives.
- Pinned npm version in the runtime image build to include patched dependency versions required by security scans.

## [0.1.1] - 2026-02-20

- Fixed install flow so `curl -fsSL .../install.sh | bash` bootstraps required runtime files instead of expecting a local checkout.
- Updated Quickstart docs to separate curl-based install from local-clone install and removed redundant `./install.sh` from curl path.
- Added deterministic tests for streamed install bootstrap behavior and docs install contract consistency.

## [0.1.0] - 2026-02-18

- Initial implementation of `opencode_web_yolo` runtime wrapper.
- Added mandatory `OPENCODE_SERVER_PASSWORD` auth gate and local-only Docker publish default.
- Added `-gh` and `--mount-ssh` sensitive mount flows with explicit warnings.
- Added Docker runtime image and entrypoint with `gh`, `git`, and SSH client binaries.
- Added installer, completions, docs, tests, and CI workflow.
