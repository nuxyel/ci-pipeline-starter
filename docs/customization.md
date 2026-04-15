# Customizing The Template

This repository is intentionally small, but the workflows are wired like a production starter. The fastest way to adapt it is to keep the workflow structure and swap the app paths, commands, and deploy settings.

## Change project paths

The example workflows run inside `examples/python-app` and `examples/node-app`.

- In [python.yml](/home/nuxyel/Repos/ci-pipeline-starter/.github/workflows/python.yml), update `defaults.run.working-directory`, `cache-dependency-path`, and any file paths passed to `actions/upload-artifact`.
- In [node.yml](/home/nuxyel/Repos/ci-pipeline-starter/.github/workflows/node.yml), update `defaults.run.working-directory`, `cache-dependency-path`, and the `dist` artifact path.
- In [security.yml](/home/nuxyel/Repos/ci-pipeline-starter/.github/workflows/security.yml), update the `pip-audit` working directory and requirements file path.
- In [preview.yml](/home/nuxyel/Repos/ci-pipeline-starter/.github/workflows/preview.yml), change `VERCEL_WORKING_DIRECTORY` to the directory Vercel should deploy.

## Adjust quality gates

The Python workflow enforces an 80% coverage floor through `pytest --cov-fail-under=80`.

- Raise or lower that value in [python.yml](/home/nuxyel/Repos/ci-pipeline-starter/.github/workflows/python.yml) if your project needs a different threshold.
- If you want Ruff or mypy to read custom configuration, keep those settings in your Python app's `pyproject.toml`.
- The Node workflow runs `eslint`, `tsc --noEmit`, `vitest --coverage`, and `npm run build`. Replace those commands if your project uses Jest, Biome, SWC, Turborepo, or another build tool.

## Update language versions

- Python currently uses `3.12` in the workflows.
- Node.js currently uses a matrix of `18` and `20`.

Update those versions directly in the workflow files when your support policy changes.

## Configure preview deployments

`preview.yml` uses the Vercel CLI and expects three repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

These values come from linking a local project with `vercel link` and reading the generated `.vercel/project.json`. Vercel documents this setup in its GitHub Actions guide.

Pull requests from forks are skipped on purpose because the `pull_request` event does not expose those secrets to untrusted code.

## Change release assets

`release.yml` currently publishes:

- Python build artifacts from `examples/python-app/dist/`
- A `node-app-<tag>.tgz` archive built from the compiled Node app

If your repository produces Docker images, static site bundles, or multiple packages, replace the build and archive steps before the `gh release create` command.

## Dependabot location

GitHub reads Dependabot configuration from `.github/dependabot.yml`. This repository also includes a root-level `dependabot.yml` because it was part of the requested file layout. Keep the `.github/` copy as the canonical one.

