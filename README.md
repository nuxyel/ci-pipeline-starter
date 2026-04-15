# ci-pipeline-starter

[![Python CI](https://github.com/nuxyel/ci-pipeline-starter/actions/workflows/python.yml/badge.svg)](https://github.com/nuxyel/ci-pipeline-starter/actions/workflows/python.yml)
[![Node CI](https://github.com/nuxyel/ci-pipeline-starter/actions/workflows/node.yml/badge.svg)](https://github.com/nuxyel/ci-pipeline-starter/actions/workflows/node.yml)
[![Security](https://github.com/nuxyel/ci-pipeline-starter/actions/workflows/security.yml/badge.svg)](https://github.com/nuxyel/ci-pipeline-starter/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)

`ci-pipeline-starter` is a GitHub Actions CI/CD template for Python and Node.js/TypeScript projects. It ships with working quality gates, security scanning, preview deployment wiring, release automation, and two minimal example apps that can be used to validate the template before adapting it to a real project.


## Quick Start

1. Use this repository as a template or clone it.
2. Validate the Python example:

   ```bash
   cd examples/python-app
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   pytest
   ```

3. Validate the Node.js example:

   ```bash
   cd examples/node-app
   npm ci
   npm test
   npm run build
   ```

4. Add Vercel secrets if you want preview deployments:
   - `VERCEL_TOKEN`
   - `VERCEL_ORG_ID`
   - `VERCEL_PROJECT_ID`
5. Push a branch or open a pull request to trigger the workflows.

## Workflow Overview

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `python.yml` | `push`, `pull_request` | Runs `ruff`, `mypy`, and `pytest` with an 80% coverage threshold and uploads `coverage.xml`. |
| `node.yml` | `push`, `pull_request` | Runs `npm ci`, `eslint`, `tsc --noEmit`, `vitest --coverage`, and `npm run build` on Node 18 and 20. |
| `security.yml` | `pull_request`, `push` to `main`, weekly schedule | Runs CodeQL for Python and JavaScript/TypeScript plus `pip-audit`. |
| `preview.yml` | `pull_request` | Builds and deploys a Vercel preview with the CLI, then posts the preview URL back to the pull request. |
| `release.yml` | Semver tag push like `v1.2.3` | Builds Python and Node artifacts, generates a changelog, and creates a GitHub Release. |

## Repository Layout

```text
.github/workflows/     GitHub Actions workflows
examples/python-app/   FastAPI example used by the Python workflow
examples/node-app/     Express + TypeScript example used by the Node workflow
docs/                  Customization guides
```

## Customization

- Use [docs/customization.md](/home/nuxyel/Repos/ci-pipeline-starter/docs/customization.md) to change paths, versions, thresholds, release assets, and preview deployment settings.
- Use [docs/adding-steps.md](/home/nuxyel/Repos/ci-pipeline-starter/docs/adding-steps.md) when you need to add extra commands, services, or artifacts to a workflow.

## License

This repository is licensed under the MIT License. See [LICENSE](/home/nuxyel/Repos/ci-pipeline-starter/LICENSE).
