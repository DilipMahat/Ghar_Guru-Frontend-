import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { homeFor } from "../../utils/roles";

/*
  <ProtectedRoute>                      any signed-in user
  <ProtectedRoute roles={["teacher"]}>  only teachers (others go to their own dashboard)
  Note: this only hides pages for convenience. The backend must check the role again.
*/
export default function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    const to = roles ? "/login" : "/signup";
    return <Navigate to={to} replace state={{ from: location.pathname }} />;
  }
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={homeFor(user.role)} replace />;
  }
  return children;
}