const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail } = require('../models/userModel');
const db = require('../db');

const signup = async (req, res) => {
  const { name, email, password, birth_date, birth_method, family_contact_email } = req.body;

  try {
    // Check if user already exists
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Save new user
    const newUser = await db.user.create({
      data: {
        name,
        email,
        password, // Plaintext (per your instruction)
        birth_date,
        birth_method,
        family_contact_email
      },
    });

    res.status(201).json({ message: 'Signup successful', user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during signup' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
    res.json({ token });
    return [SlotSet("email", user_email)]

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { signup, login };
