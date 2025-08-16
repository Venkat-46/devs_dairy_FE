import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";
import Header from "../Header";

const ProtectedRoute = () => {
  const token = Cookies.get("jwt_token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (<>
    <Header/>
  <Outlet />
  </>
    
  ); // renders the nested route if authenticated
};

export default ProtectedRoute;
