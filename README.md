# Antenna Demo Tracker

Single-file AvL-OS Tool, version 1.5, with antenna inventory, show antennas, demo records, equipment checklists, up to ten cases, and a calendar showing demo dates and expected returns.

## Open or install

Download antenna-demo-tracker-v1.5-availability.html from this repository. The HTML requires AvL-OS to load and save records; GitHub is a source/download location, not the live data application.

1. Create or open the Antenna Demo Tracker Tool in AvL-OS.
2. Register the case-sensitive Data Table name antenna_demos in the Tool settings. Keep the existing table when updating this Tool.
3. Upload antenna-demo-tracker-v1.5-availability.html as the Tool HTML.
4. Review the draft and release it through Versions. Existing Tool uploads do not become live until released.
5. Open the Tool and select Calendar to view saved demo dates and expected returns. Select an entry to open its demo record.

AvL-OS injects AVL_DATA_BASE and AVL_API_TOKEN. Do not embed, save, or share tokens. Live applet requirements: https://avl-os.com/agents

## Outlook status

Two-way Outlook synchronization is not connected. The inherited Outlook sync controls call an unsupported endpoint and do not synchronize events. Open draft in Outlook prepares an event manually. The Calendar page displays saved tracker dates, not Outlook events.

## Validation

Component syntax and focused calendar checks passed for the month grid, demo/return entries, agenda, and opening records. Live AvL-OS persistence and Outlook synchronization have not been validated in this version.

No antenna record exports, credentials, or unrelated applications are included.

## Availability Gantt chart

Select Availability in the sidebar and choose an availability date. The chart shows demo and show antennas, with 14-, 30-, or 60-day timelines, search, group selection, and an Available only filter. Click an antenna or booking to open its record.

Reservations, including Draft records, run from the earliest pickup, shipment, or demo date through the expected return date, inclusive. Returned or Complete records use the recorded actual return date when present. Missing or invalid dates, unconfirmed overdue returns, and inspection holds are flagged for review. Returned records require an Available disposition to clear the inspection flag. Availability is based on recorded bookings and does not include Outlook events.

Focused availability checks passed for interval boundaries, missing dates, overdue returns, holds, actual returns, conflicts, date validation, chart rendering, and opening records. Upload the new HTML as a Tool draft and release it after reviewing against your live data. No additional tables are required.
