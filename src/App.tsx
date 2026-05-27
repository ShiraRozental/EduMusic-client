// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './app/store';

import { AdminRegisterForm } from './features/auth/AdminRegisterForm';
import { AdminLoginForm } from './features/auth/AdminLoginForm'; // ← הוסיפי

const App = () => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  return (
    <BrowserRouter>
      <Routes>
        {/* הרשמה */}
        <Route
          path="/register"
          element={!isAuthenticated ? <AdminRegisterForm /> : <Navigate to="/dashboard" replace />}
        />

        {/* כניסה ← חדש */}
        <Route
          path="/login"
          element={!isAuthenticated ? <AdminLoginForm /> : <Navigate to="/dashboard" replace />}
        />

        {/* דשבורד */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <div>ברוכה הבאה למערכת EduMusic!</div>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* ברירת מחדל */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;