import assert from 'assert';
import { scheduledPuzzle, pastPuzzles } from '../daily-schedule.mjs';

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
console.log('Daily schedule tests passed.');
