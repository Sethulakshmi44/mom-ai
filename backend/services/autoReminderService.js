const cron = require('node-cron');
const db = require('../../db');
const { addReminder } = require('../models/reminderModel');

const generateAutomaticReminders = async () => {
  try {
    const users = await db.query('SELECT * FROM users');

    for (const user of users.rows) {
      const { user_id, baby_name, baby_birth_date } = user;
      const now = new Date();

      // Feed reminder every 3 hours
      const feedTime = new Date();
      feedTime.setHours(now.getHours() + 3);

      await addReminder({
  user_id,
  type: 'automatic',
  time: feedTime.toISOString(),
  custom_message: `Time to feed ${baby_name}`
});

      // Sleep reminder every 6 hours
      const sleepTime = new Date();
      sleepTime.setHours(now.getHours() + 6);

      await addReminder({
        user_id,
        type: 'automatic',
        time: sleepTime.toISOString(),
        custom_message: `${baby_name} might need sleep now.`
      });

      // Vaccination reminders on specific days after birth
      const birthDate = new Date(baby_birth_date);
      const daysSinceBirth = Math.floor((now - birthDate) / (1000 * 60 * 60 * 24));

      const vaccinationSchedule = {
        0: 'BCG and OPV-0',
        42: 'Pentavalent-1, OPV-1, Rotavirus-1',
        70: 'Pentavalent-2, OPV-2, Rotavirus-2',
        98: 'Pentavalent-3, OPV-3, Rotavirus-3',
        270: 'Measles-Rubella 1'
      };

      for (const [day, vaccine] of Object.entries(vaccinationSchedule)) {
        if (parseInt(day) === daysSinceBirth) {
          await addReminder({
            user_id,
            type: 'automatic',
            time: new Date().toISOString(),
            custom_message: `Time for ${vaccine} vaccine.`
          });
        }
      }
    }

    console.log('✅ Automatic reminders generated successfully.');
  } catch (error) {
    console.error('❌ Error generating automatic reminders:', error);
  }
};

// Schedule it to run every day at 8:00 AM
cron.schedule('0 8 * * *', generateAutomaticReminders);

generateAutomaticReminders();

