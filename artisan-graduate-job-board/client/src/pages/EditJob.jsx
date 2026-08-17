import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch existing job
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);

        setFormData({
          title: response.data.title || "",
          company: response.data.company || "",
          location: response.data.location || "",
        });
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    try {
      const token = localStorage.getItem("token");

      const response = await api.put(
        `/jobs/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        response.data.message ||
          "Job updated successfully."
      );

      setTimeout(() => {
        navigate(`/jobs/${id}`);
      }, 1000);
    } catch (error) {
      console.error("Update job error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
        return;
      }

      setError(
        error.response?.data?.message ||
          "Failed to update job."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        style={{
          maxWidth: "650px",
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

  return (
    <div
      style={{
        maxWidth: "650px",
        margin: "0 auto",
        padding: "45px 20px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          padding: "30px",
          boxShadow:
            "0 4px 15px rgba(15, 23, 42, 0.06)",
        }}
      >
        <h1
          style={{
            margin: "0 0 8px",
            fontSize: "28px",
            color: "#111827",
          }}
        >
          Edit Job
        </h1>

        <p
          style={{
            margin: "0 0 28px",
            color: "#6b7280",
          }}
        >
          Update the information for your job posting.
        </p>

        {message && (
          <div
            style={{
              marginBottom: "20px",
              padding: "12px 15px",
              background: "#dcfce7",
              border: "1px solid #bbf7d0",
              borderRadius: "8px",
              color: "#166534",
            }}
          >
            {message}
          </div>
        )}

        {error && (
          <div
            style={{
              marginBottom: "20px",
              padding: "12px 15px",
              background: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: "8px",
              color: "#b91c1c",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "7px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Job Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
              required
              style={{
                width: "100%",
                padding: "11px 13px",
                border: "1px solid #d1d5db",
                borderRadius: "7px",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "7px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Company
            </label>

            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. ABC Technologies"
              required
              style={{
                width: "100%",
                padding: "11px 13px",
                border: "1px solid #d1d5db",
                borderRadius: "7px",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "7px",
                fontSize: "14px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Lagos, Nigeria"
              required
              style={{
                width: "100%",
                padding: "11px 13px",
                border: "1px solid #d1d5db",
                borderRadius: "7px",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <button
              type="submit"
              disabled={saving}
              style={{
                flex: 1,
                minWidth: "160px",
                padding: "12px",
                background: saving
                  ? "#93c5fd"
                  : "#2563eb",
                color: "#ffffff",
                border: "none",
                borderRadius: "7px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: saving
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              onClick={() => navigate(`/jobs/${id}`)}
              disabled={saving}
              style={{
                flex: 1,
                minWidth: "160px",
                padding: "12px",
                background: "#f3f4f6",
                color: "#374151",
                border: "1px solid #d1d5db",
                borderRadius: "7px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: saving
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditJob;