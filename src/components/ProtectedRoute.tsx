import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "../app/store";

interface Props {
  requiredRole?: "admin" | "student";
}

export function ProtectedRoute({ requiredRole }: Props) {
  const { isAuthenticated, role } = useSelector(
    (state: RootState) => state.auth
  );

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to={role === "admin" ? "/admin/songs" : "/songs"} replace />;
  }

  return <Outlet />;
}