import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Tasks from './pages/Tasks';
import './index.css';
import { setAuthToken } from './api';

function AppContent() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  // Update token state when it changes in localStorage
  const updateToken = () => {
    setToken(localStorage.getItem('token'));
  };

  const handleLogout = () => {
    setAuthToken(null);
    setToken(null);
    navigate('/login');
  };

  if (token) setAuthToken(token);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">Task Management App</div>
        <nav>
          <Link to="/tasks">Tasks</Link>
          {token ? (
            <button className="link" onClick={handleLogout}>Logout</button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to={token ? '/tasks' : '/login'} replace />} />
          <Route path="/login" element={<Login onLogin={updateToken} />} />
          <Route path="/register" element={<Register onRegister={updateToken} />} />
          <Route path="/tasks" element={token ? <Tasks /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
