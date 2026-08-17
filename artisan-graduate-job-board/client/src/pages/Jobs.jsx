import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Jobs = () => {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/jobs", {
        params: {
          search: search.trim() || undefined,
          location: location.trim() || undefined,
        },
      });

      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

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

      await api.delete(`/jobs/${jobId}`);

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

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "25px",
        }}
      >
        Available Jobs
      </h1>

      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            flex: "1",
            minWidth: "200px",
          }}
        />

        <input
          type="text"
          placeholder="Location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            padding: "12px",
            border: "1px solid #ccc",
            borderRadius: "6px",
            flex: "1",
            minWidth: "200px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px 22px",
            backgroundColor: "#1d4ed8",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {loading && <p>Loading jobs...</p>}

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

      {!loading &&
        !error &&
        jobs.length === 0 && (
          <p>No jobs found.</p>
        )}

      {!loading &&
        !error &&
        jobs.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {jobs.map((job) => {
              const isOwner =
                user &&
                Number(user.id) === Number(job.user_id);

              return (
                <div
                  key={job.id}
                  style={{
                    backgroundColor: "white",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "22px",
                    boxShadow:
                      "0 2px 8px rgba(0, 0, 0, 0.06)",
                  }}
                >
                  <h2
                    style={{
                      marginTop: 0,
                      marginBottom: "12px",
                      fontSize: "21px",
                    }}
                  >
                    {job.title}
                  </h2>

                  <p>
                    <strong>Company:</strong>{" "}
                    {job.company}
                  </p>

                  <p>
                    <strong>Location:</strong>{" "}
                    {job.location}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginTop: "15px",
                    }}
                  >
                    <Link
                      to={`/jobs/${job.id}`}
                      style={{
                        display: "inline-block",
                        padding: "10px 16px",
                        backgroundColor: "#1d4ed8",
                        color: "white",
                        textDecoration: "none",
                        borderRadius: "6px",
                      }}
                    >
                      View Job
                    </Link>

                    {isOwner && (
                      <>
                        <Link
                          to={`/jobs/${job.id}/edit`}
                          style={{
                            display: "inline-block",
                            padding: "10px 16px",
                            backgroundColor: "#f59e0b",
                            color: "white",
                            textDecoration: "none",
                            borderRadius: "6px",
                          }}
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(job.id)
                          }
                          disabled={
                            deletingId === job.id
                          }
                          style={{
                            padding: "10px 16px",
                            backgroundColor: "#dc2626",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            cursor:
                              deletingId === job.id
                                ? "not-allowed"
                                : "pointer",
                            opacity:
                              deletingId === job.id
                                ? 0.6
                                : 1,
                          }}
                        >
                          {deletingId === job.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
    </div>
  );
};

export default Jobs;