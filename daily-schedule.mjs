export function scheduledPuzzle(queue, catalog, mode, date, today) {
 if (date > today) return null;
 const entry = queue.find(row => row.date === date);
 return entry ? catalog.find(puzzle => puzzle.id === entry[mode]) || null : null;
}
export function pastPuzzles(queue, mode, today) {
 return queue.filter(row => row.date < today && row[mode]).slice().sort((a,b) => b.date.localeCompare(a.date));
}
