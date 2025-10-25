const express = require('express');
const cors = require('cors');
require('dotenv').config();

const schemeRoutes = require('./routes/schemeRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const savedSchemeRoutes = require('./routes/savedSchemeRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/schemes', schemeRoutes);
app.use('/api/chat', chatbotRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/users', userRoutes);
app.use('/api/saved-schemes', savedSchemeRoutes);

app.get('/', (req, res) => {
  res.send('🚀 GovConnect API running successfully');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server started on port ${PORT}`));
