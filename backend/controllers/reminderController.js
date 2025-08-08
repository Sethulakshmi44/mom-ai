const {
  addReminder,
  getRemindersByUserId
} = require('../models/reminderModel');

// Add reminder
const createReminder = async (req, res) => {
  const { userId, title, description, datetime, type } = req.body;

  try {
    const reminder = await addReminder(userId, title, description, datetime, type);
    res.status(201).json(reminder);
  } catch (error) {
    console.error('Error creating reminder:', error);
    res.status(500).json({ message: 'Failed to create reminder' });
  }
};

// Get upcoming reminders
const getReminders = async (req, res) => {
  const userId = req.params.userId;

  try {
    const reminders = await getRemindersByUserId(userId);
    res.status(200).json(reminders);
  } catch (error) {
    console.error('Error fetching reminders:', error);
    res.status(500).json({ message: 'Failed to fetch reminders' });
  }
};

module.exports = { createReminder, getReminders };
