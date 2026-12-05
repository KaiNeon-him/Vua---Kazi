import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { users, jobs, applications } from '../lib/api';
import ApplicationCard from '../components/ApplicationCard';
import { Briefcase, DollarSign, Clock, ArrowRight } from 'lucide-react';

const statCards = [
  { label: 'Active jobs', icon: Briefcase, color: 'text-brand-600', bg: 'bg-brand-50' },
  { label: 'Applications', icon: DollarSign, color: 'text-blue-600', bg: 'bg-blue-50' },
];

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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Employer Dashboard</h1>
          <p className="text-gray-600">Manage your job postings and applications</p>
        </div>
        <Link to="/employer" className="btn-primary">
          <ArrowRight className="h-4 w-4 mr-2" /> Post a Job
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Briefcase className="h-5 w-5" />
            </div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Active jobs</span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mt-2">{myJobs.filter(j => j.status === 'active').length}</div>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <DollarSign className="h-5 w-5" />
            </div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Applications</span>
          </div>
          <div className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</div>
        </div>
        {Object.entries(stats.byStatus).map(([status, count]) => (
          <div key={status} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-600">
                <Clock className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{status}</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mt-2">{count}</div>
          </div>
        ))}
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Your jobs</h2>
        </div>
        <div className="space-y-3">
          {myJobs.length ? myJobs.map(j => (
            <div key={j.id} className="card flex items-center justify-between group">
              <div>
                <div className="font-bold text-gray-900">{j.title}</div>
                <div className="text-sm text-gray-500">{j.company} &middot; {j.location}</div>
              </div>
              <span className={`badge border ${j.status === 'active' ? 'badge-brand' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>{j.status}</span>
            </div>
          )) : (
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 text-gray-400 mx-auto mb-3">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No jobs posted yet</h3>
              <p className="text-sm text-gray-500">Post your first job to start receiving applications.</p>
              <Link to="/employer" className="mt-4 inline-block btn-primary">Post a Job</Link>
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Recent applications</h2>
        </div>
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading&hellip;</div>
        ) : apps.length ? (
          <div className="space-y-3">{apps.map(app => <ApplicationCard key={app.id} application={app} />)}</div>
        ) : (
          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center">
            <p className="text-sm text-gray-500">No applications yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
