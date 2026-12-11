import { getApiBaseUrl } from './apiBaseUrl';

// Done for you. Every request to the backend goes through this function.
//
//   apiRequest('/entries', { token })                            a GET with the user's token
//   apiRequest('/auth/login', { method: 'POST', body: { ... } })  a POST with a JSON body
//
// Resolves with the response body. If the response isn't OK, throws an Error whose message is
// the server's error message, with the HTTP status on `error.status` (for example 400 or 401).
export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  // An error response may not be JSON, so fall back to an empty object.
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error ?? `Server returned ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return data;
}
