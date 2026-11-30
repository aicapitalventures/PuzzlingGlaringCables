# PGC-RECOVERY-001 — Build Room 02A

Status: infrastructure-only; production HOLD.

## Source custody

Work on `build/01-application-recovery`. Preserve `main`, original frontend, original backend, assets, lockfile and Replit configuration as historical sources. No force pushes, merges or public deployments. The original application is not approved for execution or deployment; the isolated preview is the only authorized runtime in this phase.

## Portable development baseline

The existing development container selects Node.js 22. The isolated preview uses only Node built-in modules and does not require a Replit subscription, dependency installation, external accounts or provider credentials. Compatibility outside the verified Codespaces session has not been tested. Use the existing `npm test` and `npm start` scripts for this isolated preview only. Keep port 5000 private; stop the process and Codespace when finished. The preview is loopback-bound and rejects non-read methods, does not serve source files, and has no collection or forwarding services.

## Environment and secret policy

The preview needs no secret values. Its only optional runtime setting is PORT; retain 5000 for the existing private preview. Do not add email keys, identity data, passwords or other sensitive values to environment files, fixtures, logs or Git. No provider connection is authorized. Local environment files and dependencies are excluded by .gitignore; this does not remove previously tracked data. Review any historical secret exposure separately and rotate affected credentials through their owners if necessary.

## Future architecture (requirements only)

A separately approved, remediated application may eventually use Git as source control, a portable development runtime, an independently selected hosting service, and a domain with DNS and HTTPS. Provider selection, production configuration, DNS changes, deployments and purchases are outside this phase. The existing legacy application must not be hosted. Before any hosting decision, remove real credential and sensitive identity collection and forwarding, verify legitimate functionality using synthetic fixtures, review branding and consent, validate security and privacy, and obtain explicit Founder approval. No deployment configuration or external services are introduced here.

## Acceptance and evidence

Build Room 01 tests and browser preview were reported passing by the Founder. For 02A, verify the documentation and Git exclusion rules by read-back, compare the recovery branch to main for source preservation, and rerun the isolated preview tests locally. Private port visibility is an operator-controlled setting, not independently established by repository configuration. Spending authorization remains zero. Production readiness remains HOLD.
