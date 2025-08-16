// PublicRoute.js
import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";

const PublicRoute = () => {
  const token = Cookies.get("jwt_token");

  // If token exists, redirect to home
  if (token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />; // If not logged in, allow access
};

export default PublicRoute;
