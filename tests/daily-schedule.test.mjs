import assert from 'assert';
import { scheduledPuzzle, pastPuzzles, pacificDate } from '../daily-schedule.mjs';

const queue = [
  { date: '2026-12-15', standard: 'a', expert: 'b' },
  { date: '2026-12-16', standard: 'b' },
  { date: '2026-12-18', standard: 'a' },
];
const catalog = [{ id: 'a' }, { id: 'b' }];
assert.equal(scheduledPuzzle(queue,catalog,'standard','2026-12-16','2026-12-16').id,'b');
assert.equal(scheduledPuzzle(queue,catalog,'expert','2026-12-16','2026-12-16'),null);
assert.equal(scheduledPuzzle(queue,catalog,'standard','2026-12-18','2026-12-16'),null);
assert.equal(scheduledPuzzle(queue,catalog,'standard','2026-12-19','2026-12-19'),null);
assert.deepEqual(pastPuzzles(queue,'standard','2026-12-19').map(row=>row.date),['2026-12-18','2026-12-16','2026-12-15']);
assert.equal(pastPuzzles(queue,'expert','2026-12-19').length,1);
// Winter/summer midnights, both DST changes, and year rollover.
[
  ["2026-01-16T07:59:59.999Z", "2026-01-15"],
  ["2026-01-16T08:00:00Z", "2026-01-16"],
  ["2026-07-16T06:59:59.999Z", "2026-07-15"],
  ["2026-07-16T07:00:00Z", "2026-07-16"],
  ["2026-03-08T07:59:59.999Z", "2026-03-07"],
  ["2026-03-08T08:00:00Z", "2026-03-08"],
  ["2026-03-08T09:59:59.999Z", "2026-03-08"],
  ["2026-03-08T10:00:00Z", "2026-03-08"],
  ["2026-03-09T06:59:59.999Z", "2026-03-08"],
  ["2026-03-09T07:00:00Z", "2026-03-09"],
  ["2026-11-01T06:59:59.999Z", "2026-10-31"],
  ["2026-11-01T07:00:00Z", "2026-11-01"],
  ["2026-11-01T08:59:59.999Z", "2026-11-01"],
  ["2026-11-01T09:00:00Z", "2026-11-01"],
  ["2026-11-02T07:59:59.999Z", "2026-11-01"],
  ["2026-11-02T08:00:00Z", "2026-11-02"],
  ["2027-01-01T07:59:59.999Z", "2026-12-31"],
  ["2027-01-01T08:00:00Z", "2027-01-01"]
].forEach(([instant, expected]) => {
  assert.equal(pacificDate(new Date(instant)), expected, instant);
});
console.log('Daily schedule tests passed.');
