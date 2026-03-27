const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

const authRoutes = require('./routes/authRoutes');
const urlRoutes = require('./routes/urlRoutes');
const { redirectToOriginal } = require('./controllers/urlController');

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Kết nối DB
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', urlRoutes);

// Redirect short link (phải đặt SAU các route /api)
app.get('/:shortCode', redirectToOriginal);

// 404
app.use((req, res) => res.status(404).json({ error: 'Route không tồn tại' }));

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});