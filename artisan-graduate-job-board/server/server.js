require("dotenv").config();

console.log(
  "JWT_SECRET loaded:",
  !!process.env.JWT_SECRET
);

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

// ================================
// ROUTES
// ================================

const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");

const pool = require("./config/db");

const PORT = 3000;

// ================================
// MIDDLEWARE
// ================================

app.use(express.json());

// Serve uploaded files
app.use(
  "/uploads",
  express.static("uploads")
);

// ================================
// TEST POSTGRES CONNECTION
// ================================

pool.query("SELECT NOW()", (err, result) => {
  if (err) {
    console.error(
      "Database connection failed:",
      err
    );
  } else {
    console.log("PostgreSQL connected!");
  }
});

// ================================
// ROUTES
// ================================

app.use("/", jobRoutes);
app.use("/", authRoutes);
app.use("/", applicationRoutes);
app.use("/", profileRoutes);

// ================================
// START SERVER
// ================================

app.listen(PORT, () => {
  console.log(
    `server is running on port ${PORT}`
  );
});