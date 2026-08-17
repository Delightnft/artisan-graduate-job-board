import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchMyJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await api.get("/my-jobs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching my jobs:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load your jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleDelete = async (jobId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(jobId);
      setError("");

      const token = localStorage.getItem("token");

      await api.delete(`/jobs/${jobId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs((currentJobs) =>
        currentJobs.filter((job) => job.id !== jobId)
      );
    } catch (error) {
      console.error("Error deleting job:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete job."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "50px 20px",
        }}
      >
        <p style={{ color: "#6b7280" }}>
          Loading your jobs...
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "30px",
              color: "#111827",
            }}
          >
            My Jobs
          </h1>

          <p
            style={{
              marginTop: "8px",
              color: "#6b7280",
            }}
          >
            Manage the jobs you have posted.
          </p>
        </div>

        <Link
          to="/jobs/create"
          style={{
            display: "inline-block",
            padding: "11px 18px",
            background: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "7px",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          + Post a New Job
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div
          style={{
            marginBottom: "20px",
            padding: "15px",
            background: "#fef2f2",
            border: "1px solid #fecaca",
            borderRadius: "8px",
            color: "#b91c1c",
          }}
        >
          {error}
        </div>
      )}

      {/* Empty state */}
      {jobs.length === 0 ? (
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            padding: "40px 25px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              marginTop: 0,
              color: "#374151",
              fontSize: "20px",
            }}
          >
            No Jobs Posted Yet
          </h2>

          <p
            style={{
              color: "#6b7280",
              marginBottom: "20px",
            }}
          >
            You have not posted any jobs yet.
          </p>

          <Link
            to="/jobs/create"
            style={{
              color: "#2563eb",
              textDecoration: "none",
              fontWeight: "600",
            }}
          >
            Post your first job →
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {jobs.map((job) => (
            <div
              key={job.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "22px",
                boxShadow:
                  "0 3px 12px rgba(15, 23, 42, 0.05)",
              }}
            >
              <h2
                style={{
                  margin: "0 0 12px",
                  fontSize: "20px",
                  color: "#111827",
                }}
              >
                {job.title}
              </h2>

              <p
                style={{
                  margin: "8px 0",
                  color: "#4b5563",
                }}
              >
                <strong>Company:</strong>{" "}
                {job.company}
              </p>

              <p
                style={{
                  margin: "8px 0",
                  color: "#4b5563",
                }}
              >
                <strong>Location:</strong>{" "}
                {job.location}
              </p>

              <p
                style={{
                  margin: "8px 0 20px",
                  fontSize: "13px",
                  color: "#9ca3af",
                }}
              >
                Job ID: {job.id}
              </p>

              {/* Actions */}
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  to={`/jobs/${job.id}`}
                  style={{
                    padding: "9px 13px",
                    background: "#eff6ff",
                    color: "#1d4ed8",
                    textDecoration: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  View Job
                </Link>

                <Link
                  to={`/jobs/${job.id}/edit`}
                  style={{
                    padding: "9px 13px",
                    background: "#f59e0b",
                    color: "#ffffff",
                    textDecoration: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  Edit
                </Link>

                <Link
                  to={`/jobs/${job.id}/applicants`}
                  style={{
                    padding: "9px 13px",
                    background: "#2563eb",
                    color: "#ffffff",
                    textDecoration: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  View Applicants
                </Link>

                <button
                  onClick={() => handleDelete(job.id)}
                  disabled={deletingId === job.id}
                  style={{
                    padding: "9px 13px",
                    background: "#dc2626",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor:
                      deletingId === job.id
                        ? "not-allowed"
                        : "pointer",
                    opacity:
                      deletingId === job.id ? 0.6 : 1,
                  }}
                >
                  {deletingId === job.id
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyJobs;