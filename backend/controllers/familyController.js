const {
  addFamilyContact,
  getFamilyContactsByUserId
} = require('../models/familyModel');

// Add new contact
const addContact = async (req, res) => {
  const userId = req.body.userId; // Or from req.user.id if using auth
  const { name, relation, phone, email } = req.body;

  try {
    const newContact = await addFamilyContact(userId, name, relation, phone, email);
    res.status(201).json(newContact);
  } catch (error) {
    console.error('Error adding contact:', error);
    res.status(500).json({ message: 'Failed to add contact' });
  }
};

// Get contacts of a user
const getContacts = async (req, res) => {
  const userId = req.params.userId;

  try {
    const contacts = await getFamilyContactsByUserId(userId);
    res.status(200).json(contacts);
  } catch (error) {
    console.error('Error getting contacts:', error);
    res.status(500).json({ message: 'Failed to retrieve contacts' });
  }
};

module.exports = { addContact, getContacts };
