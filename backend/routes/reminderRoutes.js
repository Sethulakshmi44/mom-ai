const express = require('express');
const router = express.Router();
const {
  createReminder,
  getReminders
} = require('../controllers/reminderController');

router.post('/', createReminder); // POST /api/reminders
router.get('/:userId', getReminders); // GET /api/reminders/:userId

module.exports = router;
