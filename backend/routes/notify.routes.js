const express = require("express");
const router = express.Router();
const notifyController = require("../controllers/notify.controller");
const pool = require('../../db'); // PostgreSQL
const nodemailer = require('nodemailer');

router.post('/notify-family', async (req, res) => {
  const { email } = req.body;
  try {
    // Get family contact email from users table
    const result = await pool.query('SELECT family_contact FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(404).json({ message: "User not found" });

    const familyEmail = result.rows[0].family_contact;

    // Setup Nodemailer
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: familyEmail,
      subject: 'Alert from MOM-AI',
      text: `Your family member (${email}) may need your help. Please reach out to them.`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to send email" });
  }
})
module.exports = router;
