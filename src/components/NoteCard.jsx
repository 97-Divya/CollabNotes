// src/components/NoteCard.js
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext.jsx';
import { mockApi } from '../utils/mockApi';
import { formatDistanceToNow } from 'date-fns';
import './NoteCard.css';

export default function NoteCard({ note }) {
  const { dispatch } = useApp();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await mockApi.deleteNote(note.id);
        dispatch({ type: 'DELETE_NOTE', payload: note.id });
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  const handlePin = async () => {
    try {
      const updatedNote = await mockApi.updateNote(note.id, {
        pinned: !note.pinned
      });
      dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
    } catch (error) {
      console.error('Error pinning note:', error);
    }
  };

  return (
    <div className={`note-card ${note.pinned ? 'pinned' : ''}`}>
      <div className="note-header">
        <h3>{note.title}</h3>
        <div className="note-actions">
          <button onClick={handlePin} className="btn-icon">
            {note.pinned ? '📌' : '📍'}
          </button>
          <Link to={`/edit/${note.id}`} className="btn-icon">✏️</Link>
          <button onClick={handleDelete} className="btn-icon">🗑️</button>
        </div>
      </div>
      
      <p className="note-content">{note.content.substring(0, 100)}...</p>
      
      <div className="note-footer">
        <span className={`category-tag ${note.category.toLowerCase()}`}>
          {note.category}
        </span>
        <span className="timestamp">
          {formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true })}
        </span>
      </div>
    </div>
  );
}