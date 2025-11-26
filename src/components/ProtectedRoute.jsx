import React from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
const ProtectedRoute = ({ children }) => {
  const token = Cookies.get("token");

  // If token not available → redirect to register form
  if (!token) {
    return <Navigate to="/registerform" replace />;
  }

  // If token exists → allow access
  return children;
};

export default ProtectedRoute;
