import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobs, applications } from '../lib/api';
import { Building2, Briefcase, MapPin, DollarSign, Clock, Mail, Phone, CheckCircle2, ArrowLeft } from 'lucide-react';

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

  if (!job) return (
    <div className="max-w-3xl mx-auto py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-100 text-secondary-400 mx-auto mb-6">
        <Building2 className="h-7 w-7" />
      </div>
      <h3 className="text-xl font-bold text-secondary-900 mb-3">Loading job&hellip;</h3>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm text-secondary-600 hover:text-secondary-800 mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to jobs
      </Link>

      <article className="card">
        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-shrink-0 h-24 w-24 rounded-2xl bg-secondary-50 flex items-center justify-center text-secondary-400 border border-secondary-100">
            <Building2 className="h-10 w-10" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {job.company?.verified && (
                <span className="flex items-center gap-1.5 text-xs text-secondary-600 bg-secondary-100 rounded-full px-2.5 py-0.5 border border-secondary-100">
                  <CheckCircle2 className="h-3 w-3" /> Verified employer
                </span>
              )}
              <span className={`badge ${job.job_type === 'remote' ? 'badge-accent' : 'badge-secondary'}`}>{job.job_type}</span>
            </div>
            <h1 className="text-4xl font-bold text-secondary-900 mb-4 tracking-tight leading-tight">{job.title}</h1>
            <p className="text-secondary-500 text-lg font-medium mb-8">{job.company}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              <div className="p-5 rounded-xl bg-secondary-50 border border-secondary-100">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-secondary-400" />
                  <span className="text-sm font-medium text-secondary-900">Location</span>
                </div>
                <p className="text-sm text-secondary-600">{job.location}</p>
              </div>
              <div className="p-5 rounded-xl bg-secondary-50 border border-secondary-100">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-4 w-4 text-secondary-400" />
                  <span className="text-sm font-medium text-secondary-900">Salary</span>
                </div>
                <p className="text-sm font-bold text-secondary-600">
                  {(job.salary_min && job.salary_max) ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}` : 'Not disclosed'}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-secondary-50 border border-secondary-100">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-secondary-400" />
                  <span className="text-sm font-medium text-secondary-900">Experience</span>
                </div>
                <p className="text-sm text-secondary-600">{job.experience_level}</p>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold text-secondary-900 mb-4">Job description</h3>
              <div className="text-secondary-600 leading-relaxed">{job.description}</div>
            </div>

            <div className="mb-10">
              <h3 className="text-xl font-bold text-secondary-900 mb-4">Requirements</h3>
              <div className="text-secondary-600 leading-relaxed">{job.requirements}</div>
            </div>

            {job.responsibilities && (
              <div className="mb-10">
                <h3 className="text-xl font-bold text-secondary-900 mb-4">Responsibilities</h3>
                <div className="text-secondary-600 leading-relaxed">{job.responsibilities}</div>
              </div>
            )}
          </div>
        </div>
      </article>

      {user && user.role === 'job_seeker' && (
        <div className="mt-12 card">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="h-5 w-5 text-secondary-600" />
            <h2 className="text-xl font-bold text-secondary-900">Apply for this job</h2>
          </div>
          {message && <div className={`mb-6 p-4 rounded-xl text-sm ${message.includes('successfully') ? 'bg-secondary-100 text-secondary-700 border border-secondary-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>{message}</div>}
          <form onSubmit={apply} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-2">Cover letter</label>
              <textarea className="input" rows={6} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell the employer why you&rsquo;re a great fit for this role&hellip;"></textarea>
            </div>
            <button type="submit" className="btn-primary w-full" disabled={submitting}>{submitting ? 'Submitting&hellip;' : 'Submit Application'}</button>
            <p className="text-xs text-secondary-500">You can only apply once per job.</p>
          </form>
        </div>
      )}
    </div>
  );
}
