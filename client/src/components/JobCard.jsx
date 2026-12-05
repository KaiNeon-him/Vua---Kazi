import { Link } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Clock, Building2 } from 'lucide-react';

export default function JobCard({ job }) {
  return (
    <article className="card group">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-shrink-0 h-16 w-16 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
          <Building2 className="h-7 w-7" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {job.company?.verified && <span className="flex items-center gap-1 text-xs text-brand-600 bg-brand-50 rounded-full px-2 py-0.5"><span className="h-2 w-2 rounded-full bg-brand-600"></span> Verified</span>}
            <span className="badge bg-gray-100 text-gray-600">{job.job_type}</span>
          </div>
          <Link to={`/jobs/${job.id}`} className="block">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">{job.title}</h3>
          </Link>
          <p className="text-gray-500 text-sm mb-3">{job.company}</p>
          <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-3">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
            <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> {(job.salary_min && job.salary_max) ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}` : 'Salary not disclosed'}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.experience_level}</span>
          </div>
        </div>
        <div className="flex items-end gap-2">
          <Link to={`/jobs/${job.id}`} className="btn-outline">View</Link>
          <Link to={`/apply/${job.id}`} className="btn-primary">Apply</Link>
        </div>
      </div>
    </article>
  );
}
