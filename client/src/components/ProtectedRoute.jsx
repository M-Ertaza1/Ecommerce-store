import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // Login nahi hai to login page par bhej do
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Seller nahi hai to home page par bhej do
  if (user.role !== "seller") {
    return <Navigate to="/" replace />;
  }

  // Seller hai to jo page maanga tha wahi dikhao
  return children;
}

export default ProtectedRoute;