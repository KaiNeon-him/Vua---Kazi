import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../lib/api';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'job_seeker' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await auth.register(form);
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
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">Create account</h2>
          <p className="text-secondary-600">Join Vua Kazi to find and apply for jobs</p>
        </div>
        {error && <div className="mb-8 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-100">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary-700">Full name</label>
            <div className="relative">
              <User className="input-icon" />
              <input className="input pl-10" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary-700">Email address</label>
            <div className="relative">
              <Mail className="input-icon" />
              <input className="input pl-10" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary-700">Password</label>
            <div className="relative">
              <Lock className="input-icon" />
              <input className="input pl-10" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-secondary-700">I am a</label>
            <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="job_seeker">Job seeker</option>
              <option value="employer">Employer (post jobs)</option>
            </select>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? <><ArrowRight className="h-4 w-4 animate-spin mr-2" /> Creating account&hellip;</> : 'Create account'}
          </button>
        </form>
        <p className="mt-10 text-center text-sm text-secondary-600">
          Already have an account?{' '}
          <Link to="/login" className="text-secondary-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
