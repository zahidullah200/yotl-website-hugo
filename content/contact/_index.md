---
# CONTACT page text (address: /contact/).
# The email address, phone numbers and location are in data/contact.yaml.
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

title: Contact
description: Contact YOTL about new tower and site requirements, terms of reference, prequalification and maintenance contracts.
lead: Operators, suppliers and subcontractors are welcome to get in touch about requirements, terms of reference and prequalification.

# Small labels in front of the contact details.
labels:
  email: "Email:"
  phone: "Phone:"
  location: "Location:"

# "Send an inquiry" box. The button opens the visitor's email program with the
# subject and the empty fields below already filled in.
inquiry:
  heading: Send an inquiry
  intro: Email us your requirement. The button opens your email program with a short template to fill in. You can also call us on one of the numbers below.
  button: Write an email
  subject: Inquiry for YOTL
  # Each line becomes one line of the email.
  body_lines:
    - "Company:"
    - "Contact name:"
    - "Service needed:"
    - "Site location / province:"
    - "Details:"
  phones_heading: Or call us

next_steps:
  heading: What happens next
  steps:
    - We review your request or RFQ/terms of reference.
    - We confirm scope, site details and the approvals needed.
    - We prepare a technical and commercial proposal.
    - Work starts only after written approval or award.

send_heading: What to send us
send_list:
  - Your search ring, coordinates or site list
  - Terms of reference, RFQ or RFP documents
  - Your vendor registration or prequalification checklist
  - Tower, civil, power and acceptance specifications
suppliers_text: "For suppliers and subcontractors: we qualify vendors and contractors on technical capability and HSE record before any award."
---
