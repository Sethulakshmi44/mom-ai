const nodemailer = require("nodemailer");
const pool = require("../../db");

exports.notifyFamily = async (req, res) => {
  const { email } = req.body;

  try {
    const result = await pool.query(
      "SELECT name, family_contact FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const { name, family_contact } = result.rows[0];

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your-email@gmail.com",      // use environment variable
        pass: "your-email-password",       // use environment variable
      },
    });

    const mailOptions = {
      from: "your-email@gmail.com",
      to: family_contact,
      subject: "MOM-AI Alert: Your Loved One May Need Help",
      text: `Hello, this is MOM-AI. We have detected that ${name} may need assistance. Please check in with her as soon as possible.`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Notification sent" });
  } catch (error) {
    console.error("Error notifying family:", error);
    res.status(500).json({ message: "Failed to send email" });
  }
};
