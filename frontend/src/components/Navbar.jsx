import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, LogOut, Receipt } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-slate-100 py-4 px-8 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-emerald-600 flex items-center gap-2">
        <Receipt /> ExpenseTracker
      </Link>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            {/* If logged in, show Dashboard and Logout */}
            <Link to="/" className="text-slate-600 hover:text-emerald-600 flex items-center gap-2 font-medium">
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <button 
              onClick={logout}
              className="bg-slate-900 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition"
            >
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            {/* If logged out, show Login/Register */}
            <Link to="/login" className="text-slate-600 font-medium">Login</Link>
            <Link to="/register" className="bg-emerald-600 text-white px-5 py-2 rounded-xl font-medium">Get Started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;