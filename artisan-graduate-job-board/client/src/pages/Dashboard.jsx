import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Invalid user data:", error);
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        return;
      }
    }

    fetchJobs();
  }, [navigate]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/jobs");

      setJobs(response.data);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
        return;
      }

      setError(
        error.response?.data?.message ||
          "Failed to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">
          Loading dashboard...
        </p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const isEmployer = user.role === "employer";
  const isJobSeeker = user.role === "job_seeker";

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Dashboard Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-5 py-8">
          <p className="text-sm text-gray-500 mb-1">
            Dashboard
          </p>

          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {user.name || user.email}
          </h1>

          <p className="text-gray-500 mt-2">
            {isEmployer
              ? "Manage your job postings and review applicants."
              : "Find opportunities and manage your applications."}
          </p>
        </div>
      </div>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-5 py-8">

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

          {/* Available Jobs */}
          <div className="bg-white rounded-xl border p-5">
            <p className="text-sm text-gray-500">
              Available Jobs
            </p>

            <p className="text-3xl font-bold text-gray-800 mt-2">
              {jobs.length}
            </p>
          </div>

          {/* Account Type */}
          <div className="bg-white rounded-xl border p-5">
            <p className="text-sm text-gray-500">
              Account Type
            </p>

            <p className="text-xl font-semibold text-gray-800 mt-2">
              {isEmployer
                ? "Employer"
                : "Job Seeker"}
            </p>
          </div>

          {/* Email */}
          <div className="bg-white rounded-xl border p-5 sm:col-span-2 lg:col-span-1">
            <p className="text-sm text-gray-500">
              Email
            </p>

            <p className="text-base font-semibold text-gray-800 mt-2 break-all">
              {user.email}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-3 mt-5">

            {isJobSeeker && (
              <>
                <Link
                  to="/jobs"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Find Jobs
                </Link>

                <Link
                  to="/applications"
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  My Applications
                </Link>
              </>
            )}

            {isEmployer && (
              <>
                <Link
                  to="/jobs/create"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Post a Job
                </Link>

                <Link
                  to="/my-jobs"
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  My Jobs
                </Link>
              </>
            )}

            <Link
              to="/jobs"
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Browse Jobs
            </Link>
          </div>
        </div>

        {/* Jobs */}
        <div className="bg-white rounded-xl border">
          <div className="px-6 py-5 border-b flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Available Jobs
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Latest opportunities on the platform
              </p>
            </div>

            <Link
              to="/jobs"
              className="text-blue-600 text-sm font-medium hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="p-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-5">
                {error}
              </div>
            )}

            {jobs.length === 0 && !error ? (
              <div className="text-center py-10">
                <p className="text-gray-500">
                  No jobs are currently available.
                </p>

                {isEmployer && (
                  <Link
                    to="/jobs/create"
                    className="inline-block mt-4 text-blue-600 font-medium hover:underline"
                  >
                    Post the first job
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {jobs.slice(0, 6).map((job) => (
                  <div
                    key={job.id}
                    className="border rounded-xl p-5 hover:shadow-sm transition"
                  >
                    <h3 className="text-lg font-semibold text-gray-800">
                      {job.title}
                    </h3>

                    <p className="text-gray-600 mt-2">
                      {job.company}
                    </p>

                    <p className="text-gray-500 text-sm mt-1">
                      {job.location}
                    </p>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="inline-block mt-4 text-blue-600 font-medium hover:underline"
                    >
                      View Job →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;