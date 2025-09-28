import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext.jsx';
import ThemeToggle from '../components/ThemeToggle';
import './Settings.css';

export default function Settings() {
  const { dispatch } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch({ type: 'SET_USER', payload: null });
    navigate('/login');
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all notes? This action cannot be undone.')) {
      localStorage.removeItem('notes');
      dispatch({ type: 'SET_NOTES', payload: [] });
      alert('All notes have been cleared.');
    }
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>
      
      <section className="settings-section">
        <h2>Appearance</h2>
        <ThemeToggle />
      </section>

      <section className="settings-section danger-zone">
        <h2>Danger Zone</h2>
        
        <div className="danger-item">
          <h3>Log out</h3>
          <p>You will be returned to the login screen.</p>
          <button onClick={handleLogout} className="btn-danger">Log out</button>
        </div>

        <div className="danger-item">
          <h3>Clear All Notes</h3>
          <p>Permanently delete all of your notes.</p>
          <button onClick={handleClearData} className="btn-danger">Clear Data</button>
        </div>
      </section>
    </div>
  );
}
