const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'antenna-demo-tracker-v1.9-operations-draft.html'), 'utf8');
const context = vm.createContext({});
vm.runInContext(html.slice(html.indexOf('// Local preview scheduling guard.'), html.indexOf("const TABLE='antenna_demos';")), context);
context.window = context;
vm.runInContext(fs.readFileSync(path.join(root, 'scripts/asset-views.js'), 'utf8'), context);
const antenna = { id: 'unit', kind: 'antenna', data: { model: 'Example', logisticsStatus: 'In storage' } };
const legacy = { id: 'legacy', kind: 'demo', data: { job: 'Legacy show', eventType: 'Show', status: 'Draft', antennaId: 'unit', pickupDate: '2027-02-11', demoDate: '2027-03-01', returnDue: '2027-03-26' } };
const proposed = (start, end = start) => ({ id: 'new', kind: 'demo', data: { job: 'New request', status: 'Ready', antennaId: 'unit', demoDate: start, returnDue: end } });
assert.equal(context.antennaBookingActive(legacy), true, 'Legacy assigned Draft bookings continue to hold equipment');
assert.equal(context.antennaBookingRange(legacy).start, '2027-02-11', 'Transport is included in the range');
assert.throws(() => context.validateAntennaReservation(proposed('2027-02-11'), [antenna, legacy]), /Reservation conflict/);
assert.throws(() => context.validateAntennaReservation(proposed('2027-03-26'), [antenna, legacy]), /Reservation conflict/);
assert.doesNotThrow(() => context.validateAntennaReservation(proposed('2027-03-27'), [antenna, legacy]));
const returned = structuredClone(legacy);
Object.assign(returned.data, { status: 'Returned', returnDate: '2027-03-10', disposition: 'Available' });
assert.equal(context.antennaBookingRange(returned).end, '2027-03-10', 'Actual return closes the historical interval');
assert.doesNotThrow(() => context.validateAntennaReservation(proposed('2027-03-11'), [antenna, returned]));
assert.equal(context.assetAvailability(antenna, [returned], { start: '2027-03-11', end: '2027-03-11' }).available, true);
returned.data.disposition = 'Hold for inspection or repair';
assert.throws(() => context.validateAntennaReservation(proposed('2027-04-01'), [antenna, returned]), /inspection required/);
assert.equal(context.assetAvailability(antenna, [returned], { start: '2027-04-01', end: '2027-04-01' }).available, false);
const overdue = structuredClone(legacy);
Object.assign(overdue.data, { status: 'Shipped', pickupDate: '2000-01-01', demoDate: '2000-01-02', returnDue: '2000-01-03' });
assert.throws(() => context.validateAntennaReservation(proposed('2027-04-01'), [antenna, overdue]), /Return overdue/);
assert.equal(context.assetAvailability(antenna, [overdue], { start: '2027-04-01', end: '2027-04-01' }).available, false);
const requested = structuredClone(overdue); requested.data.reservationStatus = 'Requested';
assert.doesNotThrow(() => context.validateAntennaReservation(proposed('2027-04-01'), [antenna, requested]));
assert.equal(context.antennaDateValid('2027-02-29'), false);
assert.equal(context.antennaDateValid('2028-02-29'), true);
const modules = [...html.matchAll(/blobModule\(("(?:[^"\\]|\\.)*")/g)].map(match => JSON.parse(match[1]));
const app = modules.at(-1);
const state = { C: { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) }, H: { returnDue: '2027-03-25', eventType: 'Show' }, K: (key, value) => { state.H[key] = value; } };
vm.runInNewContext(app.slice(app.indexOf('function J('), app.indexOf('function Y(')), state);
state.J('Expected return', 'returnDue', 'date').props.children[1].props.onInput({ target: { value: '2027-03-26' } });
assert.equal(state.H.returnDue, '2027-03-26', 'The v1.8 input-event fix updates the record before save');
vm.runInNewContext(app.slice(app.indexOf('function X('), app.indexOf('function Z(')), state);
assert.equal(state.X('Request type', 'requestType', ['Demo', 'Show']).props.children[1].props.value, 'Show', 'Legacy eventType is preserved in the new request view');
console.log('Upstream compatibility passed: transport windows, legacy Draft and Show bookings, actual returns, inspection and overdue gates, leap dates, and input-event state updates.');

// Exercise the request form through its input handlers and submit the resulting state.
context.document = { getElementById: () => true };
context.structuredClone = structuredClone;
context.crypto = { randomUUID: () => 'sample-request' };
const hooks = []; let cursor = 0, savedRequest;
const React = {
  createElement: (type, props, ...children) => ({ type, props: props || {}, children }),
  useState: initial => {
    const index = cursor++;
    if (!(index in hooks)) hooks[index] = typeof initial === 'function' ? initial() : initial;
    return [hooks[index], value => { hooks[index] = typeof value === 'function' ? value(hooks[index]) : value; }];
  },
};
const requestView = context.createAssetViews(React).RequestSubmission;
const render = () => { cursor = 0; return requestView({ records: [antenna] }); };
const find = (node, predicate) => {
  if (!node || typeof node !== 'object') return null;
  if (predicate(node)) return node;
  return (node.children || []).flat(Infinity).map(child => find(child, predicate)).find(Boolean) || null;
};
for (const [label, value] of [['Request name', 'Example show'], ['Requestor', 'Example coordinator'], ['Requestor email', 'sample@example.test'], ['Show / demo location', 'Example venue'], ['Reservation starts', '2027-02-11'], ['Reservation through', '2027-03-26'], ['Expected return', '2027-03-26']]) {
  find(render(), node => node.props['aria-label'] === label).props.onInput({ target: { value } });
}
const checkbox = find(render(), node => node.type === 'input' && node.props.type === 'checkbox' && node.props['aria-label']?.startsWith('Request '));
assert.equal(checkbox.props.disabled, false, 'Input events immediately enable available terminals');
checkbox.props.onChange();
context.antennaApiFetch = async (_url, options) => {
  savedRequest = JSON.parse(options.body);
  return { ok: true, json: async () => ({ ...savedRequest, revision: 1 }) };
};
(async () => {
  await find(render(), node => node.type === 'form').props.onSubmit({ preventDefault() {} });
  assert.equal(savedRequest.data.reservationStart, '2027-02-11');
  assert.equal(savedRequest.data.returnDue, '2027-03-26');
  assert.equal(savedRequest.data.requestStatus, 'Submitted');
  assert.equal(savedRequest.data.reservationStatus, 'Reserved');
  console.log('Request input regression passed: date entry updates availability and saves the selected range.');
})().catch(error => { console.error(error); process.exitCode = 1; });
