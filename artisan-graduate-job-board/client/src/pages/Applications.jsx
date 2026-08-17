import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await api.get("/applications", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setApplications(
          response.data.applications || []
        );
      } catch (error) {
        console.error(
          "Error fetching applications:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Failed to load applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusStyle = (status) => {
    if (status === "ACCEPTED") {
      return "bg-green-100 text-green-700";
    }

    if (status === "REJECTED") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">
          Loading applications...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 px-5 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-4">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-5 py-8">
          <h1 className="text-3xl font-bold text-gray-800">
            My Applications
          </h1>

          <p className="text-gray-500 mt-2">
            Track the jobs you have applied for.
          </p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-5 py-8">
        {applications.length === 0 ? (
          <div className="bg-white border rounded-xl p-10 text-center">
            <h2 className="text-xl font-bold text-gray-800">
              No Applications Yet
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              You have not submitted any applications yet.
            </p>

            <Link
              to="/jobs"
              className="inline-block px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {applications.map((application) => (
              <div
                key={application.id}
                className="bg-white border rounded-xl p-6 hover:shadow-sm transition"
              >
                {/* Application Header */}
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {application.title ||
                        `Job #${application.job_id}`}
                    </h2>

                    {application.company && (
                      <p className="text-gray-500 mt-1">
                        {application.company}
                      </p>
                    )}
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusStyle(
                      application.status
                    )}`}
                  >
                    {application.status}
                  </span>
                </div>

                {/* Application Information */}
                <div className="border-t mt-5 pt-5">
                  <p className="text-gray-700 leading-7">
                    <span className="font-semibold">
                      Cover Letter:
                    </span>{" "}
                    {application.cover_letter ||
                      "No cover letter provided."}
                  </p>

                  <p className="text-sm text-gray-500 mt-4">
                    <span className="font-semibold">
                      Applied:
                    </span>{" "}
                    {new Date(
                      application.created_at
                    ).toLocaleDateString()}
                  </p>
                </div>

                {/* View Job */}
                <div className="mt-5">
                  <Link
                    to={`/jobs/${application.job_id}`}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    View Job →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Applications;