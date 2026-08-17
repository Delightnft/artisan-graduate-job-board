import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

const JobDetails = () => {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);

        setJob(response.data);
      } catch (error) {
        console.error("Error fetching job:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load job."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#6b7280" }}>
          Loading job...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            padding: "20px",
            background: "#fef2f2",
            border: "1px solid #fecaca",
            borderRadius: "10px",
            color: "#b91c1c",
          }}
        >
          {error}
        </div>

        <Link
          to="/jobs"
          style={{
            display: "inline-block",
            marginTop: "20px",
          }}
        >
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) {
    return (
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h2>Job not found</h2>

        <Link to="/jobs">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      {/* Back Link */}
      <Link
        to="/jobs"
        style={{
          display: "inline-block",
          marginBottom: "25px",
          textDecoration: "none",
          fontWeight: "500",
        }}
      >
        ← Back to Jobs
      </Link>

      {/* Job Card */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "14px",
          padding: "35px",
          boxShadow:
            "0 6px 20px rgba(15, 23, 42, 0.06)",
        }}
      >
        {/* Header */}
        <div
          style={{
            borderBottom: "1px solid #e5e7eb",
            paddingBottom: "25px",
            marginBottom: "25px",
          }}
        >
          <h1
            style={{
              marginTop: 0,
              marginBottom: "12px",
              fontSize: "32px",
              color: "#111827",
            }}
          >
            {job.title}
          </h1>

          <p
            style={{
              margin: "8px 0",
              fontSize: "17px",
              color: "#374151",
            }}
          >
            <strong>Company:</strong>{" "}
            {job.company}
          </p>

          <p
            style={{
              margin: "8px 0",
              fontSize: "17px",
              color: "#374151",
            }}
          >
            <strong>Location:</strong>{" "}
            {job.location}
          </p>
        </div>

        {/* Job Information */}
        <div
          style={{
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              marginBottom: "15px",
            }}
          >
            Job Information
          </h2>

          <p
            style={{
              color: "#6b7280",
            }}
          >
            This position is currently available for
            applications. Review the job information and
            submit your application if the opportunity is
            suitable for you.
          </p>

          <p
            style={{
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Job ID: {job.id}
          </p>
        </div>

        {/* Apply Button */}
        <Link
          to={`/jobs/${job.id}/apply`}
          style={{
            display: "inline-block",
            padding: "12px 24px",
            background: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
          }}
        >
          Apply for this Job
        </Link>
      </div>
    </div>
  );
};

export default JobDetails;