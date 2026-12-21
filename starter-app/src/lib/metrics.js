// Numbers calculated from an array of book returns. Every function returns a plain value, and the
// screens format it for display. Each one works for an empty array.
//
// A book return looks like:
//   { id, date, title, collection, lateFee, condition, notes, details }

// A book with this condition or lower goes to the repair shelf instead of back into circulation:
// 1 and 2 need repair, 3 and up go back on the shelf.
export const REPAIR_THRESHOLD = 2;

// Done for you.
export function countReturns(records) {
  return records.length;
}

// Done for you: an example of .reduce() adding up one field of every record.
// The average of every record's `condition`. 0 for an empty array.
export function averageCondition(records) {
  if (records.length === 0) return 0;
  const total = records.reduce((sum, record) => sum + record.condition, 0);
  return total / records.length;
}

// Done for you: the `collection` that appears in the most records. '' for an empty array.
export function mostCommonCollection(records) {
  const counts = records.reduce((tally, record) => {
    tally[record.collection] = (tally[record.collection] ?? 0) + 1;
    return tally;
  }, {});

  let top = '';
  for (const [collection, count] of Object.entries(counts)) {
    if (top === '' || count > counts[top]) top = collection;
  }
  return top;
}

// 2.1 The sum of every record's `lateFee`. 0 for an empty array.
//     averageCondition above is a good example to start from.
export function totalLateFees(records) {
  if (records.length == 0) return 0;
  const totalFees = records.reduce((sum, record) => sum + record.fee, 0);
  return totalFees / records.length;
}

// 2.2 How many records have a `condition` of REPAIR_THRESHOLD or lower. 0 for an empty array.
//     You can do this with .reduce(), or with .filter() and .length. Either is fine.
export function countNeedingRepair(records) {
  if (records.length == 0) return 0;
  const totalWithinThresh = records.filter((record) => record.condition <= REPAIR_THRESHOLD);
  return totalWithinThresh.length;
}
