import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, LogOut, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-600 text-white font-bold text-lg shadow-lg shadow-brand-500/30">
              VK
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Vua Kazi</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Jobs</Link>
            <Link to="/employer" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Post a Job</Link>
            {user ? (
              <>
                <Link to="/applications" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">My Applications</Link>
                {user.role === 'employer' && <Link to="/employer/dashboard" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Employer Dashboard</Link>}
                {user.role === 'admin' && <Link to="/admin" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Admin</Link>}
                <button onClick={logout} className="text-sm font-medium text-gray-600 hover:text-red-600 transition-colors">Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Sign in</Link>
                <Link to="/register" className="btn-primary">Join free</Link>
              </>
            )}
          </div>

          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6 text-gray-600" /> : <Menu className="h-6 w-6 text-gray-600" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 pb-4 space-y-2 border-t border-gray-100 pt-4">
            <Link to="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50">Jobs</Link>
            {user ? (
              <>
                <Link to="/applications" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50">My Applications</Link>
                {user.role === 'employer' && <Link to="/employer/dashboard" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50">Employer Dashboard</Link>}
                {user.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50">Admin</Link>}
                <button onClick={() => { logout(); setOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50">Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50">Sign in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl btn-primary">Join free</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
