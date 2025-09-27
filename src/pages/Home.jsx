// src/pages/Home.js
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext.jsx';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import { formatDistanceToNow } from 'date-fns';

export default function Home() {
  const { notes, searchTerm, filteredCategory, dispatch } = useApp();

  // Filter notes based on search term and category
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filteredCategory || note.category === filteredCategory;
    return matchesSearch && matchesCategory;
  });

  const pinnedNotes = filteredNotes.filter(note => note.pinned);
  const otherNotes = filteredNotes.filter(note => !note.pinned);

  const clearFilters = () => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: '' });
    dispatch({ type: 'SET_FILTERED_CATEGORY', payload: null });
  };

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Your Notes</h1>
        <SearchBar />
      </header>

      {(searchTerm || filteredCategory) && (
        <div className="filter-info">
          Showing results for: 
          {searchTerm && ` "${searchTerm}"`}
          {filteredCategory && ` Category: ${filteredCategory}`}
          <button onClick={clearFilters} className="clear-filters">Clear filters</button>
        </div>
      )}

      {pinnedNotes.length > 0 && (
        <section className="pinned-notes">
          <h2>Pinned Notes</h2>
          <div className="notes-grid">
            {pinnedNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </section>
      )}

      <section className="all-notes">
        <h2>All Notes {otherNotes.length > 0 && `(${otherNotes.length})`}</h2>
        {otherNotes.length > 0 ? (
          <div className="notes-grid">
            {otherNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <p className="no-notes">No notes found. Create your first note!</p>
        )}
      </section>

      <Link to="/new" className="fab">+</Link>
    </div>
  );
}