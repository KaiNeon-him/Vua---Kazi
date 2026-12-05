import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { jobs } from '../lib/api';
import JobCard from '../components/JobCard';
import { Search, MapPin as MapPinIcon, Grid, List } from 'lucide-react';

export default function Home() {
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
    <div className="max-w-7xl mx-auto px-4 py-12 text-center">
      <div className="flex h-6 w-6 rounded-full border-2 border-brand-600 border-t-transparent animate-spin mx-auto mb-4"></div>
      <p className="text-gray-500">Loading jobs&hellip;</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Find your next opportunity</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Search {total.toLocaleString()} jobs from entry-level to executive, across every industry and income level.</p>
      </div>

      <div className="card mb-8">
        <form className="grid grid-cols-1 md:grid-cols-4 gap-4" onSubmit={(e) => { e.preventDefault(); loadJobs(); }}>
          <div className="col-span-1 md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input className="input pl-10" placeholder="Job title, skills, or company" value={params.q} onChange={(e) => setParam('q', e.target.value)} />
          </div>
          <div className="relative">
            <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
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
          <button className="btn-primary col-span-1 md:col-span-1">Search</button>
        </form>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <button onClick={() => setParam('remote', params.remote ? '' : 'true')} className={`px-3 py-1.5 rounded-lg border ${params.remote ? 'bg-brand-600 border-brand-600 text-white' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>Remote only</button>
          <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')} className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50">{view === 'grid' ? <List className="h-4 w-4 mr-1" /> : <Grid className="h-4 w-4 mr-1" />}List view</button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">{total.toLocaleString()} results</h2>
      </div>

      <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {jobsList.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {jobsList.length === 0 && !loading && (
        <div className="text-center py-16 text-gray-500">No jobs match your search. Try adjusting your filters.</div>
      )}
    </div>
  );
}
