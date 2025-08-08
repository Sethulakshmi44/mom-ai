const express = require('express');
const router = express.Router();
const {
  addContact,
  getContacts
} = require('../controllers/familyController');

router.post('/', addContact); // POST /api/family
router.get('/:userId', getContacts); // GET /api/family/:userId

module.exports = router;
