require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const dsaRoutes = require('./routes/dsaRoutes');
const questionRoutes = require('./routes/questionRoutes');
const mockInterviewRoutes = require('./routes/mockInterviewRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const protect = require('./middleware/authMiddleware');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server running' });
});

app.get('/api/auth/me', protect, (req, res) => res.json(req.user));

app.use('/api/auth', authRoutes);
app.use('/api/dsa', dsaRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/mock-interview', mockInterviewRoutes);
app.use('/api/analytics', analyticsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started at port : ${PORT}`);
});