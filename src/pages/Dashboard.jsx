import { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NoteEditor from "./NoteEditor.jsx";
import "./Dashboard.css";

export default function Dashboard() {
  const [darkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkTheme) {
      root.classList.add("dark-theme");
    } else {
      root.classList.remove("dark-theme");
    }
  }, [darkTheme]);

  const toggleTheme = () => setDarkTheme(!darkTheme);

  return (
    <div className="dashboard">
      <Navbar toggleTheme={toggleTheme} isDarkTheme={darkTheme} />
      <div className="dashboard-layout">
        <Sidebar />
        <main className="dashboard-main">
          <h1 className="notes-header">All Notes</h1>
          <div className="notes-grid">
            <NoteCard title="Meeting Notes" />
            <NoteCard title="Project Plan" />
            <NoteCard title="Shopping List" />
          </div>
          <NoteEditor />
        </main>
      </div>
    </div>
  );
}
