# Security policy

SOS Emergency Solutions is a static preparedness guide. It has no accounts and no server. What people type is stored only on their own device.

## Reporting a vulnerability
Please report security problems privately, not in a public issue.
- Use GitHub's **Report a vulnerability** button on this repository's Security tab, once the owner has enabled private reporting.
- Until then, open an issue titled "Security contact request" with no technical details, and the maintainer will arrange a private channel.

Please include the page, the steps to reproduce and the impact. Do not access other people's data or degrade the site while testing.

## Scope
- The website in this repository.
- The Android and iOS app wrappers in `app/`.

Retailer, government and other outside websites that the guide links to are out of scope.

## What we check
Automated security checks run on every pull request (`.github/workflows/security.yml`). The security register is in `docs/security/SECURITY-REGISTER.md`. These checks are not a certification. Outside review is welcome.
