import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { users, jobs, applications } from '../lib/api';
import ApplicationCard from '../components/ApplicationCard';

export default function EmployerDashboard() {
  const [myJobs, setMyJobs] = useState([]);
  const [apps, setApps] = useState([]);
  const [stats, setStats] = useState({ total: 0, byStatus: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([users.myJobs(null), users.stats(null)]).then(([jobsRes, st]) => {
      setMyJobs(jobsRes.jobs);
      setStats(st);
      const jobIds = new Set(jobsRes.jobs.map(j => j.id));
      applications.list(null).then(res => {
        setApps(res.applications.filter(a => jobIds.has(a.job_id)));
      }).catch(console.error);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Employer Dashboard</h1>
        <Link to="/employer" className="btn-primary">+ Post a Job</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-white border border-gray-200">
          <div className="text-xs text-gray-500 uppercase font-semibold">Active jobs</div>
          <div className="text-2xl font-bold text-gray-900">{myJobs.filter(j => j.status === 'active').length}</div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-gray-200">
          <div className="text-xs text-gray-500 uppercase font-semibold">Applications</div>
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
        </div>
        {Object.entries(stats.byStatus).map(([status, count]) => (
          <div key={status} className="p-4 rounded-xl bg-white border border-gray-200">
            <div className="text-xs text-gray-500 uppercase font-semibold">{status}</div>
            <div className="text-2xl font-bold text-gray-900">{count}</div>
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Your jobs</h2>
        <div className="space-y-3">
          {myJobs.length ? myJobs.map(j => (
            <div key={j.id} className="card flex items-center justify-between">
              <div>
                <div className="font-bold text-gray-900">{j.title}</div>
                <div className="text-sm text-gray-500">{j.company} &middot; {j.location}</div>
              </div>
              <span className={`badge border ${j.status === 'active' ? 'bg-brand-50 text-brand-700 border-brand-200' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>{j.status}</span>
            </div>
          )) : <div className="text-gray-500 text-sm">No jobs posted yet.</div>}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-3">Recent applications</h2>
        {loading ? <div className="text-center py-10 text-gray-500">Loading&hellip;</div> : apps.length ? (
          <div className="space-y-3">{apps.map(app => <ApplicationCard key={app.id} application={app} />)}</div>
        ) : <div className="text-gray-500 text-sm">No applications yet.</div>}
      </div>
    </div>
  );
}
