import { Link } from 'react-router-dom';
import { Clock, FileText, CheckCircle2 } from 'lucide-react';

const statusStyle = {
  applied: 'bg-blue-50 text-blue-700 border-blue-200',
  reviewed: 'bg-amber-50 text-amber-700 border-amber-200',
  interview: 'bg-purple-50 text-purple-700 border-purple-200',
  hired: 'bg-brand-50 text-brand-700 border-brand-200',
  rejected: 'bg-red-50 text-red-700 border-red-200',
  withdrawn: 'bg-gray-50 text-gray-700 border-gray-200',
};

export default function ApplicationCard({ application }) {
  const style = statusStyle[application.status] || statusStyle.applied;
  return (
    <article className="card">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <Link to={`/jobs/${application.job_id}`} className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
            {application.job?.title || 'Job Application'}
          </Link>
          <p className="text-gray-500 text-sm mt-1">{application.job?.company || ''}</p>
          <div className="flex items-center gap-3 text-sm text-gray-600 mt-3">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {new Date(application.applied_at).toLocaleDateString()}</span>
            <span className={`badge border ${style}`}>{application.status}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {application.cover_letter && (
            <Link to={`/applications/${application.id}`} className="btn-ghost"><FileText className="h-4 w-4 mr-1" /> View</Link>
          )}
        </div>
      </div>
    </article>
  );
}
