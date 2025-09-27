// src/components/SearchBar.js
import { useApp } from '../contexts/AppContext.jsx';
export default function SearchBar() {
  const { searchTerm, dispatch } = useApp();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => dispatch({ type: 'SET_SEARCH_TERM', payload: e.target.value })}
      />
    </div>
  );
}