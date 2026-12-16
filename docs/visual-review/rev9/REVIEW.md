# Revision 8 and 9: implementation notes (16 December 2026)

Branch `final-phase`. Not published. The live site (main) is unchanged.

Sources: `SOS-Claude-Rev8.md` (Revision 8), `SOS_Final_Builder_Instructions.docx` (Revision 9),
the desktop and mobile layout references (removed from the repository on 16 Dec 2026 because they reproduced the withdrawn apartment photo; they remain in the owner's Revision 9 design package), `originals/` (supplied photographs).

## Decisions approved by the owner (16 Dec)
- Revision 9 wins on design: category names, four photos in a row on desktop, rows on phones.
- Popular Resources: eight tiles (Revision 8's five plus Lighting & Power, Car & Go Bag, Pets).
- Main links in Revision 8 order: Home, Be Prepared, Emergency Guides, Resources, About Us. Desktop bar under the header; fixed bottom bar on phones and tablets. Contact left out until a destination exists.
- Checklists, "I already own this" and all planning tools kept. Stored data and localStorage keys unchanged.
- Tagline initials: coral-red #ff5a5f on navy (4.6:1), deep red on white.
- Trust strip, brand band and "More ways to start" removed from the home page; their links are on Be Prepared.

- Search links for ordinary basics (batteries, socks and similar) kept (owner decision, 16 Dec).

## What changed
- Home: tagline in the header, shallow hero with new headline and introduction, one red button (Start My Emergency Plan, opens First Response Bin), "Be Prepared, Not Scared." heading, four household photos with live labels, eight resource tiles. Swoops and underlines removed.
- New pages: Be Prepared (five free steps and every planning category), Resources, Emergency Help & Agencies (approved Rev 3 directory), Emergency Pantry (approved Rev 4 copy, 15 groups, 7/14-day example, food safety, print), At-Home Care (new copy, needs review).
- Menu button: full menu at every width; on phones it also holds text size and contrast.
- SOS-01 to SOS-17 codes removed from all visible text, menus, search, static pages and print. Page ids and URLs unchanged.
- Warmth renamed Warmth & Shelter and leads with clothing; Senior page titled Living Independently 55+.

## Open items
- Photo permissions (apartment photo especially).
- At-Home Care copy and the pantry food-safety figures need owner/reviewer sign-off.
- Links not verified from the build environment (blocked network): FeedingAmerica.org, Weather.gov, Eldercare.acl.gov, FoodSafety.gov. Verified: 211.org, RedCross.org shelter finder, DisasterAssistance.gov, FEMA.gov, USA.gov state directory, 988lifeline.org, Ready.gov disability, older adults and caregivers pages.
- ZIP lookup not built (state directory and 211 instead).
- Contact destination.
- Retailer prices and links: not re-verified in this round.
- Compact product rows done (name, cost, one benefit, links; safety visible; details folded). Licensed thumbnails missing.
- Section check: see SECTION-CHECK.md. A line-by-line editorial comparison and a legacy safety-copy review are still to do.
- Testing is automated browser testing only; no physical devices.
