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
    <div className="max-w-3xl mx-auto py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400 mx-auto mb-4">
        <Building2 className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">Loading job&hellip;</h3>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to jobs
      </Link>

      <article className="card">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0 h-24 w-24 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100">
            <Building2 className="h-10 w-10" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {job.company?.verified && (
                <span className="flex items-center gap-1.5 text-xs text-brand-600 bg-brand-50 rounded-full px-2.5 py-0.5 border border-brand-100">
                  <CheckCircle2 className="h-3 w-3" /> Verified employer
                </span>
              )}
              <span className={`badge ${job.job_type === 'remote' ? 'badge-brand' : ''}`}>{job.job_type}</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">{job.title}</h1>
            <p className="text-gray-500 text-lg font-medium mb-6">{job.company}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">Location</span>
                </div>
                <p className="text-sm text-gray-600">{job.location}</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                  <DollarSign className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">Salary</span>
                </div>
                <p className="text-sm font-bold text-brand-600">
                  {(job.salary_min && job.salary_max) ? `$${job.salary_min.toLocaleString()} - $${job.salary_max.toLocaleString()}` : 'Not disclosed'}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">Experience</span>
                </div>
                <p className="text-sm text-gray-600">{job.experience_level}</p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Job description</h3>
              <div className="text-gray-600 leading-relaxed">{job.description}</div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Requirements</h3>
              <div className="text-gray-600 leading-relaxed">{job.requirements}</div>
            </div>

            {job.responsibilities && (
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Responsibilities</h3>
                <div className="text-gray-600 leading-relaxed">{job.responsibilities}</div>
              </div>
            )}
          </div>
        </div>
      </article>

      {user && user.role === 'job_seeker' && (
        <div className="mt-8 card">
          <div className="flex items-center gap-2 mb-6">
            <Briefcase className="h-5 w-5 text-brand-600" />
            <h2 className="text-lg font-bold text-gray-900">Apply for this job</h2>
          </div>
          {message && <div className={`mb-4 p-3 rounded-xl text-sm ${message.includes('successfully') ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>{message}</div>}
          <form onSubmit={apply} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cover letter</label>
              <textarea className="input" rows={5} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell the employer why you&rsquo;re a great fit for this role&hellip;"></textarea>
            </div>
            <button type="submit" className="btn-primary w-full" disabled={submitting}>{submitting ? 'Submitting&hellip;' : 'Submit Application'}</button>
            <p className="text-xs text-gray-500">You can only apply once per job.</p>
          </form>
        </div>
      )}
    </div>
  );
}
