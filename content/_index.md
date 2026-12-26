---
# HOME PAGE text.
# The headline, slogan and supporting line are in data/brand.yaml.
# Service cards come from data/services.yaml, values from data/values.yaml.
#
# HOW TO EDIT (read this first)
#   - Only change the text AFTER the colon. Never change the word before it.
#   - Keep the spaces at the start of each line exactly as they are.
#     YAML uses those spaces to know what belongs together. Use spaces, never Tab.
#   - A line that starts with a dash "- " is one item in a list. To add an item,
#     copy a whole item (every line of it) and paste it below, then edit it.
#   - If your text contains a colon ":" or starts with a quote or a symbol,
#     put the whole text in double quotes: text: "Note: like this"
#   - Lines starting with # are notes for you. The website ignores them.
#   - Save the file. The page reloads by itself while "hugo server" is running.

# Browser tab title and the description search engines show.
title: Home
description: YOTL is an Afghan-registered telecom infrastructure and logistics company, focused on new tower and complete passive-site development for licensed operators in Afghanistan.

# Top of the page (hero). Buttons: "label" is the text, "link" is where it goes.
# tower_label is read aloud by screen readers for the 3D tower.
hero:
  tower_label: Interactive 3D illustration of a telecom tower sending signal to nearby homes and devices. Drag to rotate.
  # Read aloud for the small round button that replays the tower-building animation.
  replay_label: Replay tower build animation
  buttons:
    - label: Our services
      link: /services/
      style: primary
    - label: Contact us
      link: /contact/
      style: ghost

# Intro paragraph under the headline. Live copy must not use the word "international".
intro:
  text: An infrastructure-first company. YOTL is an Afghan-registered company established to support licensed telecommunications operators with new tower infrastructure and related technical and logistical services.

# The strip of short facts just under the top of the home page. Facts only.
# "icon" is the small drawing (see the icon names in EDITING.md).
trust:
  - icon: shield
    text: Afghan-registered company
  - icon: clipboard
    text: Corporate licence no. 115850
  - icon: pin
    text: "Service area: all 34 provinces"
  - icon: tower
    text: Six core services

# The numbered delivery stages (the six gates, short names).
# "icons" gives one small drawing per stage, in the same order.
lifecycle:
  icons: [clipboard, pin, civil, logistics, tower, check]
  link:
    label: See how we work
    url: /how-we-work/
  eyebrow: The delivery lifecycle
  heading: Six gates from requirement to accepted site
  steps:
    - Qualify and receive requirement
    - Survey and select candidate
    - Engineer and obtain approvals
    - Procure and mobilize
    - Construct and inspect
    - Test, accept and operate

# Services section heading (the cards are in data/services.yaml).
services_section:
  eyebrow: Services
  heading: What we do
  lead: Our primary focus is new tower and complete passive-site development. Maintenance and site sharing are follow-on services for the sites we deliver.
  # The small link at the bottom of each service card.
  more: Learn more

# "Why YOTL" cards (after "What we do"). Every point comes from the business plan.
# icon is one of the small drawings: shield, clipboard, check, tower, wrench, key
why:
  eyebrow: Why YOTL
  heading: What operators can expect from us
  items:
    - icon: clipboard
      name: Documented gates
      text: Every site passes six delivery gates, from qualified requirement to accepted site, with records at each step.
    - icon: shield
      name: Safety first
      text: No schedule or commercial target overrides safe work practices. Everyone on site has stop-work authority.
    - icon: check
      name: Operator-approved methods
      text: We build to approved designs, operator terms of reference and agreed acceptance tests.
    - icon: tower
      name: One lifecycle partner
      text: From survey and engineering to construction, acceptance and maintenance, one team stays accountable.

# Service-area band (links to the Coverage page).
service_area:
  eyebrow: Service area
  heading: Working across Afghanistan
  text: Our service area covers all of Afghanistan, all 34 provinces.
  link:
    label: See the coverage map
    url: /coverage/

# "How we work" section with the green check list.
how_we_work:
  eyebrow: How we work
  heading: Every site passes through documented gates
  paragraphs:
    - Each tower is managed through documented gates, from the qualified requirement to the accepted site. Regulated work is carried out only under a valid issued authorization and operator-specific written approvals.
    - No irreversible site or construction commitment is made without the applicable written operator approval, land/access basis and required permits.
  link:
    label: See the delivery gates and workflow
    url: /how-we-work/
  checklist:
    - Clear customer requirement and approved location
    - Lawful land and access basis
    - Approved engineering and bill of quantities
    - Controlled procurement and competent resources
    - HSE and QA/QC records, testing and acceptance
    - As-built handover and an operational maintenance file

# Dark values section heading (the values are in data/values.yaml).
values_section:
  eyebrow: Our values
  heading: Safety first, quality documented

# Light blue box at the bottom of the page.
cta:
  heading: Planning a rollout, a new site or a maintenance contract?
  text: Talk to us about your requirements and terms of reference.
  button:
    label: Get in touch
    link: /contact/

---
