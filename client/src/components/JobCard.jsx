import { Link } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Clock, Building2, CheckCircle2 } from 'lucide-react';

export default function JobCard({ job }) {
  return (
    <article className="card group border-secondary-700 hover:border-secondary-700/50 hover:-translate-y-1 transition-all duration-200">
      <div className="flex flex-col lg:flex-row gap-0">
        <div className="flex-shrink-0 h-20 w-20 rounded-2xl bg-secondary-900 flex items-center justify-center text-secondary-400 border border-secondary-700">
          <Building2 className="h-8 w-8" />
        </div>
        <div className="flex-1 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {job.company?.verified && (
              <span className="flex items-center gap-1 text-xs text-secondary-400 bg-secondary-800 rounded-full px-2 py-0.5 border border-secondary-700">
                <CheckCircle2 className="h-2.5 w-2.5" /> Verified
              </span>
            )}
            <span className={`badge ${job.job_type === 'remote' ? 'badge-accent' : 'badge-secondary'}`}>{job.job_type}</span>
          </div>
          <Link to={`/jobs/${job.id}`} className="block">
            <h3 className="text-lg font-bold text-secondary-50 mb-1 group-hover:text-secondary-700 transition-colors">{job.title}</h3>
          </Link>
          <p className="text-secondary-400 text-sm font-medium mb-4">{job.company}</p>
          <div className="flex flex-wrap gap-3 text-sm text-secondary-400 mb-6">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {job.location}</span>
            <span className="flex items-center gap-1.5"><DollarSign className="h-4 w-4" /> {(job.salary_min && job.salary_max) ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}` : 'Salary not disclosed'}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {job.experience_level}</span>
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-secondary-50">
            <Link to={`/jobs/${job.id}`} className="flex-1 btn-outline text-center">View details</Link>
            <Link to={`/apply/${job.id}`} className="btn-primary">Apply now</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
