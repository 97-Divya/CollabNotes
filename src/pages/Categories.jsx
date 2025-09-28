import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext.jsx';
import './Categories.css';

export default function Categories() {
  const { notes } = useApp();

  const categories = ['Work', 'Personal', 'Idea', 'Other'];
  const categoryCounts = categories.map(category => ({
    name: category,
    count: notes.filter(note => note.category === category).length
  }));

  return (
    <div className="categories-page">
      <h1>Categories</h1>
      
      <div className="categories-list">
        {categoryCounts.map(({ name, count }) => (
          <Link 
            key={name} 
            to={`/categories/${name}`} 
            className="category-item"
          >
            <span className="category-name">{name}</span>
            <span className="category-count">({count})</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
