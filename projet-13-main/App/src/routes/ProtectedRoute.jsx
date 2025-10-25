import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "../features/auth/authSelectors";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const isAuth = useSelector(selectIsAuthenticated);
  // Si pas connecté → redirigé vers page de connexion
  if (!isAuth) return <Navigate to="/" replace />
  // Sinon on envois vers Outlet de react router
  return <Outlet />
}