# PuzzlingGlaringCables — Recovery Development

**PGC-RECOVERY-001 / Phase 01 — Codespaces foundation**

This branch provides an isolated, non-collecting preview runtime. It does not start the original application, expose its source files, accept form submissions, or connect to external services. The legacy frontend and backend remain preserved for subsequent remediation. Do not run or deploy the legacy backend.

## Start in GitHub Codespaces

Open the `build/01-application-recovery` branch in a Codespace. Use the development container configuration (Node.js 22). If reusing an existing Codespace, stop any old preview and rebuild the container if needed.

From the repository root:

```bash
npm test
npm start
```

The isolated preview uses Node.js built-in modules only; no dependency installation, Replit subscription, email key or other external service is required. The existing package dependencies are retained for historical compatibility but are not imported by this preview.

Open the **Ports** panel, check that port **5000** is forwarded and set to **Private**, and choose **Open in Browser**. If it does not appear, forward port 5000 manually. The preview is intended for a separate browser tab rather than an embedded frame.

For automatic reload of the preview runtime during editing, use `npm run dev` instead of `npm start`. Press Ctrl+C to stop the server.

## Verification

`npm test` starts an ephemeral loopback server and checks the preview page, health response, content security policy, rejection of POST requests and isolation of source files. The test uses no real personal information and does not contact external services.

Expected result: PASS: preview, health, policy, method and source isolation checks.

## Scope and remaining work

- Original frontend design and application flows are not yet restored in this preview.
- A subsequent phase must remove sensitive fields and collection/transmission paths and rebuild legitimate interactions with synthetic data only.
- Keep forwarded ports private; no public deployment or production activation is authorized by this phase.
- Review changes before merging into main. Stop the Codespace when finished to conserve usage.


## Build Room 02A — Infrastructure independence

See [infrastructure independence and source custody](docs/infrastructure-independence.md) for portable runtime requirements, Git exclusions, environment policy and future hosting approval boundaries. The isolated preview remains the only authorized runtime; no production configuration is introduced.
