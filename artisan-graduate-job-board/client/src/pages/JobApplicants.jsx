import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

const JobApplicants = () => {
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await api.get(
          `/jobs/${jobId}/applications`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setApplications(response.data.applications || []);
      } catch (error) {
        console.error("Error fetching applicants:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load applicants."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.patch(
        `/applications/${applicationId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplications((currentApplications) =>
        currentApplications.map((application) =>
          application.id === applicationId
            ? {
                ...application,
                status: response.data.application.status,
              }
            : application
        )
      );
    } catch (error) {
      console.error("Error updating application:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update application status."
      );
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "ACCEPTED":
        return {
          background: "#dcfce7",
          color: "#166534",
        };

      case "REJECTED":
        return {
          background: "#fee2e2",
          color: "#991b1b",
        };

      default:
        return {
          background: "#fef3c7",
          color: "#92400e",
        };
    }
  };

  if (loading) {
    return (
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#6b7280" }}>
          Loading applicants...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "50px 20px",
        }}
      >
        <div
          style={{
            padding: "16px",
            background: "#fef2f2",
            border: "1px solid #fecaca",
            borderRadius: "8px",
            color: "#b91c1c",
          }}
        >
          {error}
        </div>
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
      {/* Page Header */}
      <div style={{ marginBottom: "30px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "30px",
            color: "#111827",
          }}
        >
          Job Applicants
        </h1>

        <p
          style={{
            marginTop: "8px",
            color: "#6b7280",
          }}
        >
          Review applications submitted for this job.
        </p>
      </div>

      {/* Empty State */}
      {applications.length === 0 ? (
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            padding: "45px 25px",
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
            No Applicants Yet
          </h2>

          <p
            style={{
              margin: 0,
              color: "#6b7280",
            }}
          >
            No candidates have applied for this job yet.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gap: "18px",
          }}
        >
          {applications.map((application) => (
            <div
              key={application.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "24px",
                boxShadow:
                  "0 3px 12px rgba(15, 23, 42, 0.05)",
              }}
            >
              {/* Applicant Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "20px",
                  flexWrap: "wrap",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <h2
                    style={{
                      margin: "0 0 7px",
                      fontSize: "21px",
                      color: "#111827",
                    }}
                  >
                    {application.name || "Applicant"}
                  </h2>

                  <p
                    style={{
                      margin: 0,
                      color: "#6b7280",
                    }}
                  >
                    {application.email}
                  </p>
                </div>

                <span
                  style={{
                    ...getStatusStyle(application.status),
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: "700",
                  }}
                >
                  {application.status}
                </span>
              </div>

              {/* Application Details */}
              <div
                style={{
                  borderTop: "1px solid #e5e7eb",
                  paddingTop: "20px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 10px",
                    fontSize: "15px",
                    color: "#374151",
                  }}
                >
                  Cover Letter
                </h3>

                <p
                  style={{
                    margin: "0 0 18px",
                    color: "#4b5563",
                    lineHeight: "1.7",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {application.cover_letter ||
                    "No cover letter provided."}
                </p>

                <p
                  style={{
                    margin: "0 0 20px",
                    fontSize: "13px",
                    color: "#9ca3af",
                  }}
                >
                  Applied:{" "}
                  {new Date(
                    application.created_at
                  ).toLocaleDateString()}
                </p>

                {/* Action Buttons */}
                {application.status === "PENDING" && (
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      onClick={() =>
                        updateStatus(
                          application.id,
                          "ACCEPTED"
                        )
                      }
                      style={{
                        padding: "9px 16px",
                        background: "#16a34a",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "7px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Accept
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          application.id,
                          "REJECTED"
                        )
                      }
                      style={{
                        padding: "9px 16px",
                        background: "#dc2626",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "7px",
                        fontSize: "14px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobApplicants;