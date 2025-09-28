// src/components/Navbar.jsx

import { useNavigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext.jsx";
// NOTE: Ensure you have installed react-icons: npm install react-icons
import { FaSun, FaMoon } from 'react-icons/fa';
// 💡 IMPORTANT: Import the CSS file
import './Navbar.css'; 

export default function Navbar() {
  const navigate = useNavigate();
  const { theme, dispatch } = useApp();

  const toggleTheme = () => {
    // Toggles between "light" and "dark" theme states
    const newTheme = theme === "light" ? "dark" : "light";
    dispatch({ type: "SET_THEME", payload: newTheme });
  };

  return (
    <nav className="navbar">
      {/* App Logo/Title on the Left */}
      <h1
        className="app-logo"
        onClick={() => navigate("/dashboard")}
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && navigate("/dashboard")}
      >
        CollabNotes
      </h1>

      {/* Theme Toggle Button on the Right */}
      <button
        className="btn-theme-toggle"
        onClick={toggleTheme}
        // Good practice for screen readers/accessibility
        aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      >
        {/* Shows Moon icon for light mode, Sun icon for dark mode */}
        {theme === "light" ? <FaMoon /> : <FaSun />}
      </button>
    </nav>
  );
}