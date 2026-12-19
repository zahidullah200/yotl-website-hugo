---
# HOME PAGE text.
# The headline, signature and supporting line are in data/brand.yaml.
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
#   - "dummy: true" means the item is a PLACEHOLDER (not approved yet). It shows a
#     yellow "Placeholder" badge in the preview and blocks the live build. When the
#     text is approved, change it to "dummy: false". "needs_approval: true" works the same.

# Browser tab title and the description search engines show.
title: Home
description: YOTL is an Afghanistan-based telecom infrastructure and logistics company focused on telecom towers, sites, power systems and maintenance.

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

# Default intro paragraph under the headline. Live copy must not use the word "international".
intro:
  text: 'YOTL is an Afghanistan-based telecom infrastructure and logistics company. We focus on the delivery and lifecycle support of telecom towers and sites for licensed operators: survey, civil works, tower erection, power systems, commissioning support and maintenance.'

# Item D: alternative intro wording. Draft for review only. It is NEVER shown on
# the live site, only in a yellow review box in the preview.
variants_heading: Draft intro variants (review only, never shown on the live site)
intro_variants:
  - id: international-standards
    dummy: true
    needs_approval: true
    text: A telecom infrastructure company built to international engineering standards.
    note: Draft wording for review. Confirm it is accurate before any use.

# The numbered lifecycle steps.
lifecycle:
  eyebrow: The passive-infrastructure lifecycle
  heading: One partner from search ring to maintenance
  steps:
    - Opportunity and search-ring support
    - Survey and site readiness
    - Design and bill of quantities
    - Civil and tower works
    - Power and grounding
    - Testing and handover
    - OPEX and maintenance

# Services section heading (the cards are in data/services.yaml).
services_section:
  eyebrow: Services
  heading: What we do
  lead: Tower and site delivery, power infrastructure and field services for licensed operators, carried out within the authorized scope and each operator's terms of reference.

# "How we work" section with the green check list.
# "Why YOTL" cards (after "What we do"). Every point comes from the business plan.
# icon is one of the small drawings: shield, clipboard, check, tower, wrench, key
why:
  eyebrow: Why YOTL
  heading: What operators can expect from us
  items:
    - icon: clipboard
      name: Documented gates
      text: Every site passes regulatory, commercial, engineering, HSE, quality and acceptance gates, with records at each step.
    - icon: shield
      name: Safety first
      text: No schedule or commercial target overrides safe work practices. Stop-work authority applies on every site.
    - icon: check
      name: Operator-approved methods
      text: We build to approved designs, operator terms of reference and agreed acceptance tests, within our authorized scope.
    - icon: tower
      name: One lifecycle partner
      text: From search ring and survey to construction, handover and maintenance, one team stays accountable.

# Service-area band (links to the Coverage page).
service_area:
  heading: Working across Afghanistan
  text: Our service area covers all of Afghanistan, all 34 provinces.
  link:
    label: See the coverage map
    url: /coverage/

how_we_work:
  eyebrow: How we work
  heading: Every site passes through documented gates
  paragraphs:
    - Each tower is managed through documented regulatory, commercial, engineering, HSE, quality and acceptance gates. A Grade-A licence is never treated as a substitute for site-specific approvals, operator terms of reference, land rights or technical acceptance.
    - No permanent works are mobilized on verbal discussions alone. Written approval or award comes first.
  link:
    label: See the 14-stage delivery workflow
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
