const SymptomModel = require('../models/symptomModel');

const SymptomService = {
  getAllSymptoms: async () => {
    return await SymptomModel.getAllSymptoms();
  },

  addSymptom: async (symptom) => {
    if (!symptom || symptom.trim() === '') {
      throw new Error('Symptom cannot be empty');
    }
    return await SymptomModel.addSymptom(symptom.trim());
  },
};

module.exports = SymptomService;
