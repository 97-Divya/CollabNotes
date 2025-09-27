import { Link, useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import "./Sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleNewNote = () => {
    navigate("/new"); // Navigate to note editor
  };

  return (
    <aside className="sidebar">
      {/* Add New Note button */}
      <button className="btn-new-note" onClick={handleNewNote}>
        + New Note
      </button>

      {/* Search bar */}
      <SearchBar />

      {/* Navigation links */}
      <nav className="sidebar-nav">
        <Link to="/dashboard">Home</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/settings">⚙️ Settings</Link>
      </nav>

      {/* Theme toggle at bottom */}
      <div className="sidebar-utilities">
        <ThemeToggle />
      </div>
    </aside>
  );
}
