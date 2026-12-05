import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { jobs } from '../lib/api';
import JobCard from '../components/JobCard';
import { Search, MapPin as MapPinIcon, Grid, List, Briefcase, DollarSign, Clock, Building2 } from 'lucide-react';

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
    <div className="container-wide section">
      <div className="flex flex-col items-center justify-center py-20">
        <div className="flex h-8 w-8 rounded-full border-2 border-brand-600 border-t-transparent animate-spin mb-4"></div>
        <p className="text-gray-500">Loading jobs&hellip;</p>
      </div>
    </div>
  );

  return (
    <div className="container-wide">
      <section className="section">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold mb-6 border border-brand-100">
            <Building2 className="h-4 w-4" /> {total.toLocaleString()} jobs available
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Find your next opportunity</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Search jobs from entry-level to executive, across every industry and income level.</p>
        </div>

        <div className="card">
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={(e) => { e.preventDefault(); loadJobs(); }}>
            <div className="relative">
              <Search className="input-icon" />
              <input className="input pl-10" placeholder="Job title, skills, or company" value={params.q} onChange={(e) => setParam('q', e.target.value)} />
            </div>
            <div className="relative">
              <MapPinIcon className="input-icon" />
              <input className="input pl-10" placeholder="Location or remote" value={params.location} onChange={(e) => setParam('location', e.target.value)} />
            </div>
            <div className="flex items-end">
              <button className="btn-primary w-full">Search jobs</button>
            </div>
          </form>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <button onClick={() => setParam('remote', params.remote ? '' : 'true')} className={`px-3 py-1.5 rounded-lg border ${params.remote ? 'bg-brand-600 border-brand-600 text-white' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>Remote only</button>
            <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')} className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50">{view === 'grid' ? <List className="h-4 w-4 mr-1" /> : <Grid className="h-4 w-4 mr-1" />}List view</button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Featured jobs</h2>
            <p className="text-sm text-gray-500">{total.toLocaleString()} results</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Sort by</span>
            <select className="input w-auto text-sm border-gray-200 focus:ring-brand-500">
              <option>Newest first</option>
              <option>Salary: high to low</option>
              <option>Salary: low to high</option>
            </select>
          </div>
        </div>

        <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {jobsList.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {jobsList.length === 0 && !loading && (
          <div className="py-20 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400 mx-auto mb-4">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-500 max-w-sm mx-auto">Try adjusting your filters or search terms to see more results.</p>
          </div>
        )}
      </section>
    </div>
  );
}
