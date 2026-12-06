import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { jobs } from '../lib/api';
import { MapPin, Briefcase, ArrowLeft, DollarSign, Clock, Building2 } from 'lucide-react';

const jobTypes = ['full-time', 'part-time', 'contract', 'freelance', 'remote'];
const experienceLevels = ['entry', 'mid', 'senior', 'executive'];
const categories = ['Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'Administration', 'Healthcare', 'Education', 'Finance', 'Other'];

export default function PostJob() {
  const [form, setForm] = useState({
    title: '', company: '', location: '', salary_min: '', salary_max: '', salary_type: 'yearly',
    description: '', requirements: '', responsibilities: '', category: '', job_type: 'full-time', experience_level: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const token = localStorage.getItem('vk_token');
      await jobs.create(token, form);
      navigate('/employer/dashboard');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Link to="/employer/dashboard" className="inline-flex items-center gap-1.5 text-sm text-secondary-600 hover:text-secondary-800 mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to dashboard
      </Link>

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-secondary-900 mb-3">Post a job</h1>
        <p className="text-secondary-600 text-lg">Reach job seekers across every income level.</p>
      </div>

      {error && <div className="mb-8 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-100">{error}</div>}

      <form onSubmit={handleSubmit} className="card space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Job title</label>
            <div className="relative">
              <Briefcase className="input-icon" />
              <input className="input pl-10" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Company</label>
            <div className="relative">
              <Building2 className="input-icon" />
              <input className="input pl-10" required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Location</label>
            <div className="relative">
              <MapPin className="input-icon" />
              <input className="input pl-10" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Category</label>
            <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="">Select category</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Salary min</label>
            <div className="relative">
              <DollarSign className="input-icon" />
              <input className="input pl-10" type="number" value={form.salary_min} onChange={(e) => setForm({ ...form, salary_min: e.target.value })} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Salary max</label>
            <div className="relative">
              <DollarSign className="input-icon" />
              <input className="input pl-10" type="number" value={form.salary_max} onChange={(e) => setForm({ ...form, salary_max: e.target.value })} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Job type</label>
            <select className="input" value={form.job_type} onChange={(e) => setForm({ ...form, job_type: e.target.value })}>
              {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-sm font-medium text-secondary-700">Experience level</label>
            <select className="input" value={form.experience_level} onChange={(e) => setForm({ ...form, experience_level: e.target.value })}>
              <option value="">Select level</option>
              {experienceLevels.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-secondary-700">Job description</label>
          <textarea className="input" rows={5} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-secondary-700">Requirements</label>
          <textarea className="input" rows={4} required value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })}></textarea>
        </div>
        <div className="space-y-3">
          <label className="text-sm font-medium text-secondary-700">Responsibilities</label>
          <textarea className="input" rows={4} value={form.responsibilities} onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}></textarea>
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? <><Clock className="h-4 w-4 animate-spin mr-2" /> Posting&hellip;</> : 'Post Job'}
        </button>
      </form>
    </div>
  );
}
