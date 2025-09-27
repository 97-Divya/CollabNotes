import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext.jsx';

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { dispatch } = useApp();
  const navigate = useNavigate();

  const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const users = getUsers();

    if (isSignup) {
      // --- SIGNUP FLOW ---
      if (!username || !password) return setError('All fields are required.');
      if (password !== confirmPassword) return setError('Passwords do not match.');
      if (users.some(u => u.username === username)) return setError('Username already exists.');

      // Save new user
      const newUser = { username, password };
      localStorage.setItem('users', JSON.stringify([...users, newUser]));

      // Switch to login mode
      setSuccessMsg('Signup successful! Please log in.');
      setIsSignup(false);
      setUsername('');
      setPassword('');
      setConfirmPassword('');
    } else {
      // --- LOGIN FLOW ---
      const existingUser = users.find(u => u.username === username && u.password === password);

      if (!existingUser) return setError('Invalid username or password.');

      const userObj = { username };

      // Save token and user info
      localStorage.setItem('token', 'mock-jwt-token');
      localStorage.setItem('user', JSON.stringify(userObj));
      dispatch({ type: 'SET_USER', payload: userObj });

      // Redirect to dashboard
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <form onSubmit={handleSubmit} className="login-form">
        <h1>CollabNotes</h1>
        <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>

        {error && <div className="error">{error}</div>}
        {successMsg && <div className="success">{successMsg}</div>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isSignup && (
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        )}

        <button type="submit">{isSignup ? 'Sign Up' : 'Login'}</button>

        <p className="toggle-auth">
          {isSignup ? 'Already have an account?' : 'New user?'}
          <button
            type="button"
            className="link-button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError('');
              setSuccessMsg('');
            }}
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </form>
    </div>
  );
}
