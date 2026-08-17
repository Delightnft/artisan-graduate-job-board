const express = require("express");

const router = express.Router();

const {
  getProfile,
  updateProfile,
  updateProfilePicture,
  changePassword,
} = require("../controllers/profileController");

const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

// ========================================
// GET USER PROFILE
// ========================================

router.get(
  "/profile",
  authMiddleware,
  getProfile
);

// ========================================
// UPDATE USER PROFILE
// ========================================

router.put(
  "/profile",
  authMiddleware,
  updateProfile
);

// ========================================
// UPLOAD PROFILE PICTURE
// ========================================

router.post(
  "/profile/picture",
  authMiddleware,
  upload.single("profile_picture"),
  updateProfilePicture
);

// ========================================
// CHANGE PASSWORD
// ========================================

router.put(
  "/profile/password",
  authMiddleware,
  changePassword
);

module.exports = router;