import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NoteEditor from "./NoteEditor.jsx";
import "./Dashboard.css";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="dashboard">
      {/* Top Navbar */}
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="dashboard-layout">
        <Sidebar isOpen={sidebarOpen} />

        <main className="dashboard-main">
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
