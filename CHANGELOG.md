# Changelog

All notable changes to the UQ Design System are documented in this file.

This changelog aggregates stable releases only. For alpha releases and detailed per-package changelogs, see:

- [GitHub Releases](https://github.com/uq-its-ss/design-system/releases) (includes alpha releases)
- Individual package CHANGELOG.md files (per-package details)

---

## Release: 2026-12-10

**Released:** 2026-12-10

<!-- Auto-generated release - draft was not found -->

See per-package CHANGELOGs for details.

---

## Release: 2026-12-10

**Released:** 2026-12-10

<!-- Add your manual summary here -->

Created link-grid component which replaces deprecated grid-of-links behaviour.
Improved layout Grid to better handle content
Multiple security, package and doc updates

---

## 💥 Breaking Changes

- **(layout)**: update `.uq-grid` auto-fit behavior and modifier logic (9817bf6)

## 🚀 Features

- **(link-grid)**: removed layout style and replaced with uq-grid (d3b73a8)
- **(layout)**: added list handling (90d2bb0)

## 🐛 Bug Fixes

- **(link-grid)**: add border fix, clean up testing stories (7fd6aa1)
- **(link-grid)**: initial setup (dbb975c)

**This release includes updates to the following packages:**

<!-- PACKAGE_VERSIONS_START -->

- **[@uqds/card](https://github.com/uq-its-ss/design-system/compare/@uqds/card@4.0.9-alpha.0...@uqds/card@4.0.9)**: 4.0.9-alpha.0 → 4.0.9
- **[@uqds/layout](https://github.com/uq-its-ss/design-system/compare/@uqds/layout@8.0.0-alpha.0...@uqds/layout@8.0.0)**: 8.0.0-alpha.0 → 8.0.0
- **[@uqds/link-grid](https://github.com/uq-its-ss/design-system/compare/@uqds/link-grid@0.1.0-alpha.0...@uqds/link-grid@0.1.0)**: 0.1.0-alpha.0 → 0.1.0
- **[@uqds/pane](https://github.com/uq-its-ss/design-system/compare/@uqds/pane@4.0.4-alpha.0...@uqds/pane@4.0.4)**: 4.0.4-alpha.0 → 4.0.4
- **[@uqds/react](https://github.com/uq-its-ss/design-system/compare/@uqds/react@2.0.11-alpha.0...@uqds/react@2.0.11)**: 2.0.11-alpha.0 → 2.0.11
- **[storybook-html](https://github.com/uq-its-ss/design-system/compare/storybook-html@9.0.0-alpha.0...storybook-html@9.0.0)**: 9.0.0-alpha.0 → 9.0.0
- **[storybook-react](https://github.com/uq-its-ss/design-system/compare/storybook-react@2.1.8-alpha.0...storybook-react@2.1.8)**: 2.1.8-alpha.0 → 2.1.8
- **[uqds-builder](https://github.com/uq-its-ss/design-system/compare/uqds-builder@4.1.1-alpha.0...uqds-builder@4.1.1)**: 4.1.1-alpha.0 → 4.1.1

<!-- PACKAGE_VERSIONS_END -->

---

## Release: 2026-10-30

**Released:** 2026-10-30

<!-- Add your manual summary here -->

This release adds a captcha component

---

## 🚀 Features

- **(captcha)**: updated documentation and implementation (7d242e3)
- **(form)**: added example of a friendly captcha (16f855e)

## 🐛 Bug Fixes

- **(captcha)**: added server verification doc (24ac1e2)
- **(captcha)**: small spacing update (363d899)

**This release includes updates to the following packages:**

<!-- PACKAGE_VERSIONS_START -->

- **[@uqds/captcha](https://github.com/uq-its-ss/design-system/compare/@uqds/captcha@1.1.0-alpha.0...@uqds/captcha@1.1.0)**: 1.1.0-alpha.0 → 1.1.0
- **[storybook-html](https://github.com/uq-its-ss/design-system/compare/storybook-html@8.2.0-alpha.0...storybook-html@8.2.0)**: 8.2.0-alpha.0 → 8.2.0
- **[uqds-builder](https://github.com/uq-its-ss/design-system/compare/uqds-builder@4.1.0-alpha.0...uqds-builder@4.1.0)**: 4.1.0-alpha.0 → 4.1.0

<!-- PACKAGE_VERSIONS_END -->

---

## Release: 2026-10-27

**Released:** 2026-10-27

<!-- Add your manual summary here -->

**(previous-next)**: - additional styling fixes

- added responsive top and bottom padding
- adjusted size of target area
- wrapped label in span to enable truncation without breaking touch target fix
- reduced gap to offset -webkit-box size increase
- update link span text class to __text

**(icon)**: text buttons with icon should have text left aligned

**Dependency fixes**:
updated icon dependancy version, which was incorrectly listed for most components.
Security updates

- **(skip-links)**: updated skip links for accessibility
- **(Header)**: updated logo alt text for accessibility

---

## 🐛 Bug Fixes

- **(body)**: typo (fdcc96d)
- **(skip-links)**: updated skip links (237e6e1)

**This release includes updates to the following packages:**

<!-- PACKAGE_VERSIONS_START -->

- **[@uqds/accordion](https://github.com/uq-its-ss/design-system/compare/@uqds/accordion@7.0.8-alpha.0...@uqds/accordion@7.0.8)**: 7.0.8-alpha.0 → 7.0.8
- **[@uqds/alert](https://github.com/uq-its-ss/design-system/compare/@uqds/alert@7.0.11-alpha.0...@uqds/alert@7.0.11)**: 7.0.11-alpha.0 → 7.0.11
- **[@uqds/app-maps](https://github.com/uq-its-ss/design-system/compare/@uqds/app-maps@4.0.7-alpha.0...@uqds/app-maps@4.0.7)**: 4.0.7-alpha.0 → 4.0.7
- **[@uqds/breadcrumb](https://github.com/uq-its-ss/design-system/compare/@uqds/breadcrumb@8.0.9-alpha.0...@uqds/breadcrumb@8.0.9)**: 8.0.9-alpha.0 → 8.0.9
- **[@uqds/card](https://github.com/uq-its-ss/design-system/compare/@uqds/card@4.0.8-alpha.0...@uqds/card@4.0.8)**: 4.0.8-alpha.0 → 4.0.8
- **[@uqds/footer](https://github.com/uq-its-ss/design-system/compare/@uqds/footer@7.0.10-alpha.0...@uqds/footer@7.0.10)**: 7.0.10-alpha.0 → 7.0.10
- **[@uqds/form](https://github.com/uq-its-ss/design-system/compare/@uqds/form@4.0.9-alpha.0...@uqds/form@4.0.9)**: 4.0.9-alpha.0 → 4.0.9
- **[@uqds/grid-menu](https://github.com/uq-its-ss/design-system/compare/@uqds/grid-menu@4.0.8-alpha.0...@uqds/grid-menu@4.0.8)**: 4.0.8-alpha.0 → 4.0.8
- **[@uqds/header](https://github.com/uq-its-ss/design-system/compare/@uqds/header@7.0.11-alpha.0...@uqds/header@7.0.11)**: 7.0.11-alpha.0 → 7.0.11
- **[@uqds/icon](https://github.com/uq-its-ss/design-system/compare/@uqds/icon@5.0.2-alpha.0...@uqds/icon@5.0.2)**: 5.0.2-alpha.0 → 5.0.2
- **[@uqds/loading-spinner](https://github.com/uq-its-ss/design-system/compare/@uqds/loading-spinner@4.0.8-alpha.0...@uqds/loading-spinner@4.0.8)**: 4.0.8-alpha.0 → 4.0.8
- **[@uqds/navigation](https://github.com/uq-its-ss/design-system/compare/@uqds/navigation@7.0.9-alpha.0...@uqds/navigation@7.0.9)**: 7.0.9-alpha.0 → 7.0.9
- **[@uqds/previous-next](https://github.com/uq-its-ss/design-system/compare/@uqds/previous-next@4.0.9-alpha.0...@uqds/previous-next@4.0.9)**: 4.0.9-alpha.0 → 4.0.9
- **[@uqds/react](https://github.com/uq-its-ss/design-system/compare/@uqds/react@2.0.10-alpha.0...@uqds/react@2.0.10)**: 2.0.10-alpha.0 → 2.0.10
- **[@uqds/side-nav](https://github.com/uq-its-ss/design-system/compare/@uqds/side-nav@4.0.8-alpha.0...@uqds/side-nav@4.0.8)**: 4.0.8-alpha.0 → 4.0.8
- **[@uqds/site-header](https://github.com/uq-its-ss/design-system/compare/@uqds/site-header@7.0.9-alpha.0...@uqds/site-header@7.0.9)**: 7.0.9-alpha.0 → 7.0.9
- **[storybook-email](https://github.com/uq-its-ss/design-system/compare/storybook-email@1.1.7-alpha.0...storybook-email@1.1.7)**: 1.1.7-alpha.0 → 1.1.7
- **[storybook-html](https://github.com/uq-its-ss/design-system/compare/storybook-html@8.1.9-alpha.1...storybook-html@8.1.9)**: 8.1.9-alpha.1 → 8.1.9
- **[storybook-react](https://github.com/uq-its-ss/design-system/compare/storybook-react@2.1.7-alpha.0...storybook-react@2.1.7)**: 2.1.7-alpha.0 → 2.1.7
- **[uqds-builder](https://github.com/uq-its-ss/design-system/compare/uqds-builder@4.0.16-alpha.1...uqds-builder@4.0.16)**: 4.0.16-alpha.1 → 4.0.16

<!-- PACKAGE_VERSIONS_END -->

---

## Release: 2026-09-18

**Released:** 2026-09-18

<!-- Add your manual summary here -->

This Release includes a number of security, automation updates and workflow improvements.

- Consolidated SVG and ICON builds into a single unified structure.
- New Release documentation strategy implemented
- [Contributing.md](https://github.com/uq-its-ss/design-system#contributing-ov-file) documentation added.
- Updated Previous Next component.
- Now using CSS Variables in rendered output, SCSS vars are still in use and available.
- Header Navigation Updates
- New Button Link variant.

---

## 🚀 Features

- **(docs)**: implement release documentation and changelog automation (#818) (a91b490)
- **(docs)**: implement release documentation and changelog automation (687a79f)
- feat!(previous-next): updated stories and removed examples (9043cb0)
- feat!(previous-next): updated styling and options (e96b63a)

## 🐛 Bug Fixes

- **(core)**: updated scss vars to css vars (0799ebf)
- **(header)**: navigation update (80abe6b)
- **(storybook-email)**: update remaining MDX docs referencing renamed story exports (864d464)
- **(storybook-html)**: update MDX docs to reference renamed PascalCase story exports (2feb72b)
- **(header)**: navigation text change (#819) (6257588)
- **(alert)**: updated SCSS variables to CSS variables (47a7166)
- **(card)**: removed duplicate style (dc8e043)
- **(previousnext)**: updated package.json (f473ac1)
- **(previousnext)**: content and guide update (eae9af0)
- **(previous-next)**: update pacakge-lock (59b2d25)
- **(button)**: updated broder style (a0b9186)
- **(previous-next)**: added button dependencies (92a9ae5)
- **(button)**: updated border css (bdfc75a)
- **(previous-next)**: updated sotrybook and docs (9ef13e6)
- **(icon)**: added button icon options (ad4deab)
- **(button)**: added link and additonal icon options (4dee349)
- ****: modifying previous next component (92d91ae)
- ****: add cursor style to a (6f6acd3)
- ****: updated link icon style (4a23a12)
- ****: colour change (9bb942d)
- ****: css variables caused some regression changes (b3c5d9b)
- ****: minor updates (923c8b1)
- ****: small typo (4ed5252)
- ****: form scss to css var (4256e08)
- ****: updated rgba patterns and updated values (3d1b7da)
- ****: updated rgba patterns (f380f68)
- ****: correcting format of some css variables (ae7a757)
- ****: transparency fixes (e93c281)
- ****: updated @media (090d474)
- ****: minor media query changes (960dc72)
- ****: updated outstanding calc functions (00cd420)
- ****: reveret icon css cariable updates (1ad100a)
- ****: updated SCSS variables for constants to include $font-accent variable (1d8a2cc)
- ****: updating core values, text, space, colour and media (5e70764)

**This release includes updates to the following packages:**

<!-- PACKAGE_VERSIONS_START -->

- **[@uqds/accordion](https://github.com/uq-its-ss/design-system/compare/@uqds/accordion@7.0.7-alpha.1...@uqds/accordion@7.0.7)**: 7.0.7-alpha.1 → 7.0.7
- **[@uqds/acknowledgement](https://github.com/uq-its-ss/design-system/compare/@uqds/acknowledgement@0.1.5-alpha.1...@uqds/acknowledgement@0.1.5)**: 0.1.5-alpha.1 → 0.1.5
- **[@uqds/alert](https://github.com/uq-its-ss/design-system/compare/@uqds/alert@7.0.10-alpha.1...@uqds/alert@7.0.10)**: 7.0.10-alpha.1 → 7.0.10
- **[@uqds/app-maps](https://github.com/uq-its-ss/design-system/compare/@uqds/app-maps@4.0.6-alpha.3...@uqds/app-maps@4.0.6)**: 4.0.6-alpha.3 → 4.0.6
- **[@uqds/avatar](https://github.com/uq-its-ss/design-system/compare/@uqds/avatar@1.0.4-alpha.0...@uqds/avatar@1.0.4)**: 1.0.4-alpha.0 → 1.0.4
- **[@uqds/blockquote](https://github.com/uq-its-ss/design-system/compare/@uqds/blockquote@6.0.3-alpha.0...@uqds/blockquote@6.0.3)**: 6.0.3-alpha.0 → 6.0.3
- **[@uqds/body](https://github.com/uq-its-ss/design-system/compare/@uqds/body@4.0.6-alpha.0...@uqds/body@4.0.6)**: 4.0.6-alpha.0 → 4.0.6
- **[@uqds/breadcrumb](https://github.com/uq-its-ss/design-system/compare/@uqds/breadcrumb@8.0.8-alpha.0...@uqds/breadcrumb@8.0.8)**: 8.0.8-alpha.0 → 8.0.8
- **[@uqds/button](https://github.com/uq-its-ss/design-system/compare/@uqds/button@4.0.3-alpha.1...@uqds/button@4.0.3)**: 4.0.3-alpha.1 → 4.0.3
- **[@uqds/card](https://github.com/uq-its-ss/design-system/compare/@uqds/card@4.0.7-alpha.1...@uqds/card@4.0.7)**: 4.0.7-alpha.1 → 4.0.7
- **[@uqds/collapsible-text](https://github.com/uq-its-ss/design-system/compare/@uqds/collapsible-text@1.0.1-alpha.1...@uqds/collapsible-text@1.0.1)**: 1.0.1-alpha.1 → 1.0.1
- **[@uqds/core](https://github.com/uq-its-ss/design-system/compare/@uqds/core@5.0.3-alpha.0...@uqds/core@5.0.3)**: 5.0.3-alpha.0 → 5.0.3
- **[@uqds/footer](https://github.com/uq-its-ss/design-system/compare/@uqds/footer@7.0.9-alpha.1...@uqds/footer@7.0.9)**: 7.0.9-alpha.1 → 7.0.9
- **[@uqds/form](https://github.com/uq-its-ss/design-system/compare/@uqds/form@4.0.8-alpha.1...@uqds/form@4.0.8)**: 4.0.8-alpha.1 → 4.0.8
- **[@uqds/grid-menu](https://github.com/uq-its-ss/design-system/compare/@uqds/grid-menu@4.0.7-alpha.1...@uqds/grid-menu@4.0.7)**: 4.0.7-alpha.1 → 4.0.7
- **[@uqds/header](https://github.com/uq-its-ss/design-system/compare/@uqds/header@7.0.10-alpha.1...@uqds/header@7.0.10)**: 7.0.10-alpha.1 → 7.0.10
- **[@uqds/hero](https://github.com/uq-its-ss/design-system/compare/@uqds/hero@7.0.3-alpha.2...@uqds/hero@7.0.3)**: 7.0.3-alpha.2 → 7.0.3
- **[@uqds/icon](https://github.com/uq-its-ss/design-system/compare/@uqds/icon@5.0.1-alpha.3...@uqds/icon@5.0.1)**: 5.0.1-alpha.3 → 5.0.1
- **[@uqds/image](https://github.com/uq-its-ss/design-system/compare/@uqds/image@6.0.3-alpha.0...@uqds/image@6.0.3)**: 6.0.3-alpha.0 → 6.0.3
- **[@uqds/layout](https://github.com/uq-its-ss/design-system/compare/@uqds/layout@7.0.3-alpha.1...@uqds/layout@7.0.3)**: 7.0.3-alpha.1 → 7.0.3
- **[@uqds/lists](https://github.com/uq-its-ss/design-system/compare/@uqds/lists@4.0.3-alpha.1...@uqds/lists@4.0.3)**: 4.0.3-alpha.1 → 4.0.3
- **[@uqds/loading-spinner](https://github.com/uq-its-ss/design-system/compare/@uqds/loading-spinner@4.0.7-alpha.1...@uqds/loading-spinner@4.0.7)**: 4.0.7-alpha.1 → 4.0.7
- **[@uqds/navigation](https://github.com/uq-its-ss/design-system/compare/@uqds/navigation@7.0.8-alpha.0...@uqds/navigation@7.0.8)**: 7.0.8-alpha.0 → 7.0.8
- **[@uqds/pagination](https://github.com/uq-its-ss/design-system/compare/@uqds/pagination@4.0.4-alpha.0...@uqds/pagination@4.0.4)**: 4.0.4-alpha.0 → 4.0.4
- **[@uqds/pane](https://github.com/uq-its-ss/design-system/compare/@uqds/pane@4.0.3-alpha.1...@uqds/pane@4.0.3)**: 4.0.3-alpha.1 → 4.0.3
- **[@uqds/pill](https://github.com/uq-its-ss/design-system/compare/@uqds/pill@6.0.3-alpha.0...@uqds/pill@6.0.3)**: 6.0.3-alpha.0 → 6.0.3
- **[@uqds/previous-next](https://github.com/uq-its-ss/design-system/compare/@uqds/previous-next@4.0.8-alpha.1...@uqds/previous-next@4.0.8)**: 4.0.8-alpha.1 → 4.0.8
- **[@uqds/profile](https://github.com/uq-its-ss/design-system/compare/@uqds/profile@1.0.4-alpha.0...@uqds/profile@1.0.4)**: 1.0.4-alpha.0 → 1.0.4
- **[@uqds/progression](https://github.com/uq-its-ss/design-system/compare/@uqds/progression@4.0.3-alpha.0...@uqds/progression@4.0.3)**: 4.0.3-alpha.0 → 4.0.3
- **[@uqds/react](https://github.com/uq-its-ss/design-system/compare/@uqds/react@2.0.9-alpha.2...@uqds/react@2.0.9)**: 2.0.9-alpha.2 → 2.0.9
- **[@uqds/sections](https://github.com/uq-its-ss/design-system/compare/@uqds/sections@4.0.4-alpha.1...@uqds/sections@4.0.4)**: 4.0.4-alpha.1 → 4.0.4
- **[@uqds/side-nav](https://github.com/uq-its-ss/design-system/compare/@uqds/side-nav@4.0.7-alpha.1...@uqds/side-nav@4.0.7)**: 4.0.7-alpha.1 → 4.0.7
- **[@uqds/site-header](https://github.com/uq-its-ss/design-system/compare/@uqds/site-header@7.0.8-alpha.1...@uqds/site-header@7.0.8)**: 7.0.8-alpha.1 → 7.0.8
- **[@uqds/social](https://github.com/uq-its-ss/design-system/compare/@uqds/social@6.0.3-alpha.0...@uqds/social@6.0.3)**: 6.0.3-alpha.0 → 6.0.3
- **[@uqds/table](https://github.com/uq-its-ss/design-system/compare/@uqds/table@4.0.3-alpha.1...@uqds/table@4.0.3)**: 4.0.3-alpha.1 → 4.0.3
- **[@uqds/tabs](https://github.com/uq-its-ss/design-system/compare/@uqds/tabs@4.0.3-alpha.1...@uqds/tabs@4.0.3)**: 4.0.3-alpha.1 → 4.0.3
- **[storybook-email](https://github.com/uq-its-ss/design-system/compare/storybook-email@1.1.6-alpha.1...storybook-email@1.1.6)**: 1.1.6-alpha.1 → 1.1.6
- **[storybook-html](https://github.com/uq-its-ss/design-system/compare/storybook-html@8.1.8-alpha.8...storybook-html@8.1.8)**: 8.1.8-alpha.8 → 8.1.8
- **[storybook-react](https://github.com/uq-its-ss/design-system/compare/storybook-react@2.1.6-alpha.2...storybook-react@2.1.6)**: 2.1.6-alpha.2 → 2.1.6
- **[uqds-builder](https://github.com/uq-its-ss/design-system/compare/uqds-builder@4.0.15-alpha.6...uqds-builder@4.0.15)**: 4.0.15-alpha.6 → 4.0.15

<!-- PACKAGE_VERSIONS_END -->

See per-package CHANGELOGs for details.

---

## Archive

For releases before this changelog was automated, see the [GitHub Releases page](https://github.com/uq-its-ss/design-system/releases).
