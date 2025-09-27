import { useNavigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext.jsx";
import "./Navbar.css";

export default function Navbar({ toggleSidebar }) {
  const navigate = useNavigate();
  const { user, dispatch } = useApp();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch({ type: "SET_USER", payload: null });
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="btn-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <h1 className="app-logo" onClick={() => navigate("/")}>
          CollabNotes
        </h1>
      </div>
      <div className="navbar-right">
        {user && (
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
