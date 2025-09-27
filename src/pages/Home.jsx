import { useNavigate } from "react-router-dom";
import { useApp } from "../contexts/AppContext.jsx";
import NoteCard from "../components/NoteCard.jsx";
import "./Dashboard.css";

export default function Home() {
  const { notes, searchTerm, filteredCategory } = useApp();
  const navigate = useNavigate();

  const filteredNotes = notes.filter(note => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filteredCategory || note.category === filteredCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-page">
      <h2>
        {filteredCategory
          ? `Notes in "${filteredCategory}"`
          : searchTerm
          ? `Search results for "${searchTerm}"`
          : "All Notes"}
      </h2>

      {filteredNotes.length > 0 ? (
        <div className="notes-grid">
          {filteredNotes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No notes found.</p>
          <button className="btn-new-note" onClick={() => navigate("/new")}>
            Create your first note
          </button>
        </div>
      )}
    </div>
  );
}
