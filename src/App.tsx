import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import { HomePage } from "./pages/HomePage";
import { StudentSongsPage } from "./pages/StudentSongsPage";
import { StudentCategoryPage } from "./pages/StudentCategoryPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { StudentLoginForm } from "./features/auth/components/StudentLoginForm";
import { AdminLoginForm } from "./features/auth/components/AdminLoginForm";
import { AdminRegisterForm } from "./features/auth/components/AdminRegisterForm";
import { AdminLayout } from "./components/AdminLayout";
import { StudentLayout } from "./components/StudentLayout";
import { AdminSongsPage } from "./pages/AdminSongsPage";
import { AdminStudentsPage } from "./pages/AdminStudentsPage";

export default function App() {
  const { isAuthenticated, role } = useSelector(
    (state: RootState) => state.auth,
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* דף בית */}
        <Route path="/" element={<HomePage />} />

        {/* דפי לוגין */}
        <Route path="/login/student" element={<StudentLoginForm />} />
        <Route path="/login/admin" element={<AdminLoginForm />} />
        <Route path="/register" element={<AdminRegisterForm />} />

        {/* דפים מוגנים – תלמיד */}
        <Route element={<ProtectedRoute requiredRole="student" />}>
          <Route element={<StudentLayout />}>
            <Route path="/songs" element={<StudentSongsPage />} />
            <Route
              path="/songs/category/:categoryId"
              element={<StudentCategoryPage />}
            />
          </Route>
        </Route>

        {/* דפים מוגנים – מורה */}
        <Route element={<ProtectedRoute requiredRole="admin" />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/songs" element={<AdminSongsPage />} />
            <Route path="/admin/students" element={<AdminStudentsPage />} />
          </Route>
        </Route>

        {/* Redirect חכם */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate
                to={role === "admin" ? "/admin/songs" : "/songs"}
                replace
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* כל נתיב לא מוכר */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}