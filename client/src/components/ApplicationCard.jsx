import { Link } from 'react-router-dom';
import { Clock, FileText, CheckCircle2, Briefcase } from 'lucide-react';

const statusStyle = {
  applied: 'bg-blue-50 text-blue-700 border-blue-100',
  reviewed: 'bg-amber-50 text-amber-700 border-amber-100',
  interview: 'bg-purple-50 text-purple-700 border-purple-100',
  hired: 'bg-secondary-800 text-secondary-700 border-secondary-700',
  rejected: 'bg-red-50 text-red-700 border-red-100',
  withdrawn: 'bg-secondary-900 text-secondary-700 border-secondary-700',
};

export default function ApplicationCard({ application }) {
  const style = statusStyle[application.status] || statusStyle.applied;
  return (
    <article className="card group border-secondary-700 hover:border-secondary-700/50">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-xl bg-secondary-800 flex items-center justify-center text-secondary-400">
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <Link to={`/jobs/${application.job_id}`} className="font-bold text-secondary-50 group-hover:text-secondary-700 transition-colors">
                {application.job?.title || 'Job Application'}
              </Link>
              <p className="text-sm text-secondary-400">{application.job?.company || ''}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-secondary-400 mt-3">
            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {new Date(application.applied_at).toLocaleDateString()}</span>
            <span className={`badge ${style}`}>{application.status}</span>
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
