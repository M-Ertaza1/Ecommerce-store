import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // Login nahi hai to login page par bhej do
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Login hai to jo page maanga tha wahi dikhao
  return children;
}

export default ProtectedRoute;