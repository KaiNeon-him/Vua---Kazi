import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobs, applications } from '../lib/api';
import { Building2, Briefcase, MapPin, DollarSign, Clock } from 'lucide-react';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    jobs.get(Number(id)).then(({ job: j }) => setJob(j)).catch(() => setJob(null));
  }, [id]);

  async function apply(e) {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setSubmitting(true);
    try {
      await applications.create(null, { job_id: Number(id), cover_letter: coverLetter });
      setMessage('Application submitted successfully!');
      setCoverLetter('');
      setTimeout(() => navigate('/applications'), 800);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (!job) return <div className="max-w-3xl mx-auto py-20 text-center text-gray-500">Loading job&hellip;</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/" className="text-sm text-brand-600 hover:underline mb-4 inline-block">&larr; Back to jobs</Link>
      <article className="card">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0 h-20 w-20 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
            <Building2 className="h-10 w-10" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {job.company?.verified && <span className="flex items-center gap-1 text-xs text-brand-600 bg-brand-50 rounded-full px-2 py-0.5">Verified</span>}
              <span className="badge bg-gray-100 text-gray-600">{job.job_type}</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h1>
            <p className="text-gray-500 text-lg">{job.company}</p>
            <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-4">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
              <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> {(job.salary_min && job.salary_max) ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}` : 'Salary not disclosed'}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.experience_level}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Description</h3>
          <p className="text-gray-700 leading-relaxed mb-4">{job.description}</p>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
          <p className="text-gray-700 leading-relaxed mb-4">{job.requirements}</p>
          {job.responsibilities && (
            <>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Responsibilities</h3>
              <p className="text-gray-700 leading-relaxed mb-4">{job.responsibilities}</p>
            </>
          )}
        </div>
      </article>

      {user && user.role === 'job_seeker' && (
        <div className="mt-8 card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Apply for this job</h2>
          {message && <div className={`mb-4 p-3 rounded-xl text-sm ${message.includes('successfully') ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>{message}</div>}
          <form onSubmit={apply} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cover letter</label>
              <textarea className="input" rows={4} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Why are you a great fit for this role?"></textarea>
            </div>
            <button type="submit" className="btn-primary w-full" disabled={submitting}>{submitting ? 'Submitting&hellip;' : 'Submit Application'}</button>
            <p className="text-xs text-gray-500">You can only apply once per job.</p>
          </form>
        </div>
      )}
    </div>
  );
}
