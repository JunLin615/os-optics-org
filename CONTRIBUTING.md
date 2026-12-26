# Contributing to os-optics.org

[AGENTS.md](AGENTS.md) holds the content and brand rules. [README.md](README.md) shows how to run the site locally.
This page covers the automated checks and the deployment.

Owner-authorized Developers can [decide architecture and technical versions](AGENTS.md#developer-authority)
and [manage issues within their assignment](AGENTS.md#github-issues) without further approval.
Release numbering and publication require separate authorization.

## CI policy and budget

One workflow, `.github/workflows/deploy.yml`, builds, verifies and deploys the site.

### What runs when

| Event | `build-and-verify` | `deploy` |
| --- | --- | --- |
| Pull request, including documentation-only changes and forks | runs | skipped |
| Push to `main` (a merge) | runs | runs after a successful build |
| Manual run | runs | skipped |

- `build-and-verify` installs the locked dependencies, builds the site and runs `npm run verify:seo`. It uses no
  secrets.
- Every change is built. Page content is the input of the build, the build is short, and a path filter could let a
  broken page through. There is no broader or scheduled suite, and no separate release workflow.
- `deploy` publishes the files that `build-and-verify` checked in the same run. If `CLOUDFLARE_API_TOKEN` is not
  configured, the job shows a "Site not deployed" warning and publishes nothing. Only this job may use the Cloudflare
  credentials.
- **Merging to `main` deploys the production site** when the credential is configured. This is also true for a merge
  that only repairs the workflow. The repository owner decides on such a merge.
- A new commit on a pull request cancels the older run of that pull request. Runs on `main` wait for each other, and
  only the newest waiting run is kept. A running deployment is never cancelled. Re-running an old `main` run publishes
  that older version of the site again.

### Targets

| Measure | Target |
| --- | --- |
| Ordinary pull request feedback | median 5 minutes, P90 10 minutes |
| Documentation-only feedback | 2 minutes |
| Runner minutes per pull request revision | at most 5 (provisional, until enough runs are recorded) |

These are targets. They are not a timeout, an extra check or a reason to lower coverage. A change with broad risk, such
as an Astro or Starlight upgrade, may exceed them. Record the reason and the actual cost in the pull request.

### Changing CI

- For a new or changed check, state in the pull request what it catches, its trigger, how often it runs, its cost in
  runner minutes and what it replaces. Remove duplicate work before adding jobs or shards.
- A selected job that fails, is cancelled or is skipped unexpectedly never counts as passed. If a check stops running
  on every pull request, say where it still runs.
- Never make deployment credentials available to a job that builds a pull request, and do not use
  `pull_request_target`. A step-level `if:` cannot read `secrets`, and GitHub rejects the whole workflow file if one
  does. Set a step output first, as the `deploy` job does.
- The `if:` on `deploy` is not a security boundary. A pull request runs the workflow file from its own branch, and a
  branch of this repository (not a fork) can read repository secrets, so push access to this repository is access to
  the deployment credential. Keeping the Cloudflare secrets in a GitHub environment that only `main` may use
  would close this gap; that is a repository setting for the owner.

### Measuring and reviewing

- Feedback time runs from the creation of the first applicable workflow run to the end of the last applicable check,
  including queue time. Use runs that succeeded on the first attempt, and report the median and the nearest-rank P90.
- Runner minutes are the sum of the job durations for one revision. Report documentation, ordinary, broad-risk and
  release changes separately. Report the total for a merged pull request separately as well, with all its revisions,
  retries and the run on `main`.
- Use the existing GitHub Actions records. Do not add CI to measure CI.
- Review the numbers at a release, or when the ordinary P90 exceeds its target two weeks in a row. Look at the slowest
  steps, repeated work and problems that reached `main`. Then remove the waste or restore the missing protection, and
  record any exception.

### Local checks

For site changes, consider `npm run build && npm run verify:seo`. Developers choose local checks and reviews.
Advisory CI does not block development. Production deployment still requires authorization and a successful build.
