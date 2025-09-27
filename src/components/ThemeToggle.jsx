// src/components/ThemeToggle.js
import { useApp } from '../contexts/AppContext.jsx';
export default function ThemeToggle() {
  const { theme, dispatch } = useApp();

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch({ type: 'SET_THEME', payload: newTheme });
  };

  return (
    <div className="theme-toggle">
      <label>
        <span>Theme: </span>
        <button onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </label>
    </div>
  );
}