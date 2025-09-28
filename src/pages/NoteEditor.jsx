import { useState, useEffect, useRef } from 'react';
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
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isEditing = !!id;
  const dropdownRef = useRef();

  const categories = ['Work', 'Personal', 'Idea', 'Other'];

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

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    <div className="note-editor-page">
      <div className="note-editor-container">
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

          <div className="form-group" ref={dropdownRef}>
            <div
              className={`custom-select ${dropdownOpen ? 'open' : ''}`}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(prev => !prev)}
              >
                {category}
                <span className="arrow">▼</span>
              </button>
              <ul>
                {categories.map(cat => (
                  <li
                    key={cat}
                    onClick={() => {
                      setCategory(cat);
                      setDropdownOpen(false); // close on click
                    }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </form>
      </div>

      <div className="form-actions-outside">
        <button
          type="button"
          className="cancel"
          onClick={() => navigate('/')}
          disabled={loading}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="save"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Saving…' : 'Save'}
        </button>
      </div>
    </div>
  );
}
