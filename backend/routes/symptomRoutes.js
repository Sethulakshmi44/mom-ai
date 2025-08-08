const express = require('express');
const router = express.Router();
const SymptomController = require('../controllers/symptomController');

router.get('/', SymptomController.getSymptoms);
router.post('/', SymptomController.addSymptom);

module.exports = router;
