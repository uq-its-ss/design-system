# Releasing the UQ Design System

This guide is for **system maintainers** who publish releases. If you are contributing to the design system's content (components, styles, docs), see [CONTRIBUTING.md](./CONTRIBUTING.md) instead.

## Table of Contents

- [Overview](#overview)
- [Alpha Releases](#alpha-releases-master-branch)
- [Stable Releases](#stable-releases-releases-branch)
- [How Commits Drive Versions](#how-commits-drive-versions)
- [Troubleshooting a Failed Publish](#troubleshooting-a-failed-publish)
- [Publishing a New Package for the First Time](#publishing-a-new-package-for-the-first-time)
- [npm Version Requirement](#npm-version-requirement-oidc-trusted-publishing)

---

## Overview

We publish two types of releases:

### Alpha Releases (Master Branch)

**Trigger:** Automatic on every merge to `master`

1. All feature branches when approved are merged into `master` which acts as our stage environment
2. Create a Pull request for the feature branch into base `master`
3. WHen the branch is code reviewed and approved, it can me merged into `master` (Note: use merge, **Not squash** to preserve conventiional commit history)

The Pull request CI proceses will generate PR comments to review

1. Design System Preview links (confirm the storybook build is good)
2. Regression tests (No unexpected visual regressions)
3. Lerna Version Dry Run (confirm which packages are being bumped and the version number is correct)

**Process:**

- Fully automated (no human intervention)
- Version: `v1.2.3-alpha.0`, `v1.2.3-alpha.1`, etc.
- Published to npm with `@alpha` tag
- Per-package CHANGELOGs updated
- No GitHub Release created

**Install alpha:**

```bash
npm install @uqds/button@alpha
```

### Stable Releases (Releases Branch)

**Trigger:** PR merged to `releases` branch

**Process:**

#### Create the Realease Branch

1. Go to https://github.com/uq-its-ss/design-system
2. While on `Master` **Switch branches** type the name of the release (eg. release/1.0.25) and create a new branch from `master`.
3. Create a PR merging the new release branch into base `releases`

#### Release review

The CI proceses will generate PR comments to review

1. Design System Preview links (confirm the storybook build is good)
2. Regression tests (No unexpected visual regressions)
3. Lerna Version Dry Run (confirm which packages are being bumped and the version number is correct)
4. Draft release (**Human edits draft release** (add summary, highlights, migration notes))

**Breaking changes:** Include inline migration notes in release summary

#### merge release

1. Lerna calculates version bumps (dry run)
2. Manual approval required (GitHub issue)
3. Approval granted via issue comment
4. Packages published to npm with `@latest` tag
5. GitHub Release published (with your manual summary)
6. Root CHANGELOG.md auto-generated from release
7. Per-package CHANGELOGs updated

**Release naming:** Date-based (e.g., "Release: 2026-08-31")

#### Clear production cache

1. Log into AWS
2. From `Development Prod` choose `CloudFront`
3. Search for distribution `uqds`
4. go to `Invalidations` and create a `new Invalidation`
5. Object paths to invalidate: `/*`

#### Merge back to master

1. Go to https://github.com/uq-its-ss/design-system
2. While on `Releases` **Switch branches** type the name of the update branch (eg. merge-release/1.0.25-back-to-master) and create a new branch from `releases`.
3. Create a PR merging the new merge-release branch into base `master`

---

## How Commits Drive Versions

Versions are calculated from [Conventional Commits](./CONTRIBUTING.md#commit-message-format):

- ✅ `feat(button):` → button gets MINOR bump (1.0.0 → 1.1.0)
- ✅ `fix(header):` → header gets PATCH bump (1.0.0 → 1.0.1)
- ✅ `feat(card)!:` → card gets MAJOR bump (1.0.0 → 2.0.0)
- ❌ `chore(button):` → button gets NO bump (not in changelog)

**Why this matters:** Bad commit messages = incorrect versions + missing changelog entries. Check the dry-run output before approving a release.

---

## Troubleshooting a Failed Publish

`lerna publish` bumps versions, commits, tags, and pushes to git **before** it publishes to npm. If the npm publish step fails partway (auth, network, registry issue), the git commit/tag/push has already landed on the branch with no corresponding npm package.

**Recovery:** run the following to publish the already-tagged versions without re-bumping:

```bash
npx lerna publish from-git --yes
```

See [ADR-0003](./adr/0003-publish-failure-recovery.md) for why this is a manual step rather than an automated retry.

## Publishing a New Package for the First Time

Trusted Publishing (OIDC) can only be configured on a package that **already exists** on npmjs.com, so the very first version of a new package must be published manually. The CI workflow cannot do it.

**Do not use `lerna publish` for this.** It prompts for an OTP, which doesn't work with passkey/browser-based npm authentication.

1. Make sure the package's `package.json` has `"publishConfig": { "access": "public" }` and the correct name (e.g. `@uqds/captcha`).
2. You can build the package and check the contents with `npm pack --dry-run`.
3. From **your own terminal** (it needs interactive auth, so it can't be run by CI or an agent), publish from the package directory:

   ```bash
   cd packages/<package-name>
   npm publish --access public --tag alpha
   ```

4. npm prints a URL. Open it, approve with your passkey, then press Enter in the terminal. (`--otp` doesn't apply: npm uses browser/passkey approval.)

   ```bash
   Authenticate your account at:
   https://www.npmjs.com/auth/cli/e2434f2f-
   Press ENTER to open in the browser...
   ```

5. Verify it's live: `npm view @uqds/<package-name> dist-tags`.
6. On npmjs.com, open the package → **Settings** → **Trusted Publisher** and add `Add trusted publisher`
7. This repository with workflow filename `publish-npm.yml`. The config is scoped to the exact repo + workflow path.

   ```bash
   Organization: uq-its-ss
   Repository: design-system
   Workflow filename: publish-npm.yml
   Allowed actions: Allow npm publish (note this will move to staged in the future)

   Publishing access: Require two-factor authentication and disallow bypass 2fa tokens (recommended)
   ```

8. From now on, releases follow the normal [alpha](#alpha-releases-master-branch) and [stable](#stable-releases-releases-branch) processes.

You need to be a member of the `@uqds` npm org with publish rights to do this.

---

## npm Version Requirement (OIDC Trusted Publishing)

Publishing uses npm's [Trusted Publishing](https://docs.npmjs.com/generating-provenance-statements) (OIDC), which requires **npm ≥ 11.5.1**. The workflow does not pin an npm version — it relies on whatever ships bundled with the `node-version: '24'` runner image. If a future Node 24.x patch ships an older npm, or if the workflow filename changes (npm's Trusted Publisher config is scoped to the exact repo + workflow path), publishing will fail with an OIDC/auth error rather than an obvious version-mismatch message. If publish fails with an unexplained auth error, check `npm --version` in the workflow logs first.

---

## Related

- [Release Documentation Strategy](./adr/0002-release-documentation-strategy.md)
- [Publish Failure Recovery](./adr/0003-publish-failure-recovery.md)
