import { useEffect, useState } from 'react';
import { admin } from '../lib/api';
import { User, Building2, Briefcase, ShieldCheck } from 'lucide-react';

const statCards = [
  { label: 'Users', icon: User, valueKey: 'users', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Job seekers', icon: User, valueKey: 'job_seekers', color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Employers', icon: Building2, valueKey: 'employers', color: 'text-purple-600', bg: 'bg-purple-50' },
  { label: 'Jobs', icon: Briefcase, valueKey: 'jobs', color: 'text-secondary-600', bg: 'bg-secondary-100' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([admin.stats(null), admin.users(null), admin.jobs(null)]).then(([s, u, j]) => {
      setStats(s.stats);
      setUsers(u.users);
      setJobs(j.jobs);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-secondary-900 mb-2">Admin Dashboard</h1>
        <p className="text-secondary-600">Platform overview and management</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        {statCards.map((card) => (
          <div key={card.label} className="p-6 rounded-2xl bg-white border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.bg} ${card.color}`}>
                <card.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-secondary-400 uppercase tracking-wider">{card.label}</span>
            </div>
            <div className="text-3xl font-bold text-secondary-900">{stats[card.valueKey] || 0}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-secondary-900">Users</h2>
            <ShieldCheck className="h-5 w-5 text-secondary-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200">
                  <th className="pb-4 text-secondary-500 font-semibold">Name</th>
                  <th className="pb-4 text-secondary-500 font-semibold">Email</th>
                  <th className="pb-4 text-secondary-500 font-semibold">Role</th>
                  <th className="pb-4 text-secondary-500 font-semibold">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b border-secondary-50 hover:bg-secondary-50 transition-colors">
                    <td className="py-4 text-secondary-900">{u.name}</td>
                    <td className="py-4 text-secondary-600">{u.email}</td>
                    <td className="py-4">
                      <span className={`badge border ${u.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-100' : u.role === 'employer' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-secondary-50 text-secondary-700 border-secondary-100'}`}>{u.role}</span>
                    </td>
                    <td className="py-4 text-secondary-600">{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-secondary-900">Jobs</h2>
            <Building2 className="h-5 w-5 text-secondary-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200">
                  <th className="pb-4 text-secondary-500 font-semibold">Title</th>
                  <th className="pb-4 text-secondary-500 font-semibold">Company</th>
                  <th className="pb-4 text-secondary-500 font-semibold">Status</th>
                  <th className="pb-4 text-secondary-500 font-semibold">Posted</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(j => (
                  <tr key={j.id} className="border-b border-secondary-50 hover:bg-secondary-50 transition-colors">
                    <td className="py-4 text-secondary-900">{j.title}</td>
                    <td className="py-4 text-secondary-600">{j.company}</td>
                    <td className="py-4">
                      <span className={`badge border ${j.status === 'active' ? 'badge-accent' : 'bg-secondary-50 text-secondary-700 border-secondary-100'}`}>{j.status}</span>
                    </td>
                    <td className="py-4 text-secondary-600">{new Date(j.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
