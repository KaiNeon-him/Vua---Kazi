import { useEffect, useState } from 'react';
import { admin } from '../lib/api';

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
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-xl bg-white border border-gray-200">
          <div className="text-xs text-gray-500 uppercase font-semibold">Users</div>
          <div className="text-2xl font-bold text-gray-900">{stats.users || 0}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-gray-200">
          <div className="text-xs text-gray-500 uppercase font-semibold">Job seekers</div>
          <div className="text-2xl font-bold text-gray-900">{stats.job_seekers || 0}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-gray-200">
          <div className="text-xs text-gray-500 uppercase font-semibold">Employers</div>
          <div className="text-2xl font-bold text-gray-900">{stats.employers || 0}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-gray-200">
          <div className="text-xs text-gray-500 uppercase font-semibold">Jobs</div>
          <div className="text-2xl font-bold text-gray-900">{stats.jobs || 0}</div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-2 text-gray-500 font-semibold">Name</th>
                  <th className="pb-2 text-gray-500 font-semibold">Email</th>
                  <th className="pb-2 text-gray-500 font-semibold">Role</th>
                  <th className="pb-2 text-gray-500 font-semibold">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-b border-gray-100">
                    <td className="py-3 text-gray-900">{u.name}</td>
                    <td className="py-3 text-gray-600">{u.email}</td>
                    <td className="py-3">
                      <span className={`badge border ${u.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-200' : u.role === 'employer' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>{u.role}</span>
                    </td>
                    <td className="py-3 text-gray-600">{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Jobs</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-2 text-gray-500 font-semibold">Title</th>
                  <th className="pb-2 text-gray-500 font-semibold">Company</th>
                  <th className="pb-2 text-gray-500 font-semibold">Status</th>
                  <th className="pb-2 text-gray-500 font-semibold">Posted</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(j => (
                  <tr key={j.id} className="border-b border-gray-100">
                    <td className="py-3 text-gray-900">{j.title}</td>
                    <td className="py-3 text-gray-600">{j.company}</td>
                    <td className="py-3">
                      <span className={`badge border ${j.status === 'active' ? 'bg-brand-50 text-brand-700 border-brand-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>{j.status}</span>
                    </td>
                    <td className="py-3 text-gray-600">{new Date(j.created_at).toLocaleDateString()}</td>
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
