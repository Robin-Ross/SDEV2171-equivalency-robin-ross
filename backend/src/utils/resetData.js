// Puts the data back the way it started: the seeded users and their gig records.
// Run with: npm run reset-data
const fs = require('fs');
const { DB_PATH, SEED_PATH } = require('./db');

fs.copyFileSync(SEED_PATH, DB_PATH);
console.log('Data reset from src/data/seed.json');
