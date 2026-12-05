import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth, users } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, Save, ArrowLeft } from 'lucide-react';

export default function Profile() {
  const { user, update, loading: authLoading } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '', location: '', bio: '' });
  const [resumes, setResumes] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', phone: user.phone || '', location: user.location || '', bio: user.bio || '' });
    }
    users.resumes(null).then(r => setResumes(r.resumes)).catch(() => {});
  }, [user]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await update(null, form);
      setMessage('Profile updated.');
      setTimeout(() => setMessage(''), 2000);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || !user) return (
    <div className="max-w-2xl mx-auto py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400 mx-auto mb-4">
        <User className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">Loading profile&hellip;</h3>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Profile</h1>
          <p className="text-gray-600">Manage your account details</p>
        </div>
        <Link to="/" className="btn-ghost">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to jobs
        </Link>
      </div>
      {message && <div className={`mb-6 p-3 rounded-xl text-sm ${message.includes('updated') ? 'bg-brand-50 text-brand-700 border border-brand-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>{message}</div>}
      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <User className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-bold text-gray-900">Account details</h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Full name</label>
            <div className="relative">
              <User className="input-icon" />
              <input className="input pl-10" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email address</label>
            <div className="relative">
              <Mail className="input-icon" />
              <input className="input pl-10" disabled value={user.email} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Phone</label>
            <div className="relative">
              <Phone className="input-icon" />
              <input className="input pl-10" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Location</label>
            <div className="relative">
              <MapPin className="input-icon" />
              <input className="input pl-10" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Bio</label>
            <textarea className="input" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}></textarea>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? <><Save className="h-4 w-4 animate-spin mr-2" /> Saving&hellip;</> : <><Save className="h-4 w-4 mr-2" /> Save changes</>}
          </button>
        </form>
      </div>

      <div className="mt-8 card">
        <div className="flex items-center gap-3 mb-6">
          <Save className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-bold text-gray-900">Resumes</h2>
        </div>
        <div className="space-y-3">
          {resumes.length ? resumes.map(r => (
            <div key={r.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50 group hover:border-gray-200">
              <div>
                <div className="font-medium text-gray-900">{r.original_name || 'Resume'}</div>
                <div className="text-xs text-gray-500">{new Date(r.created_at).toLocaleDateString()}</div>
              </div>
            </div>
          )) : (
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-gray-400 mx-auto mb-3">
                <Save className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No resumes yet</h3>
              <p className="text-sm text-gray-500">Upload your resume to apply to jobs faster.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
