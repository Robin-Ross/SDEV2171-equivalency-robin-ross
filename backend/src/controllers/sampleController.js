const { readDb } = require('../utils/db');
const { validateNumericRouteId } = require('../utils/validators');

function toSampleRecord(record) {
  return {
    id: record.id,
    date: record.date,
    title: record.title,
    category: record.category,
    value: record.value,
    rating: record.rating,
    notes: record.notes,
    details: record.details,
  };
}

// Test controls for Assignment 2. Add them to the URL to see your loading and error states:
//   /sample-entries?delay=2000   wait 2 seconds before responding (up to 10000)
//   /sample-entries?error=1      respond with a 500 error
const MAX_DELAY_MS = 10000;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getSampleRecords(req, res, next) {
  try {
    const delayMs = Math.min(Number(req.query.delay) || 0, MAX_DELAY_MS);
    if (delayMs > 0) {
      await wait(delayMs);
    }

    if (req.query.error === '1') {
      return res.status(500).json({ error: 'The server failed on purpose (error=1).' });
    }

    const db = await readDb();
    return res.status(200).json({
      records: db['sample-entries'].map(toSampleRecord),
    });
  } catch (error) {
    return next(error);
  }
}

async function getSampleRecordById(req, res, next) {
  try {
    const routeError = validateNumericRouteId(req.params.id);
    if (routeError) {
      return res.status(400).json({ error: routeError });
    }

    const db = await readDb();
    const record = db['sample-entries'].find(
      (item) => String(item.id) === String(req.params.id)
    );

    if (!record) {
      return res.status(404).json({ error: 'Sample gig record not found' });
    }

    return res.status(200).json({ record: toSampleRecord(record) });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getSampleRecords,
  getSampleRecordById,
};
