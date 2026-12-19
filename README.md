# YOTL website (Hugo)

Company website for YOTL (Yasir Omar Shirzad Telecom and Logistics Services
Company), built with [Hugo](https://gohugo.io/) the same way as the Headstream
website. No Node.js is needed.

**To change text, logo, colours or the map: read [EDITING.md](EDITING.md).**
It is written for people without programming experience.

## Quick start

```
hugo server -D
```

Open http://localhost:1313. Placeholder items show a yellow badge.

| Command | What it does |
| --- | --- |
| `hugo server -D` | Work on the site; reloads on every save; placeholders shown with badges |
| `hugo --environment preview --destination preview-build` | Review copy: badges, review box, hidden from search engines |
| `.\check.ps1 -List` | List every remaining placeholder |
| `.\check.ps1` | List placeholders, then build the live site into `live-build` (fails while any remain) |
| `hugo` | Live (production) build; same pre-launch check |

## How it is organised

| Folder or file | Contents |
| --- | --- |
| `hugo.toml` | Site settings: company name, logo, top and footer menus, footer text, real web address |
| `content/` | One file per page. The page text is in the front matter (between the `---` lines) |
| `data/` | Lists used on pages: services, values, workflow, HSE, maintenance, leadership, map dots, contact, brand text |
| `data/afghanistan_provinces.yaml` | Generated province shapes for the map. Do not edit by hand |
| `layouts/` | Page designs (HTML templates). Editors do not need to touch these |
| `assets/css/main.css` | Styles; the THEME block at the top holds the colours |
| `static/` | Logo, favicon, JavaScript (menu, map, 3D tower) and three.js |
| `check.ps1` | Pre-launch helper (PowerShell) |
| `.github/workflows/hugo.yml` | On every push, publishes the **preview** (with Placeholder badges, hidden from search engines) to GitHub Pages for review |
| `.github/workflows/deploy-production.yml` | Launch day only, run by hand: publishes the final site; never publishes while placeholders remain |

## Pre-launch check

`layouts/partials/prelaunch-check.html` runs during every production build
(`hugo`, `hugo --environment production`, `check.ps1` and the GitHub
workflow). It stops the build and lists:

- every item in `data/` or `content/` marked `dummy: true` or `needs_approval: true`;
- any live text that contains the word "international" (the review-only
  `intro_variants` are exempt because they never appear on the live site).

Under `hugo server` and in the preview build, the same items show a yellow
**Placeholder** badge instead, pages carry `noindex`, and the home page shows a
yellow review box with the alternative intro wording.

## Before launch

Every item below must be replaced or approved. `.\check.ps1 -List` prints the
current list (22 items today).

1. **Tagline** (`data/brand.yaml > tagline`): "Engineering the infrastructure behind connectivity." Approve or replace.
2. **Signature block** (`data/brand.yaml > signature`): hero and footer. Approve or replace.
3. **Supporting line** (`data/brand.yaml > supporting_line`): dummy, to review.
4. **"International" intro variant** (`content/_index.md > intro_variants[0]`): draft only, `needs_approval: true`. Never shown on the live site. Confirm accuracy before any use, or delete it. The default live copy avoids the word "international".
5. **Leadership cards** (`data/leadership.yaml > members[0..3]`): CEO / General Manager, Technical Director, Project and Rollout Manager, HSE and QA/QC Lead. Add approved names and biographies. No contact details, qualifications or years of experience until approved.
6. **Coverage map**: done. The service area is all of Afghanistan (confirmed by the owner), shown as a tint on all 34 provinces. Province boundaries are real (Natural Earth, public domain, simplified). There are no markers: the 10 random placeholder dots were removed. Add markers in `data/map.yaml > markers` only for real, verified projects.
7. **Contact details** (`data/contact.yaml`): the Contact page and footer show obviously fake details (info@example.com, "+93 XX XXX XXXX", address and hours "to be added"). Replace them with the approved official email, phone, WhatsApp, office address and hours. The plan lists personal numbers and a personal email for the authorized representatives; they are deliberately not published.
8. **Social and WhatsApp buttons** (`data/social.yaml`): WhatsApp, LinkedIn, Facebook and X buttons with no links yet. Add the approved account addresses, or delete the buttons you do not need.
9. **Request a quote form** (`content/contact/_index.md > form`): not connected, so it only shows a "not connected yet" note. Connect it to Formspree or Netlify Forms (steps in that file and in EDITING.md), test it, and approve the privacy line under it (a full privacy notice is still to be written).
10. **"What happens next" steps** (`content/contact/_index.md > next_steps`): four steps drawn from the plan's process. Approve or edit.
11. **Office map box** (`content/contact/_index.md > map_box`): a grey box saying the map will be added. Replace it with a real map once the address is approved, or delete it.
12. **Licences and registration** (`content/about/_index.md > licences`): ATRA authorization, company registration and TIN rows say "Details to be added". Fill them in only once issued and approved for publication. Never add a licence number or Grade-A status before then.
13. **Company documents** (`content/about/_index.md > documents`): company profile, capability statement, HSE and quality statement. Add the PDFs to `static/assets/docs/` or keep "Available on request".
14. **Projects** (`content/projects/_index.md > projects[0..2]`): three "Project case study to be added" cards. Replace them only with verified projects the operator has approved for publication: no client names, locations or numbers without approval.
15. **Careers** (`content/careers/_index.md > roles[0]` and `apply`): one placeholder role and a careers@example.com address. Add real roles and the approved email, or set `roles: []`.
16. **Web address** (`hugo.toml > baseURL`): set the real domain (used for canonical links). Not a placeholder flag, but required.

## Credits

- Province boundaries: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- 3D tower: [three.js](https://threejs.org/) (MIT licence, `static/assets/vendor/three-LICENSE.txt`).
- All illustrations are original inline SVG drawings.
