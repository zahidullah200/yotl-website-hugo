# How to edit the YOTL website

This guide is for anyone who needs to change the website. You do not need to
know programming. You only ever change **plain text files** in three places:

- `hugo.toml`: company name, logo, top menu, footer
- the `content` folder: the text of each page
- the `data` folder: lists (services, team, contact details and so on)

It works the same way as the Headstream website: it is built with **Hugo**.

---

## 1. Start the website on your computer

You need **Hugo (extended)** installed once. It is already installed on this
PC. On another Windows PC, open PowerShell and type:

```
winget install Hugo.Hugo.Extended
```

Then, every time you want to work on the site:

1. Open PowerShell in the website folder, for example
   `D:\Projects\yotl-website-hugo`.
2. Type this and press Enter:

   ```
   hugo server -D
   ```

3. Open your web browser at **http://localhost:1313**

Leave PowerShell open while you work. Every time you **save** a file, the page
in the browser reloads by itself and shows your change.
To stop the site, click in PowerShell and press **Ctrl + C**.

If an item is ever marked as a placeholder, it shows a yellow
**Placeholder** badge while you work (see section 9).

---

## 2. Where each piece of text lives

| What you see | File to edit |
| --- | --- |
| Company name, logo, top menu, footer text and links | `hugo.toml` |
| Home page text (buttons, intro, sections) | `content/_index.md` |
| Home page headline, slogan, supporting line, Pashto and Dari names | `data/brand.yaml` |
| About page | `content/about/_index.md` |
| Values (About page and Home) | `data/values.yaml` |
| Leadership page text | `content/about/leadership.md` |
| Leadership: the two executives | `data/leadership.yaml` |
| Leadership: the six department cards, and the short list on the About page | `data/organization.yaml` |
| Services page text | `content/services/_index.md` |
| The services themselves (Services page and Home) | `data/services.yaml` |
| How we work page text | `content/how-we-work/_index.md` |
| How we work steps and phases (timeline) | `data/workflow.yaml` |
| Operations page text | `content/operations/_index.md` |
| Operations maintenance cards | `data/maintenance.yaml` |
| Safety and quality page text | `content/safety-quality/_index.md` |
| Safety and quality control cards | `data/hse.yaml` |
| Coverage page text (caption, help, list view) | `content/coverage/_index.md` |
| Map legend, Kabul lines and any future project dots | `data/map.yaml` |
| Contact page text, the "Send an inquiry" box and its email template, "What happens next" | `content/contact/_index.md` |
| Email address, phone numbers and location (Contact page, Careers page and footer) | `data/contact.yaml` |
| FAQ page (questions and answers) | `content/faq/_index.md` |
| Careers page (how to apply, teams) | `content/careers/_index.md` |
| Licences and registration, qualification documents, six-month plan (About page) | `content/about/_index.md` |
| "Why YOTL" cards and the "Working across Afghanistan" band (Home) | `content/_index.md` |
| Floating "Send an inquiry" button | `hugo.toml` (`[params.quote_button]`) |
| "Planning a new site or need support?" band above the footer | `hugo.toml` (`[params.cta_band]`) |
| Registration line in the footer | `hugo.toml` (`[params.footer]`, `registration_line`) |
| "Page not found" page | `content/not-found.md` |
| Colours | `assets/css/main.css` (the THEME block at the very top) |

Every file starts with notes (lines beginning with `#`) that explain what it
controls. Read them first.

**Do not edit** `data/afghanistan_provinces.yaml`. It holds the province
shapes for the map and was made by a program.

---

## 3. Two kinds of file: TOML and YAML

### TOML (only `hugo.toml`)

Each setting is one line: a name, `=`, and the value in double quotes.

```toml
name = "YOTL"
```

- Change only the text **inside the quotes**. Keep both quotes.
- If your text needs a double quote inside it, use a single quote `'` instead.
- A line like `[params.footer]` starts a group. Do not rename it.
- Each `[[menu.main]]` block is one link in the top menu:
  `name` is the text people see, `pageRef` is the page it opens and
  `weight` is the order (smaller numbers come first).

### YAML (the `data` files and the top of every `content` file)

In the `content` files, the text sits between two lines of three dashes `---`.
Everything between them is YAML. Do not delete the `---` lines.

```yaml
title: Services
lead: Telecom infrastructure services for licensed operators.
```

**The three YAML rules**

1. **Spaces at the start of a line matter.** They show what belongs together.
   Keep them exactly as they are. Use the space bar, **never the Tab key**.
2. **A dash `- ` starts a list item.** To add an item, copy a whole item (every
   line of it), paste it below the last one, then change the text.
3. **Quotes when needed.** If your text contains a colon followed by a space
   (`: `), or starts with a symbol such as `'`, `"`, `#`, `*`, `&` or `[`,
   put the whole text in double quotes:

   ```yaml
   title: "Services: what we do"
   ```

---

## 4. Change some text

1. Find the file in the table above and open it in a text editor
   (Notepad works; Visual Studio Code is nicer).
2. Find the text you see on the website.
3. Change only the part **after the colon** (YAML) or **inside the quotes** (TOML).
4. Save. The browser updates by itself.

Never change the word before the colon (like `title:` or `lead:`). The
website looks for those exact words.

---

## 5. The Leadership page

**The executives** are in `data/leadership.yaml`. Each person is one item
under `members:`:

```yaml
  - name: Mohammad Asif Arifzai
    initials: MA
    role: Director / President
    text: "Previously held leadership positions in ..."
```

- `initials` are the letters in the round badge. No photos are used.
- **Add a person:** copy the four lines of one item, paste them at the end of
  the list, and change the text. Keep the same spaces at the start of lines.
- **Remove a person:** delete all four lines of that item.

**The departments** are in `data/organization.yaml`. Each department has a
`name`, a `lead` (the lead role) and five `tasks`. The same file holds the
reporting line and the two notes under the cards. These are departments, not
people: do not add staff names there.

Do not add contact details or qualifications that are not approved.

---

## 6. The Coverage map: service area and markers

**Service area.** The whole map is tinted because YOTL's service area is all
of Afghanistan. The words for it are in the `service_area:` group in
`data/map.yaml` (the legend line and the line shown when a province is
selected). The page intro and the caption under the map are in
`content/coverage/_index.md`. Say "service area", not network coverage.

**Kabul hub and connection lines.** The lines from Kabul to every province
are a decoration showing reach across the country. They are not real network
links or project sites (the caption says so). They are drawn automatically.
In `data/map.yaml`, the `connections:` group controls them:
`show: true` or `show: false` turns them on or off, and `hub: kabul` sets
the centre (use any province name from the list at the top of that file).

**Markers (dots).** There are no markers on the map yet, because there are no
verified projects yet. When there is one, open `data/map.yaml`, go to the
last line, `markers: []`, and replace it with:

```yaml
markers:
  - type: verified
    province: kabul
    label: Kabul
```

- `province` says where the dot goes. It is placed in the middle of the
  province automatically. The province names you can use are in the notes at
  the top of the file.
- `label` is the name shown in the list under the map.
- To add another marker, copy the three lines of an item (from `- type:`),
  paste them below and change them.
- To remove all markers again, put back the single line `markers: []`.

`type` chooses the marker: `verified` (green dot), `interest` (orange dot)
or `planned` (dashed ring). Only use `verified` for real, documented
projects. The legend shows "Verified project: None yet" until there is one;
"Area of business interest" and "Planned" appear in the legend only while a
marker uses them.

If a marker is not confirmed yet, add the line `dummy: true` to it (lined up
with `type:`). It then shows a Placeholder badge and blocks the live build.

---

### 6b. The "Send an inquiry" box on the Contact page

There is no form to connect. The **Write an email** button opens the
visitor's own email program with the subject "Inquiry for YOTL" and short
lines to fill in (company, contact name, service needed, site location,
details). The phone numbers below it can be tapped to call on a phone.

- To change the subject or the lines, open `content/contact/_index.md` and
  edit `subject:` and the `body_lines:` list under `inquiry:`.
- To change the email address or the phone numbers, edit `data/contact.yaml`.
  They change everywhere at once: Contact page, Careers page and footer.

### 6c. Careers, FAQ and the menu

- **Careers:** the page text is in `content/careers/_index.md`. CVs go to the
  email address in `data/contact.yaml`.
- **Add a question:** in `content/faq/_index.md`, copy a `question` and its
  `answer` line, paste them below and edit.
- **Menu:** About, Leadership, Careers and FAQ sit in the **Company**
  drop-down. Its links are the blocks in `hugo.toml` with `parent = "about"`.
- **Projects:** there is no Projects page, because there are no verified
  projects yet. Ask for one to be added when a completed project has been
  approved for publication by the operator.

---

## 7. Replace the logo

1. Put the new image file in `static/assets/img/`, for example
   `static/assets/img/new-logo.png`.
2. Open `hugo.toml` and find the `[params.logo]` group.
3. Change `file` to the new name: `file = "/assets/img/new-logo.png"`.
4. Set `width` and `height` to the size you want it shown at. Keep the same
   proportion as the image (if the image is 600 by 300, use 150 and 75).

---

## 8. Change the colours

Open `assets/css/main.css`. At the very top is a block called
**THEME: change colours here**. Each line is one colour, for example:

```css
  --orange: #f47b20;   /* buttons, highlights, map dots */
```

Change only the colour code (the part starting with `#`). You can find colour
codes with any online "colour picker". Save, and the site updates.
Do not change anything below the THEME block.

### Make the animations faster or slower

All motion on the site is slow and calm on purpose. You can change the speeds
in three places. Change only the numbers, save, and reload the page.

- **Home page 3D scene** (the tower, the houses around it and the moving
  lights): open `static/assets/js/tower3d.js`. At the very top is a
  block called **SPEED**. Smaller numbers make it slower, and 0 stops that movement:
  - `BUILD_SECONDS`: how many seconds the opening "building the tower" animation takes (0 skips it and shows the finished tower)
- **The 3D picture at the top of the How we work page** (six platforms joined by a glowing path): open `static/assets/js/process3d.js`. At the very top is a block called **PROCESS_SPEED**: `ROTATE` (turning), `TRAVEL` (the light moving along the path), `RINGS` (signal rings on the finished tower), `GLOW_OUT` (how slowly a platform stops glowing) and `BOB` (camera drift). Smaller numbers are slower; 0 stops that movement. The words screen readers hear are `scene_label` in `content/how-we-work/_index.md`.
- **The 3D picture at the top of the Operations and maintenance page** (a service visit to a tower site): open `static/assets/js/ops3d.js`. At the very top is a block called **OPS_SPEED**: `CYCLE_SECONDS` (how long one whole visit takes, bigger is slower), `ROTATE`, `DATA` (the light on the line to the monitoring screen), `RINGS`, `BEACON` and `BOB`. The words screen readers hear are `scene_label` in `content/operations/_index.md`.
- **The still pictures shown before the 3D starts.** To make pages appear fast, each 3D picture first shows a still image (`static/assets/img/scene-tower.webp`, `scene-process.webp` and `scene-ops.webp`). The 3D is downloaded a moment later, once the page has loaded and the picture is on screen, and then fades in over the still image. Visitors who ask their device for less motion keep the still image. If you change a 3D scene a lot, ask a developer to make new still images so the two match.
- **The fact strip under the top of the home page** (four short facts with small drawings) is `trust` in `content/_index.md`. Facts only. The six delivery gates on the home page take their drawings from `lifecycle.icons` in the same file, one per gate in the same order. Drawing names you can use: tower, pin, civil, power, bolt, share, antenna, wrench, check, shield, ladder, hook, clipboard, lock, leaf, land, calendar, generator, key, box, logistics, gauge, person.
- **The drawing of the telecom site lower on the home page** builds itself step by step when it scrolls into view. Change how long that takes with `--scene-build-seconds` in the **MOTION SPEED** block at the top of `assets/css/main.css` (a plain number of seconds, 20 now). In the same block, `--scene-link-blink` sets the blink of the small lights on the mountain masts and `--scene-clouds` the drift of the clouds.
  - `ROTATE`: how fast the whole scene turns
  - `SIGNAL`: how fast the lights travel along the arcs
  - `BEACON`: the blink of the light on top of the tower
  - `RINGS`: the rings spreading from the antennas
  - `GLOW_IN` and `GLOW_OUT`: how quickly a house lights up, and how slowly it fades
  - `BOB` and `PARALLAX`: the gentle drift of the view and how it follows the mouse
- **Coverage map lights**: open `layouts/partials/map-network.html`. At the
  top, `FLOW_SECONDS` is how many seconds one light takes to travel (bigger = slower).
- **Other page animations** (the map lines drawing in, the Kabul glow and the
  pulsing rings in the drawings): in `assets/css/main.css`, right after the
  THEME block, is a block called **MOTION SPEED**. These are times in seconds,
  so bigger numbers are slower.

Visitors who have switched off animations on their device never see any of
this motion.

---

## 9. Placeholders: approve an item

Today there are **no placeholders**: every item on the site is approved
text. If you add temporary text later, mark it in the file with:

```yaml
dummy: true
```

(or `needs_approval: true`). While you work with `hugo server`, these items
show a yellow **Placeholder** badge.

**To approve an item:** replace its text with the real, approved text, then
change `dummy: true` to `dummy: false`. Save. The badge disappears.

**To see every placeholder that is left**, open PowerShell in the website
folder and type:

```
.\check.ps1 -List
```

If Windows says running scripts is disabled, use this instead:

```
powershell -ExecutionPolicy Bypass -File .\check.ps1 -List
```

The live text must not use the word "international" unless the owner
confirms it is accurate. The final build stops if it finds it.

---

## 10. Build the final website and publish it

Type:

```
.\check.ps1
```

This lists any placeholders that are left, then builds the final website.

- If items are left, it says **NOT READY** and lists each one with its file.
  This is on purpose: the live site cannot be built while placeholder text
  remains, or while live text uses the word "international".
- When everything is approved, it says **PASSED**. The finished website is in
  the `live-build` folder. Upload the **contents** of `live-build` to your web host.

You can also run the build directly with `hugo` (same check, same result).

**The web address** is `baseURL` in `hugo.toml`. Today it is the GitHub Pages
address. If the company gets its own domain, change it, for example
`baseURL = "https://www.your-domain.af/"` (keep the slash at the end).

**Publishing with GitHub Pages** (like Headstream). The workflow
`.github/workflows/hugo.yml` ("Deploy site to Pages") runs every time you push
to the `main` branch. It builds the **final** website, with the same
pre-launch check, and publishes it at
https://zahidullah200.github.io/yotl-website-hugo/ . If a placeholder is left,
the build fails and the site online stays as it was. Wait 1 to 2 minutes after
pushing, then reload the page.

**A preview copy** for others to review, hidden from search engines:

```
hugo --environment preview --destination preview-build
```

---

## 11. Common mistakes and how to fix them

When something is wrong, `hugo server` stops updating and PowerShell shows a
red **ERROR** line. It always names **the file and the line number**. The
numbers after the file name are `line:column`.

| What you see in the error | What it usually means | Fix |
| --- | --- | --- |
| `mapping value is not allowed in this context` | Wrong spaces at the start of a line, **or** text with `: ` in it that has no quotes | Go to that line. Make the spaces match the lines around it, or put the text in double quotes |
| `found character that cannot start any token` | A Tab character, or text starting with a symbol | Replace Tabs with spaces; put the text in double quotes |
| `did not find expected key` / `did not find expected '-' indicator` | A list item's lines are not lined up | Make each line of the item start at the same place as in the other items |
| `failed to load config` ... `hugo.toml` ... `basic strings cannot have new lines` | A missing closing quote `"` in `hugo.toml` | Add the closing quote at the end of the value |
| `PRE-LAUNCH CHECK FAILED` | You ran the final build while placeholders remain | Approve the items listed (section 9), or use `hugo server -D` to keep working |

One mistake in a data file can cause a second error about another page (for
example `can't iterate over <nil>` on the coverage page). Fix the **first**
error in the list; the rest go away.

**Tip:** if you are stuck, undo your last change (Ctrl + Z in the editor),
save, and try again more carefully.

---

## 12. Do not touch

These folders make the website work. Do not change them:

- `layouts` (the page designs)
- `static/assets/js` and `static/assets/vendor` (the 3D scene and the map), except the SPEED block at the top of `tower3d.js` the PROCESS_SPEED block at the top of `process3d.js` and the OPS_SPEED block at the top of `ops3d.js`
- `public`, `live-build`, `preview-build` and `resources` (made by Hugo every time; safe to delete)
- `data/afghanistan_provinces.yaml` (province shapes)
