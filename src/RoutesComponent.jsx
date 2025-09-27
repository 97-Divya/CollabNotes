import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login.jsx';
import Home from '../pages/Home.jsx';
import NoteDetail from '../pages/NoteEditor.jsx';
import Categories from '../pages/Categories.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

export default function RoutesComponent() {
  return (
    <Routes>
      {/* Root route: redirect logged-in users to dashboard */}
      <Route
        path="/"
        element={
          localStorage.getItem('token') ? <Navigate to="/dashboard" replace /> : <Login />
        }
      />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/note/:id"
        element={
          <ProtectedRoute>
            <NoteDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/categories/:categoryName"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      {/* Catch-all: redirect to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
