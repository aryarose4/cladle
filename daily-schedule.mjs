const pacificDateFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
});

// Calendar dates follow Pacific midnight, including PST/PDT transitions.
export function pacificDate(date = new Date()) {
  const parts = {};
  pacificDateFormat.formatToParts(date).forEach(part => { parts[part.type] = part.value; });
  return parts.year + '-' + parts.month + '-' + parts.day;
}

export function scheduledPuzzle(queue, catalog, mode, date, today) {
  if (date > today) return null;
  const entry = queue.find(row => row.date === date);
  return entry ? catalog.find(puzzle => puzzle.id === entry[mode]) || null : null;
}

export function pastPuzzles(queue, mode, today) {
  return queue.filter(row => row.date < today && row[mode]).sort((a, b) => b.date.localeCompare(a.date));
}
