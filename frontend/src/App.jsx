import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login'; // Make sure this line is here
import { useAuth } from './contexts/AuthContext';
import Dashboard from './pages/Dashboard';

// We only keep the Dashboard as a temporary placeholder for now


function App() {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-10 text-slate-900">Loading App...</div>;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4">
        <Routes>
          <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;