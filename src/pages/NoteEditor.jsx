// src/pages/NoteEditor.js
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../contexts/AppContext.jsx';
import { mockApi } from '../utils/mockApi';
import './NoteEditor.css';

export default function NoteEditor() {
  const { id } = useParams();
  const { notes, dispatch } = useApp();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Personal');
  const [loading, setLoading] = useState(false);

  const isEditing = !!id;

  useEffect(() => {
    if (isEditing) {
      const note = notes.find(n => n.id === parseInt(id));
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setCategory(note.category);
      }
    }
  }, [id, notes, isEditing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    
    try {
      if (isEditing) {
        const updatedNote = await mockApi.updateNote(parseInt(id), {
          title: title.trim(),
          content: content.trim(),
          category
        });
        dispatch({ type: 'UPDATE_NOTE', payload: updatedNote });
      } else {
        const newNote = await mockApi.addNote({
          title: title.trim(),
          content: content.trim(),
          category,
          pinned: false
        });
        dispatch({ type: 'ADD_NOTE', payload: newNote });
      }
      
      navigate('/');
    } catch (error) {
      console.error('Error saving note:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="note-editor">
      <h1>{isEditing ? 'Edit Note' : 'Create New Note'}</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <textarea
            placeholder="Note Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="10"
          />
        </div>

        <div className="form-group">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Idea">Idea</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" onClick={() => navigate('/')} disabled={loading}>
            Cancel
          </button>
          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
}