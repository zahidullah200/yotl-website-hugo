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

# "Field teams and delivery readiness": who does the work. "icon" is a small drawing
# (names are listed in EDITING.md). The evidence panel and note follow the cards.
teams:
  eyebrow: Field teams
  heading: Field teams and delivery readiness
  lead: YOTL will mobilize multidisciplinary teams and qualified subcontractors to meet operator-approved site requirements. Defined responsibilities and competence checks support reliable execution.
  items:
    - icon: pin
      name: Site acquisition and pre-design
      text: Commercial and survey personnel for search rings, GPS and site evidence, access and land coordination, survey reports, candidate comparisons and preliminary estimates.
    - icon: tower
      name: Civil works and tower erection
      text: Technical Lead and civil/tower specialists for foundations, tower assembly, rigging and lifting plans, inspection hold points, measurements and as-built records.
    - icon: power
      name: Power and electromechanical
      text: Qualified electrical and mechanical resources for load checks, grid, solar, batteries and generators, earthing and bonding, approved isolation and commissioning evidence.
    - icon: gauge
      name: Regional maintenance and NOC
      text: O&M lead, NOC/incident coordinator and field supervisors for agreed alarms, dispatch, maintenance records, power reliability, uptime and SLA reporting.
    - icon: logistics
      name: Supply chain and project logistics
      text: Supply Officer and logistics team for vendor qualification, sourced materials, spares, vehicle and load checks, heavy-equipment transport, warehouse and receipt records.
    - icon: shield
      name: HSE, QA/QC and site assurance
      text: Assurance lead and competent inspectors for contractor readiness, work permits, safe execution, nonconformance closure, test records and regulatory escalation.
  evidence:
    heading: Mobilization and resource evidence
    parts:
      - icon: person
        name: People and equipment
        text: Before dispatch, we confirm assigned engineers, supervisors, trained erectors, technicians and subcontractors, and verify competencies, PPE, inspected lifting equipment, calibrated test tools, vehicles and approved materials.
      - icon: pin
        name: Regional deployment
        text: We start with core leads and vetted partners and allocate regional crews when sites and demand are confirmed. Access, transport, spares, escalation and coverage plans are set per contract, and capacity is verified before commitment.
  note: Mobilization depends on actual staffing, subcontractor approval, technical resources, site permits and contracts.

# "Performance measures": what is measured with each operator. No numbers here:
# targets are agreed per contract.
measures:
  eyebrow: Performance
  heading: Performance measures we agree with operators
  items:
    - icon: calendar
      name: Delivery
      text: Milestone adherence, first-pass acceptance, snag closure.
    - icon: shield
      name: Safety and quality
      text: Inductions, audits, corrective actions, inspection pass rates.
    - icon: gauge
      name: Availability
      text: Preventive-maintenance completion, response and restoration, repeat faults.
  callout:
    name: SLA discipline
    text: Response, restoration and availability targets are defined by contract and measured against the approved SLA. Baseline and target values are agreed per operator contract.

measurable:
  heading: Measurable service
  text: SLA response and restoration targets are adopted from each operator contract. We keep an escalation matrix, a site and asset register, a maintenance calendar, fault history, evidence-based ticket closure and management reporting, so operators can measure availability, response, repeat faults and maintenance completion.

---
