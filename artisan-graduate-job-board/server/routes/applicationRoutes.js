const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const router = express.Router();

const {
  createApplication,
  checkApplication,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const authMiddleware = require("../middleware/authMiddleware");

/* =========================================
   CV UPLOAD CONFIGURATION
========================================= */

const uploadDirectory = path.join(
  __dirname,
  "../uploads/cv"
);

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, {
    recursive: true,
  });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Only PDF, DOC, and DOCX files are allowed."
      ),
      false
    );
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

/* =========================================
   APPLICATION ROUTES
========================================= */

// Submit an application
// CV is OPTIONAL
router.post(
  "/applications",
  authMiddleware,
  upload.single("cv"),
  createApplication
);

// Check if the logged-in user already applied
router.get(
  "/applications/check/:jobId",
  authMiddleware,
  checkApplication
);

// Get applications submitted by the logged-in user
router.get(
  "/applications",
  authMiddleware,
  getMyApplications
);

// Get applications for a job owned by the logged-in user
router.get(
  "/jobs/:jobId/applications",
  authMiddleware,
  getJobApplications
);

// Update application status
router.patch(
  "/applications/:id/status",
  authMiddleware,
  updateApplicationStatus
);

module.exports = router;