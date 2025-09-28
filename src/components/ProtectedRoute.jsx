import { Navigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext.jsx";
import Sidebar from "./Sidebar.jsx";

export default function ProtectedRoute({ children }) {
  const { user, dispatch } = useApp();
  const token = localStorage.getItem("token");
  const savedUser = JSON.parse(localStorage.getItem("user") || "null");

  if (!user && savedUser) {
    dispatch({ type: "SET_USER", payload: savedUser });
  }

  if (!token || (!user && !savedUser)) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar for authenticated users */}
      <Sidebar />

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <main style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
