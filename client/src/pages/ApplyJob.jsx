import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobs, applications } from '../lib/api';
import { Briefcase, ArrowLeft, Mail, MapPin, DollarSign, Clock, Building2 } from 'lucide-react';

export default function ApplyJob() {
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
        <Briefcase className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">Loading job&hellip;</h3>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link to={`/jobs/${id}`} className="inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to job
      </Link>

      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-bold text-gray-900">Apply for this job</h2>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5" />
            <span>{job.company}</span>
          </div>
          <span className="text-gray-300">·</span>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            <span>{job.location}</span>
          </div>
        </div>
        {message && <div className={`mb-4 p-3 rounded-xl text-sm ${message.includes('successfully') ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>{message}</div>}
        <form onSubmit={apply} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover letter</label>
            <p className="text-xs text-gray-500 mb-2">Tell the employer why you&rsquo;re a great fit for this role.</p>
            <textarea className="input" rows={6} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="I&rsquo;m excited about this role because&hellip;"></textarea>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={submitting}>
            {submitting ? <><ArrowRight className="h-4 w-4 animate-spin mr-2" /> Submitting&hellip;</> : 'Submit Application'}
          </button>
          <p className="text-xs text-gray-500">You can only apply once per job. Track your status in My Applications.</p>
        </form>
      </div>
    </div>
  );
}
