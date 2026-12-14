require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const workflowRoutes = require("./routes/workflowRoutes");

const authMiddleware = require("./middleware/authMiddleware");

const app = express();

// ==============================
// Database Connection
// ==============================
connectDB();

// ==============================
// Middlewares
// ==============================
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// API Routes
// ==============================
app.use("/api/auth", authRoutes);
app.use("/api/workflows", workflowRoutes);

// ==============================
// Home Route
// ==============================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Workflow API is running successfully 🚀",
  });
});

// ==============================
// Protected Route Example
// ==============================
app.get("/api/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Protected route accessed successfully",
    user: req.user,
  });
});

// ==============================
// Health Check Route
// ==============================
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "Server is healthy",
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});

// ==============================
// 404 Route Handler
// ==============================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// ==============================
// Global Error Handler
// ==============================
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ==============================
// Server Listener
// ==============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});