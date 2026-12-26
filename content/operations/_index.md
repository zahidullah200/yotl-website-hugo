---
# OPERATIONS AND MAINTENANCE page text (address: /operations/).
# The maintenance cards are in data/maintenance.yaml.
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

# Page title and intro.
title: Operations and maintenance
description: How YOTL delivers SLA-led preventive and corrective maintenance after handover.
lead: Preventive and corrective maintenance driven by each operator's SLA, with evidence behind every ticket closure.
# What screen readers say about the 3D picture at the top of the page.
scene_label: Interactive 3D illustration of a service visit to a tower site, with a technician, checked equipment and a monitoring screen. Drag to rotate.

# Opening paragraphs.
paragraphs:
  - We set up preventive and corrective maintenance systems before accepting any OPEX responsibility. The model is driven by the operator's SLA and supported by planned maintenance, ticketing and escalation, field dispatch, power assurance, site-access control, spares and logistics, inspection evidence, root-cause reporting and closure documentation.
  - Generator and power-system servicing follows manufacturer requirements and the operator's approved maintenance schedule rather than a single universal interval.

# Bottom section.
model:
  heading: After handover
  lead: "Our post-handover model has three parts. SLA targets are set by contract."
  items:
    - icon: calendar
      name: Prevent
      text: Scheduled inspections, and generator, battery, solar, tower and compound maintenance.
    - icon: wrench
      name: Respond
      text: Ticketing, escalation, dispatch, restoration and corrective action under the agreed SLA.
    - icon: gauge
      name: Improve
      text: Root-cause analysis, repeat-fault tracking, stock planning and performance reporting.

measurable:
  heading: Measurable service
  text: SLA response and restoration targets are adopted from each operator contract. We keep an escalation matrix, a site and asset register, a maintenance calendar, fault history, evidence-based ticket closure and management reporting, so operators can measure availability, response, repeat faults and maintenance completion.

---
