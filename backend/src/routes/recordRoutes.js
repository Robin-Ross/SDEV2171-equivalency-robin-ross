const express = require('express');
const {
  getRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
} = require('../controllers/recordController');
const authMiddleware = require('../middleware/auth');
const testControls = require('../middleware/testControls');

const router = express.Router();

router.use(authMiddleware);
router.get('/', testControls, getRecords);
router.get('/:id', getRecordById);
router.post('/', testControls, createRecord);
router.put('/:id', updateRecord);
router.delete('/:id', deleteRecord);

module.exports = router;
