import { Link, useNavigate, useLocation } from "react-router-dom";
import SearchBar from "./SearchBar.jsx";
import "./Sidebar.css";
import { FaHome, FaFolder, FaCog, FaPlus, FaUserCircle } from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNewNote = () => {
    navigate("/new");
  };

  const profileName = "Hello, User";
  const profileEmail = "user@collabnotes.com";

  return (
    <aside className="sidebar">
      {/* Sidebar Header: Logo */}
      <div className="sidebar-header">
        <h2 className="app-logo">CollabNotes</h2>
      </div>

      {/* Primary Action Button */}
      <button className="add-note-btn" onClick={handleNewNote}>
        <FaPlus />
        Add New Note
      </button>

      {/* Search Bar */}
      <div className="search-wrapper">
        <SearchBar />
      </div>

      {/* Navigation Links */}
      <div className="sidebar-links-group">
        <Link
          to="/dashboard"
          className={location.pathname === "/dashboard" ? "active" : ""}
        >
          <FaHome className="link-icon" />
          <span className="link-text">Home</span>
        </Link>

        <Link
          to="/categories"
          className={location.pathname === "/categories" ? "active" : ""}
        >
          <FaFolder className="link-icon" />
          <span className="link-text">Categories</span>
        </Link>

        <Link
          to="/settings"
          className={location.pathname === "/settings" ? "active" : ""}
        >
          <FaCog className="link-icon" />
          <span className="link-text">Settings</span>
        </Link>
      </div>

      {/* Spacer to push profile card to bottom */}
      <div className="profile-footer-spacer"></div>

      {/* Profile Card */}
      <div className="profile-card">
        <FaUserCircle className="profile-avatar" />
        <div className="profile-details">
          <div className="profile-name">{profileName}</div>
          <div className="profile-email">{profileEmail}</div>
        </div>
      </div>
    </aside>
  );
}
