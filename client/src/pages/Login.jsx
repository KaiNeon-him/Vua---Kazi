import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../lib/api';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await auth.login(email, password);
      login(data);
      navigate(data.user.role === 'admin' ? '/admin' : data.user.role === 'employer' ? '/employer/dashboard' : '/');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-10">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary-800 to-secondary-900 text-white font-bold text-2xl mx-auto mb-5 shadow-lg shadow-secondary-800/20">
            VK
          </div>
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">Welcome back</h2>
          <p className="text-secondary-600">Sign in to your Vua Kazi account</p>
        </div>
        {error && <div className="mb-8 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-100">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary-700">Email address</label>
            <div className="relative">
              <Mail className="input-icon" />
              <input className="input pl-10" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary-700">Password</label>
            <div className="relative">
              <Lock className="input-icon" />
              <input className="input pl-10" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? <><ArrowRight className="h-4 w-4 animate-spin mr-2" /> Signing in&hellip;</> : 'Sign in'}
          </button>
        </form>
        <p className="mt-10 text-center text-sm text-secondary-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-secondary-600 font-medium hover:underline">Create one</Link>
        </p>
        <div className="mt-8 pt-8 border-t border-secondary-200 text-center text-xs text-secondary-400">
          Demo: seeker@vua-kazi.dev / employer@vua-kazi.dev / admin@vua-kazi.dev (password: password123)
        </div>
      </div>
    </div>
  );
}
