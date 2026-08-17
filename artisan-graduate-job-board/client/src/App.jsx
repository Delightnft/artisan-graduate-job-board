import { Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import ApplyJob from "./pages/ApplyJob";
import Applications from "./pages/Applications";
import CreateJob from "./pages/CreateJob";
import EditJob from "./pages/EditJob";
import MyJobs from "./pages/MyJobs";
import JobApplicants from "./pages/JobApplicants";
import About from "./pages/About";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <Routes>

        {/* =========================
            DEFAULT
        ========================== */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        {/* =========================
            AUTHENTICATION
        ========================== */}

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* =========================
            ABOUT
        ========================== */}

        <Route
          path="/about"
          element={<About />}
        />

        {/* =========================
            DASHBOARD
        ========================== */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* =========================
            JOBS
        ========================== */}

        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <Jobs />
            </ProtectedRoute>
          }
        />

        {/* =========================
            JOB DETAILS
        ========================== */}

        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute>
              <JobDetails />
            </ProtectedRoute>
          }
        />

        {/* =========================
            PROFILE
        ========================== */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* =========================
            JOB SEEKER
        ========================== */}

        <Route
          path="/jobs/:id/apply"
          element={
            <RoleRoute allowedRole="job_seeker">
              <ApplyJob />
            </RoleRoute>
          }
        />

        <Route
          path="/applications"
          element={
            <RoleRoute allowedRole="job_seeker">
              <Applications />
            </RoleRoute>
          }
        />

        {/* =========================
            EMPLOYER
        ========================== */}

        <Route
          path="/jobs/create"
          element={
            <RoleRoute allowedRole="employer">
              <CreateJob />
            </RoleRoute>
          }
        />

        <Route
          path="/jobs/:id/edit"
          element={
            <RoleRoute allowedRole="employer">
              <EditJob />
            </RoleRoute>
          }
        />

        <Route
          path="/my-jobs"
          element={
            <RoleRoute allowedRole="employer">
              <MyJobs />
            </RoleRoute>
          }
        />

        <Route
          path="/jobs/:jobId/applicants"
          element={
            <RoleRoute allowedRole="employer">
              <JobApplicants />
            </RoleRoute>
          }
        />

        {/* =========================
            UNKNOWN ROUTES
        ========================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/jobs"
              replace
            />
          }
        />

      </Routes>
    </>
  );
}

export default App;