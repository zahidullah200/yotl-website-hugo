# YOTL website (Hugo)

Company website for YOTL (Yasir Omar Shirzad Telecommunication and Logistic
Services Company), built with [Hugo](https://gohugo.io/) the same way as the Headstream
website. No Node.js is needed.

**To change text, logo, colours or the map: read [EDITING.md](EDITING.md).**
It is written for people without programming experience.

## Quick start

```
hugo server -D
```

Open http://localhost:1313. If a placeholder is ever added again, it shows a yellow badge.

| Command | What it does |
| --- | --- |
| `hugo server -D` | Work on the site; reloads on every save; placeholders shown with badges |
| `hugo --environment preview --destination preview-build` | Review copy: hidden from search engines, badges on any placeholder |
| `.\check.ps1 -List` | List every remaining placeholder |
| `.\check.ps1` | List placeholders, then build the live site into `live-build` (fails while any remain) |
| `hugo` | Live (production) build; same pre-launch check |

## How it is organised

| Folder or file | Contents |
| --- | --- |
| `hugo.toml` | Site settings: company name, logo, top and footer menus, footer text, real web address |
| `config/development/hugo.toml` | Keeps the local address at http://localhost:1313/ while you work |
| `content/` | One file per page. The page text is in the front matter (between the `---` lines) |
| `data/` | Lists used on pages: services, values, workflow, HSE, maintenance, leadership, organization structure, map, contact details, brand text |
| `data/afghanistan_provinces.yaml` | Generated province shapes for the map. Do not edit by hand |
| `layouts/` | Page designs (HTML templates). Editors do not need to touch these |
| `assets/css/main.css` | Styles; the THEME block at the top holds the colours |
| `static/` | Logo, favicon, JavaScript (menu, map, 3D tower) and three.js |
| `check.ps1` | Pre-launch helper (PowerShell) |
| `.github/workflows/hugo.yml` | On every push, publishes the **preview** (hidden from search engines) to GitHub Pages for review |
| `.github/workflows/deploy-production.yml` | Launch day only, run by hand: publishes the final site; never publishes while placeholders remain |

## Pre-launch check

`layouts/partials/prelaunch-check.html` runs during every production build
(`hugo`, `hugo --environment production`, `check.ps1` and the GitHub
workflow). It stops the build and lists:

- every item in `data/` or `content/` marked `dummy: true` or `needs_approval: true`;
- any live text that contains the word "international".

Under `hugo server` and in the preview build, the same items show a yellow
**Placeholder** badge instead, and pages carry `noindex`.

## Before launch

**No placeholders remain** (December 2026). `.\check.ps1 -List` reports
`Total: 0`, and the production build passes the pre-launch check. All text
now comes from the company's December 2026 business plan, corporate profile and
organization chart.

Things that are deliberately not on the site:

- **Tax number (TIN):** not published. Do not add it.
- **Projects page:** removed, because there are no verified projects yet. The
  Coverage page says "Verified project: None yet". Add a projects page only for
  completed projects the operator has approved for publication.
- **Street address and office map:** no street address was supplied, so the
  site says "Afghanistan" only.
- **WhatsApp and social media buttons:** removed until real accounts exist.
- **Contact form:** replaced by an email button that opens the visitor's email
  program with a ready-made template, so no form service is needed.
- **ATRA licence:** the site says YOTL is *pursuing* ATRA Grade-A TTSP
  authorization. When the licence is issued, update `content/about/_index.md`
  (`licences` and "How we are authorized") and `content/faq/_index.md`.

Still to decide before the final launch:

1. **Web address** (`hugo.toml > baseURL`): today it is the GitHub Pages
   address. If the company gets its own domain, put it there.
2. **Final publish:** run "Deploy FINAL site (production)" from the Actions tab
   on GitHub (see EDITING.md, section 10).

## Credits

- Province boundaries: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- 3D tower: [three.js](https://threejs.org/) (MIT licence, `static/assets/vendor/three-LICENSE.txt`).
- All illustrations are original inline SVG drawings.
