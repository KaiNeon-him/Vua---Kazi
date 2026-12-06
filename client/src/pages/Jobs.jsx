import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { jobs } from '../lib/api';
import JobCard from '../components/JobCard';
import { Search, MapPin as MapPinIcon, Grid, List, Briefcase } from 'lucide-react';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobsList, setJobsList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');

  const params = {
    q: searchParams.get('q') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
    job_type: searchParams.get('job_type') || '',
    experience_level: searchParams.get('experience_level') || '',
    salary_min: searchParams.get('salary_min') || '',
    salary_max: searchParams.get('salary_max') || '',
    remote: searchParams.get('remote') || '',
    page: searchParams.get('page') || '1',
    limit: '20',
  };

  useEffect(() => {
    loadJobs();
  }, [JSON.stringify(params)]);

  async function loadJobs() {
    setLoading(true);
    try {
      const clean = {};
      for (const [k, v] of Object.entries(params)) if (v !== '' && v !== null) clean[k] = v;
      const data = await jobs.list(clean);
      setJobsList(data.jobs);
      setTotal(data.total);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    try {
      const data = await jobs.categories();
      setCategories(data.categories);
    } catch (e) { console.error(e); }
  }

  useEffect(() => { loadCategories(); }, []);

  const jobTypes = ['full-time', 'part-time', 'contract', 'freelance', 'remote'];
  const experienceLevels = ['entry', 'mid', 'senior', 'executive'];

  function setParam(k, v) {
    const np = new URLSearchParams(searchParams);
    if (v === '') np.delete(k); else np.set(k, v);
    setSearchParams(np);
  }

  if (loading) return (
    <div className="container-wide section">
      <div className="flex flex-col items-center justify-center py-24">
        <div className="flex h-10 w-10 rounded-full border-2 border-secondary-600 border-t-transparent animate-spin mb-6"></div>
        <p className="text-secondary-500 text-lg">Loading jobs&hellip;</p>
      </div>
    </div>
  );

  return (
    <div className="container-wide">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-secondary-900 mb-3">Find a job</h1>
          <p className="text-secondary-600 text-lg">{total.toLocaleString()} opportunities across every industry and income level.</p>
        </div>
        <Link to="/" className="btn-ghost">Back to home</Link>
      </div>

      <div className="card mb-10">
        <form className="grid grid-cols-1 md:grid-cols-4 gap-5" onSubmit={(e) => { e.preventDefault(); loadJobs(); }}>
          <div className="col-span-1 md:col-span-2 relative">
            <Search className="input-icon" />
            <input className="input pl-10" placeholder="Job title, skills, or company" value={params.q} onChange={(e) => setParam('q', e.target.value)} />
          </div>
          <div className="relative">
            <MapPinIcon className="input-icon" />
            <input className="input pl-10" placeholder="Location or remote" value={params.location} onChange={(e) => setParam('location', e.target.value)} />
          </div>
          <select className="input" value={params.category} onChange={(e) => setParam('category', e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="input" value={params.job_type} onChange={(e) => setParam('job_type', e.target.value)}>
            <option value="">Job type</option>
            {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <div className="flex items-end">
            <button className="btn-primary w-full">Search</button>
          </div>
        </form>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <button onClick={() => setParam('remote', params.remote ? '' : 'true')} className={`px-4 py-2 rounded-xl border ${params.remote ? 'bg-secondary-800 border-secondary-600 text-white' : 'border-secondary-200 text-secondary-600 hover:bg-secondary-50'}`}>Remote only</button>
          <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')} className="px-4 py-2 rounded-xl border border-secondary-200 text-secondary-600 hover:bg-secondary-50">{view === 'grid' ? <List className="h-5 w-5 mr-2" /> : <Grid className="h-5 w-5 mr-2" />}List view</button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-secondary-900">{total.toLocaleString()} results</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-secondary-400 uppercase tracking-wider">Sort by</span>
          <select className="input w-auto text-sm border-secondary-200 focus:ring-secondary-600">
            <option>Newest first</option>
            <option>Salary: high to low</option>
            <option>Salary: low to high</option>
          </select>
        </div>
      </div>

      <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-5'}>
        {jobsList.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {jobsList.length === 0 && !loading && (
        <div className="py-24 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-100 text-secondary-400 mx-auto mb-6">
            <Briefcase className="h-7 w-7" />
          </div>
          <h3 className="text-xl font-bold text-secondary-900 mb-3">No jobs found</h3>
          <p className="text-secondary-500 max-w-sm mx-auto">Try adjusting your filters or search terms to see more results.</p>
        </div>
      )}
    </div>
  );
}