import { useApp } from "../contexts/AppContext.jsx";
import './ThemeToggle.css';

export default function ThemeToggle() {
  const { theme, dispatch } = useApp();

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    dispatch({ type: "SET_THEME", payload: newTheme });
  };

  return (
    <button
      className={`theme-toggle ${theme}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      tabIndex={0}
    >
      <div className="toggle-track">
        <div className="toggle-thumb">
          {theme === "light" ? "🌙" : "🌞"}
        </div>
      </div>
    </button>
  );
}
