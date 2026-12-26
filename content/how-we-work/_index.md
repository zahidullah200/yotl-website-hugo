---
# HOW WE WORK page text (address: /how-we-work/).
# The workflow steps and phases are in data/workflow.yaml.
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
title: How we work
description: How YOTL delivers a site, through six documented gates and a 14-step workflow, with controlled engineering and procurement.
lead: A documented, gate-based workflow from the operator's requirement to an accepted, maintained site.
# What screen readers say about the 3D picture at the top of the page.
scene_label: Interactive 3D illustration of the six delivery gates as rising platforms joined by a glowing path, from survey to a finished tower. Drag to rotate.

# Workflow section heading and intro.
# The six delivery gates. "gate" is what must be true before the next stage starts.
# "includes" (optional) lists the main documents of that stage.
# "icon" is the small drawing: clipboard, pin, civil, logistics, tower, check (and others).
gates:
  heading: Six delivery gates
  lead: Every site moves through six stages. Each stage ends at a gate that must be passed before the next one starts.
  gate_label: "Gate:"
  items:
    - name: Qualify and receive requirement
      icon: clipboard
      gate: Approved opportunity
    - name: Survey and select candidate
      icon: pin
      gate: Operator-selected location
    - name: Engineer and obtain approvals
      icon: civil
      includes: TSSR, drawings, structural basis, BOQ, method statement, inspection and test plan (ITP) and HSE plan.
      gate: Release to build
    - name: Procure and mobilize
      icon: logistics
      gate: Mobilization release
    - name: Construct and inspect
      icon: tower
      gate: Verified works
    - name: Test, accept and operate
      icon: check
      includes: As-built drawings, the acceptance dossier, and operations and maintenance if contracted.
      gate: Accepted site / SLA
  control: No irreversible site or construction commitment is made without the applicable written operator approval, land/access basis and required permits.

workflow_heading: The 14-step site workflow
# The heading over the quality checkpoint cards (the cards themselves are on
# the Safety and quality page file: content/safety-quality/_index.md > quality).
quality_heading: Quality checkpoints
workflow_lead: The operator's current terms of reference, approved drawings, bill of quantities and written clarifications are the controlling technical basis for every site.

engineering_heading: Engineering standards
# Each standard is a card: "name" is the short title, "icon" the drawing.
engineering:
  - name: Structural design
    icon: tower
    text: Structural design for antenna, microwave and future co-location loads, with wind and seismic loads as applicable and the site soil conditions.
  - name: Foundations and erection
    icon: civil
    text: Foundation reinforcement and concrete inspection and curing, lift plans, bolt checks and verticality checks.
  - name: Earthing and bonding
    icon: bolt
    text: Earthing and bonding with continuity and resistance testing.
  - name: Power interfaces
    icon: power
    text: Grid, solar and backup power interfaces.
engineering_note: Applicable law, issued authorization and operator-approved designs govern each project; code editions and acceptance criteria are confirmed in each terms of reference.

procurement_heading: Procurement, logistics and subcontractors
procurement_text: Procurement is based on integrity, accountability, transparent competition where practical, specification compliance, segregation of duties and a complete audit trail. Operator-approved brands, specifications and project bills of quantities control technical purchasing.
procurement:
  - Organizational and project-specific procurement plans linked to bills of quantities and approved schedules.
  - An approved vendor and subcontractor register with due diligence, technical capability, HSE record and geographic reach.
  - Competitive quotations and tenders according to approved thresholds, with documented bid analysis and authorization.
  - Purchase orders and contracts that pass down the operator's quality, HSE, confidentiality, schedule and defect-correction obligations.
  - Goods-received inspection, material certificates, serial tracking, warehouse controls and controlled site issue.
  - Conflict-of-interest declarations and a prohibition on undisclosed related-party influence.
  - Supplier information, pricing and contract terms treated as confidential.
  - Subcontractor performance evaluation after each project or site batch.

---
