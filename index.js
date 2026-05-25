const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const companyRoutes = require('./routes/companyRoutes');
const candidateRoutes = require('./routes/candidateRoutes');
const { seedAdmin } = require('./controllers/authController');

const app = express();


// Connect to Database
connectDB();
seedAdmin(); // Ensure default admin exists

// Middleware
app.use(
  cors({
    origin: "https://recrutiment-portal-client.vercel.app",
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/candidate', candidateRoutes);

app.get('/', (req, res) => {
    res.send('Recruitment Portal API is running...');
});

// Seed Admin (Will be implemented in Auth controller or a separate script)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
