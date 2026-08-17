import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RoleRoute = ({ children, allowedRole }) => {
  const { user, isAuthenticated } = useAuth();

  // User is not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User does not have the required role
  if (user?.role !== allowedRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default RoleRoute;