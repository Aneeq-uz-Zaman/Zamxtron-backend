require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Auth routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);


// Info routes
const infoRoutes = require('./routes/info');
app.use('/api/info', infoRoutes);

// Notes routes
const notesRoutes = require('./routes/notes');
app.use('/api/notes', notesRoutes);

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'));

app.get('/', (req, res) => {
  res.send('ZAMXTRON Backend Running');
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});