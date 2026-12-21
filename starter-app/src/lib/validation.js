// Validation for the Check In form.

// Done for you: true when `text` is a real calendar date written as YYYY-MM-DD.
// isValidDate('2026-12-10') is true. isValidDate('2026-02-30') and isValidDate('Dec 10') are false.
export function isValidDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return false;
  }

  const [year, month, day] = text.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

// Done for you: today's date as YYYY-MM-DD, in the device's time zone.
export function todayDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// Checks the form's values and returns one error message per invalid field, for example
// { title: "Enter the book's title." }. Returns an empty object {} when every field is valid.
//
// `draft` holds the form's current values. Text fields are strings, exactly as typed:
//   { date, title, collection, lateFee, condition, notes }
// `condition` is '' until one is chosen, and then a number from 1 to 5.
export function validateReturn(draft) {
  const errors = {};

  // Done for you, as examples.
  if (!isValidDate(draft.date.trim())) {
    errors.date = 'Enter a date as YYYY-MM-DD.';
  }

  if (draft.collection === '') {
    errors.collection = 'Choose a collection.';
  }

  // 3.1 Add the other three rules, each with its own message on `errors`:
  //   title      required. Trim it, so '   ' doesn't count as a title.
  //              errors.title = "Enter the book's title."

  // I wasn't sure if the draft.title would evaluate to falsy after being trimmed, so I included the second failsafe just in case. -R
  if (!draft.title || draft.title.trim() === "") {
    errors.title = "Enter the book's title.";
  }
  //   lateFee    required, must be a number, and can't be negative. The field holds text, so
  //              turn it into a number with Number() and check the result (Number('abc') is NaN).
  //              errors.lateFee = 'Enter a late fee of 0 or more.'
  if (!draft.lateFee || isNaN(Number(draft.lateFee)) || Number(draft.lateFee) < 0) {
    errors.lateFee = "Enter a late fee of 0 or more.";
  }
  //   condition  required: it's '' until the user chooses one.
  //              errors.condition = 'Choose a condition.'
  if (!draft.condition) {
    errors.condition = "Choose a condition.";
  }
  //   notes      optional, so there's no rule for it.

  return errors;
}
