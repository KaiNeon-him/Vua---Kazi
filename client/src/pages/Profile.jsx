import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth, users } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';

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

  if (authLoading || !user) return <div className="max-w-2xl mx-auto py-20 text-center text-gray-500">Loading&hellip;</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <Link to="/" className="btn-ghost">Back to jobs</Link>
      </div>
      {message && <div className={`mb-4 p-3 rounded-xl text-sm ${message.includes('updated') ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>{message}</div>}
      <div className="card">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Account details</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Full name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input className="input pl-10" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input className="input" disabled value={user.email} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Phone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input className="input pl-10" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input className="input pl-10" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Bio</label>
            <textarea className="input" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}></textarea>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Saving&hellip;' : <><Save className="h-4 w-4 mr-2" /> Save changes</>}</button>
        </form>
      </div>

      <div className="mt-8 card">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Resumes</h2>
        <div className="space-y-3">
          {resumes.length ? resumes.map(r => (
            <div key={r.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-gray-50">
              <div>
                <div className="font-medium text-gray-900">{r.original_name || 'Resume'}</div>
                <div className="text-xs text-gray-500">{new Date(r.created_at).toLocaleDateString()}</div>
              </div>
            </div>
          )) : <div className="text-gray-500 text-sm">No resumes uploaded yet.</div>}
        </div>
      </div>
    </div>
  );
}
