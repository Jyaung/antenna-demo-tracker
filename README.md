# Antenna Demo Tracker

Single-file AvL-OS Tool, version 1.8, with antenna inventory, show antennas, demo records, equipment checklists, up to ten cases, and a calendar showing demo dates and expected returns.

## Open or install

Download antenna-demo-tracker-v1.8-tested.html from this repository. The HTML requires AvL-OS to load and save records; GitHub is a source/download location, not the live data application.

1. Create or open the Antenna Demo Tracker Tool in AvL-OS.
2. Register the case-sensitive Data Table name antenna_demos in the Tool settings. Keep the existing table when updating this Tool.
3. Upload antenna-demo-tracker-v1.8-tested.html as the Tool HTML.
4. Review the draft and release it through Versions. Existing Tool uploads do not become live until released.
5. Open the Tool and select Calendar to view saved demo dates and expected returns. Select an entry to open its demo record.

AvL-OS injects AVL_DATA_BASE and AVL_API_TOKEN. Do not embed, save, or share tokens. Live applet requirements: https://avl-os.com/agents

## Outlook status

Two-way Outlook synchronization is not connected. Version 1.8 removes unsupported sync requests and misleading automatic-sync messages. Open draft in Outlook prepares an event manually. The Calendar page displays saved tracker dates, not Outlook events.

## Validation

Component syntax and focused calendar checks passed for the month grid, demo/return entries, agenda, and opening records. Live AvL-OS persistence and Outlook synchronization have not been validated in this version.

No antenna record exports, credentials, or unrelated applications are included.

## Availability Gantt chart

Select Availability in the sidebar and choose an availability date. The chart shows demo and show antennas, with 14-, 30-, or 60-day timelines, search, group selection, and an Available only filter. Click an antenna or booking to open its record.

Reservations, including Draft records, run from the earliest pickup, shipment, or demo date through the expected return date, inclusive. Returned or Complete records use the recorded actual return date when present. Missing or invalid dates, unconfirmed overdue returns, and inspection holds are flagged for review. Returned records require an Available disposition to clear the inspection flag. Availability is based on recorded bookings and does not include Outlook events.

Focused availability checks passed for interval boundaries, missing dates, overdue returns, holds, actual returns, conflicts, date validation, chart rendering, and opening records. Upload the new HTML as a Tool draft and release it after reviewing against your live data. No additional tables are required.

## Request and book antennas

Choose Request / book antenna in the sidebar. Enter Demo or Show, an event name, and the full start-through-return date range (including transport time). Each antenna shows Available, Date conflict, or Needs review, with links to conflicting records. Book antenna saves a Ready demo/show reservation with the antenna details copied into it. It appears in Demo tracker, Calendar, and the Availability Gantt chart.

The booking action reloads saved records, claims the antenna edit lock, checks the complete date range, saves the reservation, and releases the lock. Retries reuse the booking ID to avoid duplicate records. Both range endpoints count as booked days. Existing manual edits, older Tool versions, or clients that do not use this booking flow can still create conflicting reservations; review the chart after scheduling changes. This is not a server-enforced unique booking constraint. No Outlook event is created.

Focused tests passed for Demo/Show booking data, inclusive and enclosing overlaps, reversed dates, next-day availability, lock release, duplicate retries, and rendering the request form. Live multi-user operation in AvL-OS remains to be verified. Upload v1.6 as a Tool draft, review it with your data, then release through Versions. Keep the existing antenna_demos table.

## Show antenna date

Version 1.7 adds an optional Show date calendar picker in Overview for show antenna records. The Show antennas list displays the saved show date. The date is stored with the antenna in the existing antenna_demos table. This informational date does not reserve equipment; use Request / book antenna for a date range with conflict checks. Upload v1.7 as a draft and release it through Versions.

## Version 1.8 verification — November 30, 2026

Fixed date inputs displaying a new value without updating booking/availability calculations. Removed unsupported Outlook sync requests and incorrect saved-locally/sync-enabled messages. Hardened calendar sorting when a legacy record has no job name.

Browser-tested against an isolated in-memory AvL-OS API simulation: startup; Show booking; overlap and overdue warnings; saved date range; save/reload; calendar events; Gantt and Available only filtering; return-day boundaries; show date edit and listing; controller/color; BUC/LNB bands and manufacturers; multiple system bands; ten-case limit; case dimensions/weight; new antenna creation; cable kit; and JSON export. Saved exported values were checked, and no browser console errors were captured.

API simulation tests passed: 101-record pagination; creates and updates; stale-revision rejection; photo upload/list and unsupported file validation; authorization headers; token exclusion; missing platform credentials; 401/403/404/409/422/429 responses and cooldown; lock release failure reporting. Booking unit checks also passed for duplicate retries, full-range overlaps, missing/reversed dates, and inspection holds.

Limitations: these tests did not write to the live AvL-OS table. Live permissions, actual photo storage, draft/release behavior, and simultaneous real-user booking remain unverified. Older clients/manual edits can bypass booking conflict checks. Outlook synchronization remains unconnected. Use v1.8 as the next draft, review against live data, then release.


## Operations draft for joint review

[antenna-demo-tracker-v1.9-operations-draft.html](antenna-demo-tracker-v1.9-operations-draft.html) is an additive review candidate combining the meeting operations work with the v1.8 date-input fix, informational show date, and booking safety rules. The v1.4–v1.8 files and the v1.8 installation recommendation above remain available.

The candidate adds an opening operations dashboard, asset ID lookup and editable snapshots, software capabilities and terminal limitations, availability filters by size/band/date, a monthly multi-asset timeline, request review and reservation holds, return/bailment end dates, fleet states, FSR coordination, international CARNET dispatch checks, and process/Teams/SharePoint guidance. Workbook import is local-preview-only and starts only after a user selects a workbook. No private inventory, real show requests, videos, or credentials are embedded.

Open on localhost with `?demo=1` for an isolated sample walkthrough. Sample saves remain in that browser tab; injected live AvL-OS credentials take precedence. Existing `antenna_demos` records are retained. Multi-asset holds use inventory-row claims for serialized conflict checks; other clients and manual edits can still bypass these checks.

This is a draft for Joe and Chris to review, not an AvL-OS release. Live persistence, actual photo storage, concurrent real-user booking, and upload/release behavior still need a live review before deployment. Outlook is not synchronized.

Run the focused checks with `node --test tests/*.cjs`. Source helpers in `scripts/` are embedded with `node scripts/embed-asset-views.cjs` and `node scripts/embed-inventory-import.cjs`. The candidate is still delivered as one HTML file.

### November 30 meeting coverage

The v1.9 operations candidate includes the following meeting requests alongside the v1.8 compatibility work:

| Meeting request | Where to review |
| --- | --- |
| Bird's-eye view of current activity, upcoming bookings, overdue returns, approvals, FSR, and international documents | Opening operations dashboard |
| Status of every terminal: In storage, Shipping, Demonstration, On bailment, RMA, or Not recorded | Fleet status |
| Asset ID lookup and editable terminal, RF, software, restriction, cable, and case details | Inventory and demo/show record editor |
| Installed software, verification date, supported capabilities, and terminal limitations | Equipment details and request snapshot |
| Find alternatives by date, size, band, and capability; show unconfirmed specifications | Availability |
| Expected return and bailment end dates, with equipment allocation over time | Dashboard, Calendar, and monthly asset timeline |
| Submit a demo/show request and hold several selected terminals pending coordinator review | Request form and coordinator queue |
| Reject overlapping reservations, including transport time and extended return/bailment periods | Request submission and record-save checks |
| FSR requirement, support dates, assignment, and confirmation status | Request form, record editor, and dashboard |
| International CARNET requirement, issued-document details, or a documented approved exception before dispatch | Shipping workflow and dashboard |
| Defined submission, approval, preparation, dispatch, and return process | Process guide and operating process below |
| Teams workspace, shared files, and Sales and Marketing Hub access | Shared access below |
| Import the existing inventory workbook without changing the source file | Local preview banner: Import inventory (.xlsx) |

Physical status and reservations are separate: a future reservation does not mean the equipment has moved. Missing specifications and unknown status remain unconfirmed. Booking checks depend on participating clients and still require live multi-user validation.

### Operating process

1. Check availability for the complete transport-through-return period and verify size, band, software, capabilities, and terminal limitations.
2. Submit the demo/show request with the requestor, selected assets, location, dates, return/bailment end, shipping destination, and FSR needs. Submission checks conflicts and holds the selected equipment pending review.
3. The coordinator records approval or decline, confirms equipment and shipping arrangements, and coordinates FSR resources and dates. Declining through the editor releases the reservation.
4. Verify software, RF equipment, cables, packed cases, and outbound documentation. International dispatch requires an issued CARNET with its reference and clearance, or a documented approved exception.
5. Record shipment, demonstration, and bailment progress; keep return dates current and review the Calendar or asset timeline when plans change.
6. Reconcile equipment on return, record damage or corrective action, complete inspection, and update physical status to storage or RMA as appropriate. A completed booking needs an Available disposition to clear its inspection flag.

### Shared access

For a Teams workspace and shared files, create a private Microsoft Team with standard channels, then associate its SharePoint team site with the registered Sales and Marketing Hub. Team membership controls collaboration; hub association alone does not grant membership. Have the hub owner add links to the workspace and the released AvL-OS tracker. Use the approved internal hostname and existing SonicWall access path where required. This repository does not create the Team, group, hub association, or access permissions.

The capability walkthrough video was shared separately in the internal Teams meeting chat. It is not packaged in the source repository. Inventory workbooks and actual show requests stay outside this public review branch.

### Local walkthrough

From this directory, run `python3 -m http.server 8789 --bind 127.0.0.1`, then open [the operations preview](http://127.0.0.1:8789/antenna-demo-tracker-v1.9-operations-draft.html?demo=1). This address works on the computer running the server. The yellow banner identifies sample mode; injected AvL-OS credentials take precedence over sample mode.

Review the dashboard, fleet status, availability, request form, record editor, Calendar, timeline, and process guide. Sample edits stay in the browser tab's session and do not update live records. The optional workbook importer runs only after a file is selected and remains local-preview-only. Use fictional samples for public demonstrations; the internal walkthrough and actual inventory are separate from this source review.
