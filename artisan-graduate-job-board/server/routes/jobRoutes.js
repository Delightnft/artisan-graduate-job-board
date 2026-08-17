const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getJobs,
  getMyJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
} = require("../controllers/jobController");


// GET all jobs
router.get("/jobs", getJobs);


// GET jobs belonging to logged-in employer
router.get(
  "/my-jobs",
  authMiddleware,
  getMyJobs
);


// GET one job
router.get("/jobs/:id", getJobById);


// CREATE job
router.post(
  "/jobs",
  authMiddleware,
  createJob
);


// UPDATE job
router.put(
  "/jobs/:id",
  authMiddleware,
  updateJob
);


// DELETE job
router.delete(
  "/jobs/:id",
  authMiddleware,
  deleteJob
);


module.exports = router;