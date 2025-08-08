const SymptomService = require('../services/symptomService');

const SymptomController = {
  getSymptoms: async (req, res) => {
    try {
      const symptoms = await SymptomService.getAllSymptoms();
      res.json(symptoms);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  addSymptom: async (req, res) => {
    try {
      const { name } = req.body;
      const newSymptom = await SymptomService.addSymptom(name);
      res.status(201).json(newSymptom);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
};

module.exports = SymptomController;
