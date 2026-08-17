import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const profileImage = user?.profile_picture
    ? `http://localhost:3000${user.profile_picture}`
    : null;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">Job Board</Link>
      </div>

      <div className="navbar-links">
        <Link to="/jobs">Jobs</Link>

        <Link to="/about">About</Link>

        {/* Job Seeker Links */}
        {isAuthenticated &&
          user?.role === "job_seeker" && (
            <Link to="/applications">
              My Applications
            </Link>
          )}

        {/* Employer Links */}
        {isAuthenticated &&
          user?.role === "employer" && (
            <>
              <Link to="/jobs/create">
                Post a Job
              </Link>

              <Link to="/my-jobs">
                My Jobs
              </Link>
            </>
          )}

        {/* Profile - Both Roles */}
        {isAuthenticated && (
          <Link to="/profile">
            Profile
          </Link>
        )}

        {/* Authentication */}
        {isAuthenticated ? (
          <>
            <div
              className="navbar-user"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid #e5e7eb",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "#eff6ff",
                    color: "#2563eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "700",
                  }}
                >
                  {(user?.name || user?.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>
              )}

              <span>
                Welcome, {user?.name || user?.email}
              </span>
            </div>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;