import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [coverLetter, setCoverLetter] = useState("");
  const [cv, setCv] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const checkApplication = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await api.get(
          `/applications/check/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAlreadyApplied(response.data.applied);
      } catch (error) {
        console.error(
          "Check application error:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to check application status."
        );
      } finally {
        setLoading(false);
      }
    };

    checkApplication();
  }, [id]);

  const handleCvChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) {
      setCv(null);
      return;
    }

    // Maximum 5MB
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("CV file must be 5MB or less.");
      e.target.value = "";
      setCv(null);
      return;
    }

    // Allowed file types
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError(
        "Only PDF, DOC, and DOCX CV files are allowed."
      );
      e.target.value = "";
      setCv(null);
      return;
    }

    setError("");
    setCv(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("job_id", Number(id));
      formData.append("cover_letter", coverLetter);

      // CV is optional
      if (cv) {
        formData.append("cv", cv);
      }

      const response = await api.post(
        "/applications",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        response.data.message ||
          "Application submitted successfully."
      );

      setAlreadyApplied(true);

      setTimeout(() => {
        navigate("/applications");
      }, 1000);
    } catch (error) {
      console.error(
        "Application error:",
        error
      );

      if (error.response?.status === 409) {
        setAlreadyApplied(true);
      }

      setError(
        error.response?.data?.message ||
          "Failed to submit application."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#6b7280" }}>
          Checking application status...
        </p>
      </div>
    );
  }

  if (alreadyApplied) {
    return (
      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "14px",
            padding: "35px",
            textAlign: "center",
            boxShadow:
              "0 6px 20px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div
            style={{
              width: "55px",
              height: "55px",
              margin: "0 auto 18px",
              borderRadius: "50%",
              background: "#dcfce7",
              color: "#15803d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "25px",
              fontWeight: "bold",
            }}
          >
            ✓
          </div>

          <h1
            style={{
              marginBottom: "12px",
              fontSize: "26px",
              color: "#111827",
            }}
          >
            Already Applied
          </h1>

          <p
            style={{
              color: "#6b7280",
              marginBottom: "25px",
            }}
          >
            You have already submitted an application
            for this job.
          </p>

          {error && (
            <p
              style={{
                color: "#dc2626",
                marginBottom: "20px",
              }}
            >
              {error}
            </p>
          )}

          <button
            onClick={() => navigate("/applications")}
            style={{
              padding: "12px 22px",
              border: "none",
              borderRadius: "8px",
              background: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            View My Applications
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "45px 20px",
      }}
    >
      <Link
        to={`/jobs/${id}`}
        style={{
          display: "inline-block",
          marginBottom: "20px",
          color: "#2563eb",
          textDecoration: "none",
          fontWeight: "500",
        }}
      >
        ← Back to Job
      </Link>

      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "14px",
          padding: "32px",
          boxShadow:
            "0 6px 20px rgba(15, 23, 42, 0.06)",
        }}
      >
        <h1
          style={{
            marginTop: 0,
            marginBottom: "8px",
            fontSize: "28px",
            color: "#111827",
          }}
        >
          Apply for Job
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginBottom: "28px",
          }}
        >
          Submit your application by writing a
          professional cover letter below.
        </p>

        {message && (
          <div
            style={{
              marginBottom: "20px",
              padding: "13px 15px",
              background: "#dcfce7",
              color: "#166534",
              borderRadius: "8px",
            }}
          >
            {message}
          </div>
        )}

        {error && (
          <div
            style={{
              marginBottom: "20px",
              padding: "13px 15px",
              background: "#fef2f2",
              color: "#b91c1c",
              border: "1px solid #fecaca",
              borderRadius: "8px",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Cover Letter */}
          <div style={{ marginBottom: "22px" }}>
            <label
              htmlFor="coverLetter"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Cover Letter *
            </label>

            <textarea
              id="coverLetter"
              value={coverLetter}
              onChange={(e) =>
                setCoverLetter(e.target.value)
              }
              placeholder="Write your cover letter..."
              rows={9}
              required
              style={{
                width: "100%",
                padding: "13px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                resize: "vertical",
                fontSize: "15px",
                fontFamily: "Arial, sans-serif",
                outline: "none",
              }}
            />
          </div>

          {/* CV */}
          <div style={{ marginBottom: "25px" }}>
            <label
              htmlFor="cv"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              CV / Resume{" "}
              <span
                style={{
                  color: "#9ca3af",
                  fontWeight: "400",
                }}
              >
                (Optional)
              </span>
            </label>

            <input
              id="cv"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleCvChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                background: "#ffffff",
                fontSize: "14px",
              }}
            />

            <p
              style={{
                marginTop: "7px",
                marginBottom: 0,
                fontSize: "13px",
                color: "#6b7280",
              }}
            >
              Optional. Accepted formats: PDF, DOC, and
              DOCX. Maximum size: 5MB.
            </p>

            {cv && (
              <p
                style={{
                  marginTop: "8px",
                  marginBottom: 0,
                  fontSize: "14px",
                  color: "#374151",
                }}
              >
                Selected CV:{" "}
                <strong>{cv.name}</strong>
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            style={{
              width: "100%",
              padding: "13px",
              border: "none",
              borderRadius: "8px",
              background: submitting
                ? "#93c5fd"
                : "#2563eb",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "600",
              cursor: submitting
                ? "not-allowed"
                : "pointer",
            }}
          >
            {submitting
              ? "Submitting Application..."
              : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;