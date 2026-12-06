import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { applications, users } from '../lib/api';
import ApplicationCard from '../components/ApplicationCard';

export default function MyApplications() {
  const [list, setList] = useState([]);
  const [stats, setStats] = useState({ total: 0, byStatus: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([applications.list(null), users.stats(null)]).then(([apps, st]) => {
      setList(apps.applications);
      setStats(st);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-secondary-50">My Applications</h1>
        <Link to="/" className="btn-ghost">Browse jobs</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-white border border-secondary-700">
          <div className="text-xs text-secondary-400 uppercase font-semibold">Total</div>
          <div className="text-2xl font-bold text-secondary-50">{stats.total}</div>
        </div>
        {Object.entries(stats.byStatus).map(([status, count]) => (
          <div key={status} className="p-4 rounded-xl bg-white border border-secondary-700">
            <div className="text-xs text-secondary-400 uppercase font-semibold">{status}</div>
            <div className="text-2xl font-bold text-secondary-50">{count}</div>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-20 text-secondary-400">Loading&hellip;</div>
      ) : list.length === 0 ? (
        <div className="text-center py-20 text-secondary-400">You haven't applied to any jobs yet.</div>
      ) : (
        <div className="space-y-3">
          {list.map(app => <ApplicationCard key={app.id} application={app} />)}
        </div>
      )}
    </div>
  );
}
