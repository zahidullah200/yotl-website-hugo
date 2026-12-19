---
# ABOUT page text (address: /about/).
# The values list is in data/values.yaml.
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

# Page title and intro under the title.
title: About YOTL
lead: An Afghanistan-based telecom infrastructure and logistics company, organized around what licensed operators expect from an infrastructure partner.

# Main text. Each item under "paragraphs" is one paragraph.
sections:
  - heading: Who we are
    paragraphs:
      - 'Yasir Omar Shirzad Telecom and Logistics Services Company (YOTL) is an Afghanistan-based telecom infrastructure and logistics company. Our focus is the delivery and lifecycle support of telecom towers and sites: site acquisition and survey support, civil works, tower erection, passive infrastructure, power and energy systems, grounding and lightning protection, access works, project logistics, commissioning support, and preventive and corrective maintenance.'
      - We are operator-led and demand-driven. We respond to operator requirements, terms of reference and search rings; survey and document candidate sites; prepare approved designs and HSE and QA/QC packages; construct and commission complete passive sites; and support them through contracted maintenance.
  - heading: How we are authorized
    paragraphs:
      - We keep corporate registration, telecom-sector authorization and project-specific operator approval clearly separate. Corporate registration establishes the legal entity. ATRA authorization defines the permitted Telecom Technical Service Provider (TTSP) scope. Each operator's terms of reference, contract, purchase order and site approval define the exact work, technical standard and acceptance criteria for a project.

# "Company facts" box on the right.
facts:
  heading: Company facts
  items:
    - label: Company name
      value: Yasir Omar Shirzad Telecom and Logistics Services Company
    - label: Brand name
      value: YOTL
    - label: Country of operation
      value: Afghanistan
    - label: Business category
      value: Telecom Technical Service Provider (TTSP), Grade A scope, subject to issued ATRA authorization
    - label: Legal form
      value: Afghan registered company

# Vision and mission (business plan 3.1 and 3.2).
vision:
  label: Vision
  text: To become a trusted Afghan telecom-infrastructure partner for licensed operators, recognized for safe execution, reliable tower and site delivery, responsive maintenance, transparent documentation and scalable nationwide support.
mission:
  label: Mission
  text: To support Afghanistan's network expansion and service quality by planning, building, maintaining and supporting telecom infrastructure in accordance with ATRA requirements, applicable law, operator terms of reference, approved engineering documents and strong HSE and QA controls.

# Heading above the values (the values are in data/values.yaml).
values_heading: Values

# Strategic objectives (business plan 3.4).
objectives_heading: Strategic objectives
objectives:
  - Obtain and maintain the legal and regulatory standing required for Grade-A TTSP operations.
  - Complete operator vendor and prequalification processes and build a qualified opportunity pipeline.
  - Build operator confidence through responsive bidding and controlled delivery of operator-approved sites and service orders.
  - Establish repeatable site-acquisition, engineering, procurement, construction, commissioning and OPEX systems.
  - Develop towers and sites that support safe access, reliable power, maintainability and future co-location where approved.
  - Build an internal compliance, HSE, QA/QC and document-control culture suitable for external audit and operator review.

# How we are organized (business plan 13).
organization_heading: How we are organized
organization:
  - name: Governance
    text: Overall accountability, strategy, external relations and major approvals.
  - name: Regulatory and legal
    text: ATRA compliance, corporate and legal records, contracts, land documentation and permit register.
  - name: Business development
    text: Operator accounts, prequalification, RFQs and terms of reference, pipeline and commercial coordination.
  - name: Technical
    text: Engineering standards, design approval and technical authority.
  - name: Projects and rollout
    text: Schedule, sites, subcontractors, reporting and acceptance.
  - name: Civil and tower
    text: Civil and tower engineering, survey, foundations, structural coordination and QA.
  - name: Power and electrical
    text: Solar, battery, generator, grid and rectifier design and commissioning.
  - name: Operations
    text: Ticketing, field dispatch, SLA monitoring, maintenance planning and operational reporting.
  - name: HSE and QA/QC
    text: Safety and quality systems, audits, inspection and test records, and corrective actions.
  - name: Procurement and logistics
    text: Sourcing, vendor management, warehouse, transport, material control and site delivery.
  - name: Finance, admin and HR
    text: Accounting, budgeting, payroll, tax, records, HR administration and internal controls.
# LICENCES AND REGISTRATION (shown below "Company facts").
# Each row is a PLACEHOLDER until the details are confirmed. Never type a
# licence or registration number here until it has been issued and approved
# for publication. When a row is approved, put the detail after "value:" and
# change dummy: true to dummy: false.
licences:
  heading: Licences and registration
  intro: Our authorizations, registration and tax documents are kept in our qualification package and shared with operators during prequalification.
  items:
    - label: ATRA authorization
      value: Details to be added
      dummy: true
    - label: Company registration
      value: Details to be added
      dummy: true
    - label: Tax identification (TIN)
      value: Details to be added
      dummy: true

# COMPANY DOCUMENTS (download list). PLACEHOLDERS: no files yet.
# When a document is ready, put the PDF in static/assets/docs/ and write its
# name after "file:", for example  file: /assets/docs/company-profile.pdf
# While "file" is empty the row says "available on request".
documents:
  dummy: true
  heading: Company documents
  pending: Available on request
  items:
    - name: Company profile
      file: ""
    - name: Capability statement
      file: ""
    - name: HSE and quality statement
      file: ""

leadership_link:
  label: Meet the leadership team
  url: /about/leadership/

---
