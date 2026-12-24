const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const applicationRoutes = require("./routes/applications");
const profileRoutes = require('./routes/profile')

require("dotenv").config();

// Create our Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/profile", profileRoutes);
app.use("/api/applications", applicationRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("InternTrack API is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend is healthy!"
  });
});

// Start the server
const PORT = process.env.PORT || 5001;

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
