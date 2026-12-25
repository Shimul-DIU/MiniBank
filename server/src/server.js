
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL
}));

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);
// Home Route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to MiniBank API'
  });
});

// Health Check Route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'MiniBank Server is running'
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`MiniBank server running on port ${PORT}`);
});
