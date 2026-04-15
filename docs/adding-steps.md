# Adding Workflow Steps

The existing workflows are meant to be extended, not replaced. Add new steps close to the stage they protect so failures stay easy to read.

## Add a command before tests

Use this pattern when you want an extra check such as formatting, schema validation, or API contract generation:

```yaml
- name: Check formatting
  run: npm run format:check

- name: Run tests with coverage
  run: npx vitest run --coverage
```

Keep fast failure steps before longer test or build commands.

## Add service containers

If your test suite needs PostgreSQL, Redis, or another dependency, add a `services:` block at the job level:

```yaml
services:
  postgres:
    image: postgres:16
    env:
      POSTGRES_PASSWORD: postgres
    ports:
      - 5432:5432
```

Then point your test command at the service address exposed on `localhost`.

## Upload more artifacts

Build output, coverage reports, and generated docs are easiest to inspect when attached to the workflow run:

```yaml
- name: Upload HTML coverage report
  uses: actions/upload-artifact@v4
  with:
    name: coverage-html
    path: coverage/
    if-no-files-found: error
```

Use unique artifact names if the job runs in a matrix.

## Gate steps by branch or event

Expensive or privileged steps should not run everywhere. GitHub Actions expressions keep those branches explicit:

```yaml
- name: Publish package
  if: github.ref == 'refs/heads/main'
  run: npm publish
```

For pull requests, prefer checking `github.event.pull_request.head.repo.fork` before touching secrets.

## Reuse environment variables

If several steps depend on the same directory, token, or build flag, define it once with `env:` at the workflow, job, or step level. This keeps the YAML shorter and reduces drift when paths change.

