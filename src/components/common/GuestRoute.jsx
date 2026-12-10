import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { homeFor } from "../../utils/roles";

/* For Login / Sign Up pages: a signed-in user is sent on to their own dashboard. */
export default function GuestRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (user) return <Navigate to={location.state?.from || homeFor(user.role)} replace />;
  return children;
}