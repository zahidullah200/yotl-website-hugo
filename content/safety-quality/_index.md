---
# SAFETY AND QUALITY page text (address: /safety-quality/).
# The control cards are in data/hse.yaml.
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
title: Safety and quality
description: How YOTL manages health, safety, security, environment and quality on every site.
lead: No schedule or commercial target overrides safe work practices. Quality is built to approved design and documented through inspection, testing and acceptance.

# Heading above the control cards.
quality:
  heading: Quality checkpoints
  items:
    - icon: box
      name: Materials
      text: Approved specifications, certificates, traceability and inspection on receipt.
    - icon: clipboard
      name: Hold points
      text: Foundation, structural assembly, grounding, power and safety are inspected and released before work continues.
    - icon: check
      name: Final dossier
      text: Test records, as-built drawings, asset details, snag closure and acceptance sign-off.
  standards_line: Applicable law, issued authorization and operator-approved designs govern each project; code editions and acceptance criteria are confirmed in each terms of reference.

controls_heading: HSE and security controls

# Regulatory framework (business plan section 5).
regulatory_heading: Regulatory framework
regulatory_text: We maintain a live regulatory and institutional register and verify current requirements before each formal submission or project commitment.
regulatory:
  - name: ATRA
    text: Telecom-sector regulator for licensing and authorization, regulatory procedures, compliance and sector oversight.
  - name: MCIT
    text: National telecom and ICT policy direction and oversight of sector development.
  - name: Operator requirements
    text: Each operator's vendor registration, procurement, technical terms of reference, HSE, security, quality, acceptance and SLA requirements.
  - name: Site-specific approvals
    text: Corporate, tax and customs, land and municipal, right-of-way and electricity (DABS) requirements, depending on the site and transaction.

# Document control table (business plan section 17, selection).
documents_heading: Document control
documents_text: 'Every project is documentation-driven. Key records and when they are required:'
documents_table:
  caption: Key project documents and when they are required
  column_document: Document
  column_when: When
documents:
  - name: Operator prequalification file
    when: Before RFQ or award
  - name: Terms of reference, contract or purchase order
    when: Before mobilization
  - name: Site survey and candidate approval
    when: Before land or design commitment
  - name: Land lease, access rights and local approvals
    when: Before construction
  - name: Approved drawings, calculations and BOQ
    when: Before procurement and construction
  - name: HSE plan, JSA and permits to work
    when: Before and during site works
  - name: Inspection and test records, NCRs
    when: During construction and acceptance
  - name: Commissioning, acceptance and snag closure
    when: Before operational handover
  - name: As-built, site dossier and asset register
    when: At handover
  - name: Maintenance, SLA and ticket records
    when: Throughout OPEX

# Bottom section.
verification:
  heading: Verification principle
  text: 'We submit only current and verifiable corporate, regulatory, tax, financial, staffing and technical documents. We do not make unsupported experience claims: references are added as projects are completed.'

---
