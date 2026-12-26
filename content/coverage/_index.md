---
# COVERAGE page text (address: /coverage/).
# The orange dots and the legend are in data/map.yaml.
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
title: Coverage
description: YOTL's service area covers all of Afghanistan, all 34 provinces.
lead: "YOTL's service area covers all of Afghanistan, all 34 provinces. Verified project locations will be shown here as they are delivered."

# Texts around the map.
map_text:
  caption: "Province boundaries from Natural Earth (public domain), simplified. The whole country is YOTL's service area. Lines illustrate reach from Kabul across all provinces; they are not network links or project sites."
  help: Select a province, or move to it with the Tab key and press Enter, to see its details.
  source_label: 'Source:'
  source:
    name: Natural Earth, Admin 1 – States, Provinces (1:10m)
    url: https://www.naturalearthdata.com/
    licence: Public domain
    note: Province names corrected for Panjshir and Daykundi, which the dataset labels as Parwan and Uruzgan.
  legend_heading: Legend
  details_heading: Province details
  no_selection: No province selected.
  no_info: No verified project information for this province yet.
  list_heading: List view
  list_intro: The same information as the map, as a list.
  markers_heading: Markers
  verified_label: 'Verified projects:'
  verified_none: none yet.

---
