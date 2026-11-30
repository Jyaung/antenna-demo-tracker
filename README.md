# Antenna Demo Tracker

Single-file AvL-OS Tool, version 1.4, with antenna inventory, show antennas, demo records, equipment checklists, up to ten cases, and a calendar showing demo dates and expected returns.

## Open or install

Download antenna-demo-tracker-v1.4-calendar.html from this repository. The HTML requires AvL-OS to load and save records; GitHub is a source/download location, not the live data application.

1. Create or open the Antenna Demo Tracker Tool in AvL-OS.
2. Register the case-sensitive Data Table name antenna_demos in the Tool settings. Keep the existing table when updating this Tool.
3. Upload antenna-demo-tracker-v1.4-calendar.html as the Tool HTML.
4. Review the draft and release it through Versions. Existing Tool uploads do not become live until released.
5. Open the Tool and select Calendar to view saved demo dates and expected returns. Select an entry to open its demo record.

AvL-OS injects AVL_DATA_BASE and AVL_API_TOKEN. Do not embed, save, or share tokens. Live applet requirements: https://avl-os.com/agents

## Outlook status

Two-way Outlook synchronization is not connected. The inherited Outlook sync controls call an unsupported endpoint and do not synchronize events. Open draft in Outlook prepares an event manually. The Calendar page displays saved tracker dates, not Outlook events.

## Validation

Component syntax and focused calendar checks passed for the month grid, demo/return entries, agenda, and opening records. Live AvL-OS persistence and Outlook synchronization have not been validated in this version.

No antenna record exports, credentials, or unrelated applications are included.
