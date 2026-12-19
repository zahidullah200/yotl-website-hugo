# How to edit the YOTL website

This guide is for anyone who needs to change the website. You do not need to
know programming. You only ever change **plain text files** in three places:

- `hugo.toml`: company name, logo, top menu, footer
- the `content` folder: the text of each page
- the `data` folder: lists (services, team, map dots and so on)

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

While `hugo server` runs, placeholder items show a yellow **Placeholder**
badge and a yellow bar at the top says "Local build". That is normal.

---

## 2. Where each piece of text lives

| What you see | File to edit |
| --- | --- |
| Company name, logo, top menu, footer text and links | `hugo.toml` |
| Home page text (buttons, intro, sections) | `content/_index.md` |
| Home page headline, signature lines, supporting line | `data/brand.yaml` |
| About page | `content/about/_index.md` |
| Values (About page and Home) | `data/values.yaml` |
| Leadership page text | `content/about/leadership.md` |
| Leadership team cards | `data/leadership.yaml` |
| Services page text | `content/services/_index.md` |
| The services themselves (Services page and Home) | `data/services.yaml` |
| How we work page text | `content/how-we-work/_index.md` |
| How we work steps and phases (timeline) | `data/workflow.yaml` |
| Operations page text | `content/operations/_index.md` |
| Operations maintenance cards | `data/maintenance.yaml` |
| Safety and quality page text | `content/safety-quality/_index.md` |
| Safety and quality control cards | `data/hse.yaml` |
| Coverage page text (caption, help, list view) | `content/coverage/_index.md` |
| Orange map dots and the map legend | `data/map.yaml` |
| Contact page text, the "Request a quote" form, "What happens next" | `content/contact/_index.md` |
| Email, phone, WhatsApp number, office address and hours (Contact page and footer) | `data/contact.yaml` |
| Social media and WhatsApp buttons | `data/social.yaml` |
| FAQ page (questions and answers) | `content/faq/_index.md` |
| Projects page (case study cards) | `content/projects/_index.md` |
| Careers page (open roles, how to apply) | `content/careers/_index.md` |
| Licences, registration and company documents (About page) | `content/about/_index.md` |
| "Why YOTL" cards and the "Working across Afghanistan" band (Home) | `content/_index.md` |
| Floating "Request a quote" button | `hugo.toml` (`[params.quote_button]`) |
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

## 5. Add or remove a person on the Leadership page

Open `data/leadership.yaml`. Each person is one item under `members:`:

```yaml
  - dummy: true
    role: CEO / General Manager
    name: Name Surname
    responsibility: Overall leadership, strategy, contracts, licensing, finance and HR.
    bio: Biography to be added.
```

- **Add a person:** copy the five lines of one item, paste them at the end of
  the list, and change the text. Keep the same spaces at the start of lines.
- **Remove a person:** delete all five lines of that item.
- When the person's details are approved, change `dummy: true` to `dummy: false`.

Do not add contact details, qualifications or years of experience until
they are approved.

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

### 6b. The "Request a quote" form

The form on the Contact page is **not connected yet**. When someone presses
"Send request" it only shows a short note saying so, and nothing is sent.

To connect it (no programming needed), open `content/contact/_index.md` and
find `form:`. Then choose one:

- **Formspree** (works with any web host): make a free account at formspree.io,
  create a form, copy its address (it looks like `https://formspree.io/f/abcdwxyz`)
  and paste it after `action:`, like this:

  ```yaml
    action: "https://formspree.io/f/abcdwxyz"
  ```

- **Netlify Forms** (only if the site is hosted on Netlify): write `netlify`
  after `action:`.

Then change `dummy: true` to `dummy: false` under `form:` and send yourself
one test message. The "Service needed" list fills itself from `data/services.yaml`.

### 6c. Projects, Careers and FAQ

- **Add a project:** in `content/projects/_index.md`, copy a whole card (from
  the dash to `text:`), edit it and set `dummy: false`. Publish only projects the
  operator has approved for publication.
- **Add a job:** in `content/careers/_index.md`, edit the role under `roles:`.
  For "no open roles", write `roles: []`.
- **Add a question:** in `content/faq/_index.md`, copy a `question` and its
  `answer` line, paste them below and edit.
- **Menu:** these pages sit in the **Company** drop-down. Its links are the
  blocks in `hugo.toml` with `parent = "about"`.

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

Some text is temporary. It is marked in the file with:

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

The alternative homepage wording that uses the word "international" is
marked `needs_approval: true`. It is only ever shown in the yellow review box
in the preview. It never appears on the live site. The live text must not use
the word "international" unless the owner confirms it is accurate.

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

**Before the first launch**, open `hugo.toml` and set `baseURL` to the real
web address, for example `baseURL = "https://www.yotl.af/"`.

**Publishing with GitHub Pages** (like Headstream). There are two workflows in
`.github/workflows/`:

- `hugo.yml` ("Deploy PREVIEW site to Pages") runs every time you push to the
  `main` branch. It publishes the **preview** for the customer to review, at
  https://zahidullah200.github.io/yotl-website-hugo/ : placeholders show yellow
  badges, a "Preview build" banner sits at the top, and search engines are told
  not to list it. Wait 1 to 2 minutes after pushing, then reload the page.
- `deploy-production.yml` ("Deploy FINAL site (production)") is for launch
  day only. It never runs by itself: on GitHub open **Actions**, choose it, and
  press **Run workflow**. If any placeholder remains, the build fails and
  nothing is published. After the launch, stop the preview from replacing the
  final site: in `hugo.yml` delete the two lines `push:` and
  `branches: ["main"]`.

**A preview copy** for others to review, with badges and the review box shown
and hidden from search engines:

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
- `static/assets/js` and `static/assets/vendor` (the 3D scene and the map), except the SPEED block at the top of `tower3d.js`
- `public`, `live-build`, `preview-build` and `resources` (made by Hugo every time; safe to delete)
- `data/afghanistan_provinces.yaml` (province shapes)
