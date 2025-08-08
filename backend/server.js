require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const notifyRoutes = require("./routes/notify.routes");
const path = require('path'); 

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/symptoms', require('./routes/symptomRoutes'));
app.use('/api/family', require('./routes/familyRoutes'));
app.use('/api/reminders', require('./routes/reminderRoutes'));
app.use("/api", notifyRoutes);
require('./services/autoReminderService');
const fs = require('fs');
const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}
app.use(express.static(publicDir));

app.get('/', (req, res) => {
  res.send('MOM-AI backend is running');
});
app.listen(5000, () => console.log('Server running on port 5000'));
