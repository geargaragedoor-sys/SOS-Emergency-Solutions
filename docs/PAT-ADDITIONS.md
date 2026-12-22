# Pat's additions: development branch

Branch `pat/content-additions` was created from the verified production commit `9d1e183` (live v20) on 22 Dec 2026. It holds Pat's new content and proposed design updates until Christopher approves them. Nothing here reaches the website until it is merged into `main` through a pull request.

## How a change moves through

1. **Send.** Pat's text, photos or design notes come to Claude by any means: a document, a patch, a message.
2. **Refresh.** Before starting, Claude updates this branch from `main`, so it includes everything published since (for example the backup feature or safety refinements, if approved by then).
3. **Build.** Claude applies the change, keeping the approved design system (colours, type, logo, header, cards and layout) unless a design change is part of the request and marked as such.
4. **Check.** Every change goes through:
   - the full test suite (`tools/qa/run-all.mjs`): functional, upgrade with saved data, rollback, security, privacy, offline, accessibility in every display mode, every-page coverage, and the safety register;
   - the safety register: every new safety statement gets an entry with an official source, or is marked for professional review;
   - before-and-after screenshots on phone and desktop, so any design change can be seen.
5. **Review.** Claude opens a draft pull request listing every changed sentence, the sources, the test results and the screenshots. Pat reviews the wording; professionals review new safety advice where the register says so.
6. **Publish.** Only after Christopher approves the pull request. Then Claude verifies the live site and records the release.

## Rules that stay in force

- Saved user data (nine `sos_` keys in each visitor's browser) is never renamed or dropped. The upgrade test checks this.
- The logo, header and approved layout change only with explicit approval.
- No new outside services, trackers or requests; the privacy tests fail if any appear.
- Nothing is published, no domain is moved, and no money is spent without Christopher's authorization.
