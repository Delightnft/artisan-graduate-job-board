const pool = require("../config/db");

// ==========================================
// CREATE APPLICATION
// ==========================================

const createApplication = async (req, res) => {
  try {
    const { job_id, cover_letter } = req.body;
    const user_id = req.user.id;

    // Only job seekers can apply
    if (req.user.role !== "job_seeker") {
      return res.status(403).json({
        message: "Only job seekers can apply for jobs.",
      });
    }

    if (!job_id) {
      return res.status(400).json({
        message: "Job ID is required",
      });
    }

    // Check that the job exists
    const jobResult = await pool.query(
      "SELECT * FROM jobs WHERE id = $1",
      [job_id]
    );

    if (jobResult.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // Check if the user has already applied
    const existingApplication = await pool.query(
      `SELECT id
       FROM applications
       WHERE job_id = $1
       AND user_id = $2`,
      [job_id, user_id]
    );

    if (existingApplication.rows.length > 0) {
      return res.status(409).json({
        message: "You have already applied for this job",
      });
    }

    // Create application
    const result = await pool.query(
      `INSERT INTO applications
       (job_id, user_id, cover_letter)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [job_id, user_id, cover_letter || null]
    );

    res.status(201).json({
      message: "Application submitted successfully",
      application: result.rows[0],
    });
  } catch (error) {
    console.error("Create application error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "You have already applied for this job",
      });
    }

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// CHECK IF USER ALREADY APPLIED
// ==========================================

const checkApplication = async (req, res) => {
  try {
    const jobId = Number(req.params.jobId);
    const userId = req.user.id;

    if (isNaN(jobId)) {
      return res.status(400).json({
        message: "Invalid job ID",
      });
    }

    // Only job seekers should check applications
    if (req.user.role !== "job_seeker") {
      return res.status(403).json({
        message: "Only job seekers can apply for jobs.",
      });
    }

    const result = await pool.query(
      `SELECT id, status
       FROM applications
       WHERE job_id = $1
       AND user_id = $2`,
      [jobId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(200).json({
        applied: false,
      });
    }

    res.status(200).json({
      applied: true,
      application: result.rows[0],
    });
  } catch (error) {
    console.error(
      "Check application error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET MY APPLICATIONS
// ==========================================

const getMyApplications = async (req, res) => {
  try {
    const user_id = req.user.id;

    // Only job seekers have applications
    if (req.user.role !== "job_seeker") {
      return res.status(403).json({
        message: "Only job seekers can view applications.",
      });
    }

    const result = await pool.query(
      `SELECT
        applications.id,
        applications.job_id,
        applications.cover_letter,
        applications.status,
        applications.created_at,
        jobs.title,
        jobs.company,
        jobs.location
      FROM applications
      JOIN jobs
        ON applications.job_id = jobs.id
      WHERE applications.user_id = $1
      ORDER BY applications.created_at DESC`,
      [user_id]
    );

    res.status(200).json({
      applications: result.rows,
    });
  } catch (error) {
    console.error(
      "Get applications error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// GET APPLICATIONS FOR A JOB
// ==========================================

const getJobApplications = async (req, res) => {
  try {
    const jobId = Number(req.params.jobId);
    const userId = req.user.id;

    if (isNaN(jobId)) {
      return res.status(400).json({
        message: "Invalid job ID",
      });
    }

    // Check that the job belongs to the logged-in employer
    const jobResult = await pool.query(
      `SELECT *
       FROM jobs
       WHERE id = $1
       AND user_id = $2`,
      [jobId, userId]
    );

    if (jobResult.rows.length === 0) {
      return res.status(404).json({
        message:
          "Job not found or you are not the owner",
      });
    }

    // Get applications for this job
    const result = await pool.query(
      `SELECT
        applications.id,
        applications.job_id,
        applications.user_id,
        applications.cover_letter,
        applications.status,
        applications.created_at,
        users.name,
        users.email
      FROM applications
      JOIN users
        ON applications.user_id = users.id
      WHERE applications.job_id = $1
      ORDER BY applications.created_at DESC`,
      [jobId]
    );

    res.status(200).json({
      applications: result.rows,
    });
  } catch (error) {
    console.error(
      "Get job applications error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// UPDATE APPLICATION STATUS
// ==========================================

const updateApplicationStatus = async (req, res) => {
  try {
    const applicationId = Number(req.params.id);
    const userId = req.user.id;
    const { status } = req.body;

    if (isNaN(applicationId)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    // Only employers should update application status
    if (req.user.role !== "employer") {
      return res.status(403).json({
        message:
          "Only employers can update application status.",
      });
    }

    const allowedStatuses = [
      "PENDING",
      "ACCEPTED",
      "REJECTED",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message:
          "Invalid status. Use PENDING, ACCEPTED, or REJECTED",
      });
    }

    // Find application and job owner
    const applicationResult = await pool.query(
      `SELECT
        applications.id,
        applications.job_id,
        jobs.user_id AS job_owner_id
      FROM applications
      JOIN jobs
        ON applications.job_id = jobs.id
      WHERE applications.id = $1`,
      [applicationId]
    );

    if (applicationResult.rows.length === 0) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    const application =
      applicationResult.rows[0];

    // Only the job owner can update the application
    if (
      Number(application.job_owner_id) !==
      Number(userId)
    ) {
      return res.status(403).json({
        message:
          "You do not have permission to update this application",
      });
    }

    // Update status
    const result = await pool.query(
      `UPDATE applications
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, applicationId]
    );

    res.status(200).json({
      message:
        "Application status updated successfully",
      application: result.rows[0],
    });
  } catch (error) {
    console.error(
      "Update application status error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
};


// ==========================================
// EXPORTS
// ==========================================

module.exports = {
  createApplication,
  checkApplication,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
};