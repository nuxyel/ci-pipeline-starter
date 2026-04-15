# Contributing

## Development workflow

1. Create a branch from `main`.
2. Make focused changes.
3. Run the relevant example checks locally before opening a pull request.
4. Update the docs when workflow behavior changes.

## Local validation

### Python

```bash
cd examples/python-app
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
ruff check .
mypy main.py
pytest --cov=main --cov-fail-under=80
```

### Node.js

```bash
cd examples/node-app
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

## Pull request expectations

- Keep workflow files functional. Avoid placeholder steps or commented-out logic.
- Prefer additive changes over large rewrites when extending the template.
- If you add a new secret, document it in `README.md` and `docs/customization.md`.
- If you change release behavior, test the generated artifacts locally when possible.

## Release flow

- Tag releases with `v<major>.<minor>.<patch>`.
- The `release.yml` workflow creates the GitHub Release and uploads the built artifacts.

