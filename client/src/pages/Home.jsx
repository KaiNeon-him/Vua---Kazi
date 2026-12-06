import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Building2, CheckCircle2, Clock, DollarSign, Mail, MapPin, Users, Zap } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Create your profile',
    desc: 'Tell us your skills, experience, and what kind of role you&rsquo;re looking for.',
    icon: Briefcase,
  },
  {
    num: '02',
    title: 'Search & apply',
    desc: 'Browse thousands of jobs from entry-level to executive. Apply with one click.',
    icon: MapPin,
  },
  {
    num: '03',
    title: 'Get hired',
    desc: 'Track your applications and hear back from employers directly on the platform.',
    icon: CheckCircle2,
  },
];

const categories = [
  { name: 'Engineering', jobs: '1,240+', icon: Zap, color: 'bg-blue-900/20 text-blue-400 border-blue-500/30' },
  { name: 'Design', jobs: '890+', icon: Building2, color: 'bg-purple-900/20 text-purple-400 border-purple-500/30' },
  { name: 'Product', jobs: '650+', icon: Users, color: 'bg-indigo-900/20 text-indigo-400 border-indigo-500/30' },
  { name: 'Marketing', jobs: '540+', icon: DollarSign, color: 'bg-pink-900/20 text-pink-400 border-pink-500/30' },
  { name: 'Sales', jobs: '430+', icon: Mail, color: 'bg-orange-900/20 text-orange-400 border-orange-500/30' },
  { name: 'Administration', jobs: '380+', icon: Clock, color: 'bg-teal-900/20 text-teal-400 border-teal-500/30' },
];

const stats = [
  { label: 'Jobs posted', value: '10,000+' },
  { label: 'Companies hiring', value: '2,500+' },
  { label: 'Applications sent', value: '50,000+' },
  { label: 'Success rate', value: '94%' },
];

export default function Home() {
  return (
    <div className="container-wide">
      {/* Hero */}
      <section className="relative pt-24 md:pt-36 pb-20 md:pb-28 overflow-hidden">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="absolute inset-0 bg-secondary-800/40 -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-600/20 text-accent-400 text-sm font-semibold mb-10 border border-accent-600/30">
            <Building2 className="h-4 w-4" /> 10,000+ jobs available
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-secondary-50 mb-8 tracking-tight text-balance leading-tight glow-text">
            Find work that <span className="text-accent-400">pays what you&rsquo;re worth</span>
          </h1>
          <p className="text-xl text-secondary-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            From entry-level to executive, across every industry and income level. Search, apply, and get hired &mdash; all in one place.
          </p>

          {/* In-hero job search */}
          <div className="card-dark max-w-xl mx-auto px-10 py-10 shadow-2xl float">
            <form onSubmit={(e) => { e.preventDefault(); }} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <MapPin className="input-icon text-secondary-400" />
                <input className="input pl-10 text-white placeholder-secondary-400" placeholder="Job title, skills, or company" />
              </div>
              <div className="relative">
                <Building2 className="input-icon text-secondary-400" />
                <input className="input pl-10 text-white placeholder-secondary-400" placeholder="Location or remote" />
              </div>
              <div className="flex items-end">
                <button className="btn-primary w-full">Search jobs</button>
              </div>
            </form>
            <p className="mt-6 text-center text-xs text-secondary-400">
              No account required to browse. Sign in to apply and track applications.
            </p>
          </div>

          {/* Dual audience CTAs */}
          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register?role=job_seeker" className="btn-primary px-10 py-4 text-base flex items-center justify-center gap-2 float">
              <ArrowRight className="h-5 w-5" /> I&rsquo;m looking for work
            </Link>
            <Link to="/employer" className="btn-secondary px-10 py-4 text-base flex items-center justify-center gap-2 float">
              <Building2 className="h-5 w-5" /> I&rsquo;m hiring
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-secondary-700/30 bg-secondary-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-3">
                <span className="text-4xl font-bold text-accent-400">{s.value}</span>
                <span className="text-sm text-secondary-400 uppercase tracking-wider">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-secondary-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-50 mb-6">How it works</h2>
            <p className="text-lg text-secondary-400">Three simple steps to your next role.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((step) => (
              <div key={step.num} className="text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary-800 text-secondary-400 font-bold text-xl mb-6 mx-auto shadow-sm shadow-secondary-800/20">
                  {step.num}
                </div>
                <step.icon className="h-7 w-7 text-secondary-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-secondary-50 mb-3">{step.title}</h3>
                <p className="text-secondary-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-14">
            <div>
              <h2 className="text-4xl font-bold text-secondary-50 mb-4">Browse by category</h2>
              <p className="text-secondary-400">Jobs from entry-level to executive, across every industry.</p>
            </div>
            <Link to="/jobs" className="text-sm font-medium text-secondary-400 hover:text-accent-400 flex items-center gap-1">
              View all jobs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to="/jobs"
                className={`group card p-6 hover:border-accent-600/50 transition-all hover:shadow-lg`}
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${cat.color} mb-5 group-hover:scale-105 transition-transform duration-200`}>
                  <cat.icon className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-secondary-50">{cat.name}</h3>
                <p className="text-sm text-secondary-400">{cat.jobs} openings</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dual audience */}
      <section className="section bg-secondary-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <div className="card-dark p-10 md:p-16">
              <h2 className="text-3xl font-bold text-white mb-8">For job seekers</h2>
              <ul className="space-y-5 text-secondary-300">
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Search 10,000+ jobs across every income level</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">One-click apply with your profile and cover letter</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Track every application from applied to hired</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Free to use &mdash; no subscriptions, no hidden fees</span>
                </li>
              </ul>
              <Link to="/register?role=job_seeker" className="mt-10 inline-block btn-primary">Start finding work</Link>
            </div>
            <div className="card-dark p-10 md:p-16">
              <h2 className="text-3xl font-bold text-white mb-8">For employers</h2>
              <ul className="space-y-5 text-secondary-300">
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Post jobs in minutes &mdash; no credit card required</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Manage applications and update status in one dashboard</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Reach candidates from entry-level to executive</span>
                </li>
                <li className="flex items-center gap-4">
                  <CheckCircle2 className="h-6 w-6 text-secondary-400" />
                  <span className="text-lg">Verified employer badge to build candidate trust</span>
                </li>
              </ul>
              <Link to="/employer" className="mt-10 inline-block btn-outline">Post a job</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-12 md:p-20 text-center">
            <h2 className="text-4xl font-bold text-secondary-50 mb-6">Ready to find your next role?</h2>
            <p className="text-lg text-secondary-400 mb-10">Join thousands of job seekers and employers already on Vua Kazi.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register?role=job_seeker" className="btn-primary px-10 py-4 text-base">Join as job seeker</Link>
              <Link to="/employer" className="btn-outline px-10 py-4 text-base">Post a job</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-secondary-700 bg-secondary-900/80 backdrop-blur-md mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <img src="/logo.svg" className="h-10 w-10" alt="Vua Kazi logo" />
              <span className="font-bold text-xl tracking-tight text-secondary-50">Vua Kazi</span>
            </div>
            <p className="text-secondary-400 text-sm">
              Vua Kazi &middot; Job search and applications &middot; MIT License
            </p>
            <div className="flex gap-8 text-sm">
              <Link to="/" className="text-secondary-400 hover:text-accent-400 transition-colors">Terms of Service</Link>
              <Link to="/" className="text-secondary-400 hover:text-accent-400 transition-colors">EULA</Link>
              <Link to="/" className="text-secondary-400 hover:text-accent-400 transition-colors">Cookies &amp; Data</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
