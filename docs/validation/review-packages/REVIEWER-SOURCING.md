# Finding qualified reviewers, 2026-12-13

**No one has been contacted, engaged or paid.** This lists the qualifications to look for and where to find people who hold them. No individual is named: naming people who have not agreed would be inappropriate, and their credentials could not be verified from here. Each package (`emergency-management.md`, `emergency-medicine.md`, `ems.md`, `fire-safety.md`, `cybersecurity.md`, `privacy-law.md`, `university-preparedness.md`) has the scope, questions and a blank sign-off form.

**Version to review:** commit `2ef23fe` on branch `security/hardening`. It contains all earlier work (#4–#7). A pinned preview link is made for each reviewer when they agree.

## By discipline
| Package | Qualification to require | Where to find | Lower-cost routes (no promise they will help) | Verify the credential |
|---|---|---|---|---|
| Emergency management | Certified Emergency Manager (CEM, from IAEM), or a state or local emergency management professional with public education experience | IAEM's "Find a Mentor" search lists CEMs by location ([IAEM brochure](https://iaem.org/Portals/25/documents/2024/CEM-Brochure-3-2024.pdf), [IAEM CEM](https://www.iaem.org/CEM)) | The county emergency management office where the owner lives (Virginia); Virginia Department of Emergency Management public outreach staff | Ask IAEM to confirm current CEM status ([IAEM current AEM/CEM](https://www.iaem.org/Certification/Current-AEM-CEM)) |
| Emergency medicine | Physician board-certified in emergency medicine (ABEM or AOBEM) | Hospital emergency departments; ACEP state chapters | A local emergency physician volunteering for community education | ABEM or AOBEM public certification lookup |
| EMS | EMS medical director: board-certified in EMS medicine, which NAEMSP and ACEP describe as the preferred qualification ([NAEMSP criteria](https://naemsp.org/wp-content/uploads/2026/02/Criteria-2026-Physician.pdf), [ACEP](https://acep.org/patient-care/policy-statements/the-role-of-the-physician-medical-director-in-emergency-medical-services-leadership)); or a nationally certified paramedic for practical questions | County EMS agency; NAEMSP | Local volunteer rescue squad leadership | ABEM EMS subspecialty lookup; NREMT registry |
| Fire safety | NFPA Certified Fire Inspector or Certified Fire Protection Specialist (CFPS) ([NFPA certification](https://products.nfpa.org/view/72347366/36)); or a fire marshal or community risk reduction officer | Local fire marshal's office | Fire department public education or community risk reduction staff; they often review safety materials for the public | Ask NFPA certification staff; the fire department for its own officers |
| Cybersecurity | A firm accredited for application security testing by CREST, or an individual tester with a hands-on credential (OSCP) plus web application experience ([CREST](https://www.crest-approved.org/), [Packetlabs guide](https://www.packetlabs.net/posts/choose-crest-accredited-penetration-testing/)) | The CREST Marketplace (the old member directory no longer works, per [DeepStrike](https://deepstrike.io/blog/top-crest-accredited-penetration-testing-companies)) | An OWASP chapter member or a university security program for a review, not a formal test | CREST Marketplace listing for the exact discipline |
| Privacy law | Attorney with consumer privacy practice; IAPP Privacy Law Specialist or CIPP/US is a useful signal, but CIPP/US alone is not a legal credential ([IAPP CIPP](https://iapp.org/certify/cipp), [Clio](https://www.clio.com/blog/data-privacy-certification-lawyers.pdf)) | State bar lawyer referral service; firm privacy practice pages | State bar referral services often offer a low-cost first consultation (check the owner's state bar) | State bar licence lookup |
| University preparedness | Campus emergency manager or campus public safety director | IACLEA, the campus public safety association ([IACLEA](https://iaclea.org/about/)); a university's emergency management office | Universities in Virginia: their emergency management offices often run student preparedness programs | Institution's staff directory |
| Community volunteers (optional) | Community Emergency Response Team (CERT) members, for plain-language feedback, not professional sign-off | FEMA CERT program ([FEMA](https://fema.gov/cert)); the county emergency management office | Free | Not a professional review; recorded as user feedback only |

## Priority order
1. **Emergency medicine and fire safety first.** They gate any revenue (COMMERCIALIZATION-PLAN.md, Gate A), and they cover the highest-risk guidance: medical devices, carbon monoxide, generators and fuel.
2. **Privacy counsel** before the app stores or affiliate links (LEGAL-AND-STORE.md L-1, L-2, L-6, L-7, L-10).
3. Emergency management and EMS.
4. Cybersecurity test before any institutional contract or once real traffic exists.
5. University preparedness before a campus pilot.

## Request template (not sent; owner sends from his own email)
> Subject: Request for a review of a free emergency preparedness guide
>
> I publish SOS Emergency Solutions, a free emergency preparedness guide for apartments, dorms, seniors and small homes. Personal information stays on the user's device. I am looking for a qualified [discipline] professional to review [N] specific statements against current guidance. The scope, questions and a sign-off form are attached (about [estimate] hours). I can [offer a fee of $___ / ask whether you review community materials at no charge]. Your name would only be published if you agree in writing to the exact wording, and the review would not be described as an endorsement.
>
> Christopher Gear, SOS Emergency Solutions, [contact email]

## Budget
Fees were not researched: they vary by person and region, and published figures could not be verified. Ask each reviewer for a fixed quote for the specific scope. The launch roadmap's planning figure ($0 to $500 for the flagged guides) is an assumption.
