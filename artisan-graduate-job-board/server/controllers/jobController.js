const pool = require("../config/db");

// GET all jobs / search jobs
const getJobs = async (req, res) => {
  try {
    const { search, location } = req.query;

    let query = "SELECT * FROM jobs";
    const values = [];
    const conditions = [];

    if (search) {
      values.push(`%${search}%`);

      conditions.push(`
        (title ILIKE $${values.length}
        OR company ILIKE $${values.length}
        OR location ILIKE $${values.length})
      `);
    }

    if (location) {
      values.push(`%${location}%`);

      conditions.push(
        `location ILIKE $${values.length}`
      );
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    const result = await pool.query(query, values);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching jobs:", error);

    res.status(500).json({
      message: "Failed to fetch jobs"
    });
  }
};


// GET jobs posted by the logged-in employer
const getMyJobs = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT *
       FROM jobs
       WHERE user_id = $1
       ORDER BY id DESC`,
      [userId]
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error fetching employer jobs:", error);

    res.status(500).json({
      message: "Failed to fetch your jobs"
    });
  }
};


// GET one job by ID
const getJobById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await pool.query(
      "SELECT * FROM jobs WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching job:", error);

    res.status(500).json({
      message: "Failed to fetch job"
    });
  }
};


// CREATE a new job
const createJob = async (req, res) => {
  try {
    const { title, company, location } = req.body;

    if (!title || !company || !location) {
      return res.status(400).json({
        message: "Title, company, and location are required",
      });
    }

    const userId = req.user.id;

    const result = await pool.query(
      `INSERT INTO jobs (title, company, location, user_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [title, company, location, userId]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating job:", error);

    res.status(500).json({
      message: "Failed to create job",
    });
  }
};


// UPDATE a job
const updateJob = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const userId = req.user.id;

    const { title, company, location } = req.body;

    const result = await pool.query(
      `UPDATE jobs
       SET title = $1,
           company = $2,
           location = $3
       WHERE id = $4
       AND user_id = $5
       RETURNING *`,
      [title, company, location, id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message:
          "Job not found or you do not have permission to update it"
      });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error("Error updating job:", error);

    res.status(500).json({
      message: "Failed to update job"
    });
  }
};


// DELETE a job
const deleteJob = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const userId = req.user.id;

    const result = await pool.query(
      "DELETE FROM jobs WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message:
          "Job not found or you do not have permission to delete it"
      });
    }

    res.status(200).json({
      message: "Job deleted successfully",
      job: result.rows[0]
    });
  } catch (error) {
    console.error("Error deleting job:", error);

    res.status(500).json({
      message: "Failed to delete job"
    });
  }
};


// Export controllers
module.exports = {
  getJobs,
  getMyJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
};