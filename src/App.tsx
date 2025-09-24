// src/App.tsx

import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import './App.css';
import StudentDetailPage from './pages/StudentDetailPage';

function App() {
  const [token, setToken] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleLoginSuccess = (newToken: string) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    navigate('/'); // Redirect to dashboard after login
  };
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };
  
  return (
    <div className="App">
      <h1>Kindergarten Management System</h1>
      {token && <button onClick={handleLogout}>Logout</button>}
      <hr />

      <Routes>
        <Route
          path="/login"
          element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/"
          element={token ? <DashboardPage /> : <LoginPage onLoginSuccess={handleLoginSuccess} />}
        />
        {/* 2. Add the new route for student details */}
        <Route
          path="/students/:id"
          element={token ? <StudentDetailPage /> : <LoginPage onLoginSuccess={handleLoginSuccess} />}
        />
      </Routes>
    </div>
  );
}

export default App;