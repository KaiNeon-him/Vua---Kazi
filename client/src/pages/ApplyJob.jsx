import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobs, applications } from '../lib/api';
import { Briefcase } from 'lucide-react';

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

  if (!job) return <div className="max-w-3xl mx-auto py-20 text-center text-gray-500">Loading job&hellip;</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-bold text-gray-900">Apply to {job.title}</h2>
        </div>
        <p className="text-gray-600 text-sm mb-6">{job.company} &middot; {job.location}</p>
        {message && <div className={`mb-4 p-3 rounded-xl text-sm ${message.includes('successfully') ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>{message}</div>}
        <form onSubmit={apply} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Cover letter</label>
            <textarea className="input" rows={5} value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Tell the employer why you&rsquo;re a great fit&hellip;"></textarea>
          </div>
          <button type="submit" className="btn-primary w-full" disabled={submitting}>{submitting ? 'Submitting&hellip;' : 'Submit Application'}</button>
          <p className="text-xs text-gray-500">One application per job. You can track its status in My Applications.</p>
        </form>
      </div>
    </div>
  );
}
