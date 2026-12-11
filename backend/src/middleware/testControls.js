// Test controls for GET /entries and POST /entries. Add them to the URL to see your
// loading and error states:
//   ?delay=2000   wait 2 seconds before responding (up to 10000)
//   ?error=1      respond with a 500 error
// They run after the token check, so a missing or bad token still gets a 401.
const MAX_DELAY_MS = 10000;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function testControls(req, res, next) {
  const delayMs = Math.min(Number(req.query.delay) || 0, MAX_DELAY_MS);
  if (delayMs > 0) {
    await wait(delayMs);
  }

  if (req.query.error === '1') {
    return res.status(500).json({ error: 'The server failed on purpose (error=1).' });
  }

  return next();
}

module.exports = testControls;
