---
# CONTACT page text (address: /contact/).
# The email, phone, office address and hours are in data/contact.yaml.
# The social media and WhatsApp buttons are in data/social.yaml.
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
#     text is approved, change it to "dummy: false".

# Page title and intro.
title: Contact
lead: Operators, suppliers and subcontractors are welcome to get in touch about requirements, terms of reference and prequalification.

# Labels in the "Office details" card.
labels:
  email: 'Email:'
  phone: 'Phone:'
  whatsapp: 'WhatsApp:'
  office: 'Office:'
  hours: 'Hours:'

# ---------------------------------------------------------------------
# REQUEST A QUOTE FORM
# The form is NOT CONNECTED yet: pressing "Send request" only shows the
# not_connected_note below, and nothing is sent anywhere.
#
# To connect it later (no programming needed):
#   Option 1, Formspree (works with any host, free plan available):
#     1. Make a free account at formspree.io and create a form.
#     2. Copy the form address it gives you (it looks like
#        https://formspree.io/f/abcdwxyz) and paste it after "action:" below.
#   Option 2, Netlify Forms (only if the site is hosted on Netlify):
#     put  netlify  after "action:" below. Netlify then collects the messages.
# Then change dummy: true to dummy: false, and test it once with your own email.
# ---------------------------------------------------------------------
form:
  dummy: true
  action: ""
  heading: Request a quote
  intro: Tell us about your sites, rollout or maintenance requirement. Fields marked * are required.
  fields:
    name: Your name *
    company: Company or organization
    email: Email *
    phone: Phone
    service: Service needed
    service_choose: Choose a service
    service_other: Other or not sure
    message: Your requirement *
  submit: Send request
  not_connected_note: This form is not connected yet, so your message has not been sent. Please use the contact details on this page instead.
  privacy_note: We use your details only to reply to your enquiry. A full privacy notice will be added.

# "What happens next" steps, beside the form.
next_steps:
  dummy: true
  heading: What happens next
  steps:
    - We review your requirement, search ring or terms of reference.
    - We confirm the scope, the authorization it needs and any site survey.
    - We send a written proposal or the prequalification documents you asked for.
    - Work starts only after written approval or award, never on verbal discussions alone.

# Map box. A real office map can be added once the address is approved.
map_box:
  dummy: true
  text: Office location map will be added here once the address is approved.

# Right-hand column.
send_heading: What to send us
send_list:
  - Your search ring, coordinates or site list
  - Terms of reference, RFQ or RFP documents
  - Your vendor registration or prequalification checklist
  - Tower, civil, power and acceptance specifications
suppliers_text: 'For suppliers and subcontractors: we keep an approved vendor and subcontractor register with due diligence on technical capability and HSE record.'

---
