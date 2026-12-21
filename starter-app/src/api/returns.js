import { apiRequest } from './client';

// Test controls for GET /entries and POST /entries. Set this, save, then reopen a screen:
//   ''                    normal response
//   'delay=2000'          the response takes 2 seconds, so you can see your loading state
//   'error=1'             the server responds with an error, so you can see your error state
//   'delay=2000&error=1'  both
// Set it back to '' before you submit.
const TEST_PARAMS = '';
const query = TEST_PARAMS ? `?${TEST_PARAMS}` : '';

// Done for you. The backend is the same one the rest of the class used for their gig tracker, so
// it stores every record with generic field names. These two functions translate between the
// backend's names and the names this app uses, so the rest of the app only ever sees book returns:
//
//   backend     this app
//   date        date         the day the book came back, YYYY-MM-DD
//   title       title        the book's title
//   category    collection   'Fiction', 'Non-fiction', "Children's", 'Reference' or 'Periodicals'
//   value       lateFee      the late fee charged, in dollars
//   rating      condition    1 (needs repair) to 5 (like new)
//   notes       notes        condition notes, can be ''
//   details     details      anything extra, such as { callNumber }
function toBookReturn(record) {
  return {
    id: record.id,
    date: record.date,
    title: record.title,
    collection: record.category,
    lateFee: record.value,
    condition: record.rating,
    notes: record.notes,
    details: record.details ?? {},
  };
}

function toBackendRecord(bookReturn) {
  return {
    date: bookReturn.date,
    title: bookReturn.title,
    category: bookReturn.collection,
    value: bookReturn.lateFee,
    rating: bookReturn.condition,
    notes: bookReturn.notes,
    details: bookReturn.details,
  };
}

// Done for you. Fetches the signed-in librarian's returns from the protected GET /entries.
// Resolves with an array of book returns.
export async function fetchReturns(token) {
  const { records } = await apiRequest(`/entries${query}`, { token });
  return (records ?? []).map(toBookReturn);
}

// Sends one book return to the protected POST /entries. Resolves with the book return the server
// saved, which now has an `id`.
//
// 3.2 Send it with apiRequest to `/entries${query}`, as a POST, with the token. The body is
//     toBackendRecord(bookReturn), so the backend gets the field names it expects.
//     The server responds with { message, record }: resolve with toBookReturn(record).
//     fetchReturns above and login() in api/auth.js show how apiRequest takes a method, a body
//     and a token.
export async function createReturn(token, bookReturn) {
  const { message, record } = await apiRequest(`/entries${query}`, {
    method: "POST",
    body: toBackendRecord(bookReturn),
    token,
  });
  return { message, return: toBookReturn(record) };
}
