const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  changePassword,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// ========================================
// REGISTER
// ========================================

router.post(
  "/register",
  registerUser
);


// ========================================
// LOGIN
// ========================================

router.post(
  "/login",
  loginUser
);


// ========================================
// CHANGE PASSWORD
// ========================================

router.put(
  "/change-password",
  authMiddleware,
  changePassword
);


module.exports = router;