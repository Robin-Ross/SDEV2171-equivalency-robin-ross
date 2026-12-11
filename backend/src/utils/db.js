const fs = require('fs/promises');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');
// The starting data. db.json is created from it the first time the server starts,
// and `npm run reset-data` copies it over db.json again.
const SEED_PATH = path.join(__dirname, '..', 'data', 'seed.json');

const EMPTY_DB = {
  users: [],
  entries: [],
  'sample-entries': [],
};

async function ensureDbFile() {
  try {
    await fs.access(DB_PATH);
  } catch (error) {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.copyFile(SEED_PATH, DB_PATH);
  }
}

async function readDb() {
  await ensureDbFile();
  const file = await fs.readFile(DB_PATH, 'utf8');

  if (!file.trim()) {
    return { ...EMPTY_DB };
  }

  const parsed = JSON.parse(file);

  return {
    users: Array.isArray(parsed.users) ? parsed.users : [],
    entries: Array.isArray(parsed.entries) ? parsed.entries : [],
    'sample-entries': Array.isArray(parsed['sample-entries'])
      ? parsed['sample-entries']
      : [],
  };
}

async function writeDb(data) {
  const safeData = {
    users: Array.isArray(data.users) ? data.users : [],
    entries: Array.isArray(data.entries) ? data.entries : [],
    'sample-entries': Array.isArray(data['sample-entries'])
      ? data['sample-entries']
      : [],
  };

  await fs.writeFile(DB_PATH, JSON.stringify(safeData, null, 2), 'utf8');
}

module.exports = {
  readDb,
  writeDb,
  DB_PATH,
  SEED_PATH,
};
