import { useState } from 'react';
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
  { name: 'Engineering', jobs: '1,240+', icon: Zap, color: 'bg-blue-50 text-blue-700 border-blue-100' },
  { name: 'Design', jobs: '890+', icon: Building2, color: 'bg-purple-50 text-purple-700 border-purple-100' },
  { name: 'Product', jobs: '650+', icon: Users, color: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
  { name: 'Marketing', jobs: '540+', icon: DollarSign, color: 'bg-pink-50 text-pink-700 border-pink-100' },
  { name: 'Sales', jobs: '430+', icon: Mail, color: 'bg-orange-50 text-orange-700 border-orange-100' },
  { name: 'Administration', jobs: '380+', icon: Clock, color: 'bg-teal-50 text-teal-700 border-teal-100' },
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
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-secondary-50/30 -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-50 text-accent-700 text-sm font-semibold mb-8 border border-accent-100">
            <Building2 className="h-4 w-4" /> 10,000+ jobs available
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6 tracking-tight text-balance">
            Find work that <span className="text-accent-600">pays what you&rsquo;re worth</span>
          </h1>
          <p className="text-lg text-secondary-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            From entry-level to executive, across every industry and income level. Search, apply, and get hired &mdash; all in one place.
          </p>

          {/* In-hero job search */}
          <div className="card-dark max-w-xl mx-auto px-8 py-8 shadow-2xl">
            <form onSubmit={(e) => { e.preventDefault(); }} className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <MapPin className="input-icon text-accent-600" />
                <input className="input pl-10 text-white placeholder-secondary-400" placeholder="Job title, skills, or company" />
              </div>
              <div className="relative">
                <Building2 className="input-icon text-accent-600" />
                <input className="input pl-10 text-white placeholder-secondary-400" placeholder="Location or remote" />
              </div>
              <div className="flex items-end">
                <button className="btn-primary w-full">Search jobs</button>
              </div>
            </form>
            <p className="mt-4 text-center text-xs text-secondary-400">
              No account required to browse. Sign in to apply and track applications.
            </p>
          </div>

          {/* Dual audience CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register?role=job_seeker" className="btn-primary px-8 py-3 text-base flex items-center justify-center gap-2">
              <ArrowRight className="h-5 w-5" /> I&rsquo;m looking for work
            </Link>
            <Link to="/employer" className="btn-secondary px-8 py-3 text-base flex items-center justify-center gap-2">
              <Building2 className="h-5 w-5" /> I&rsquo;m hiring
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-secondary-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <span className="text-3xl font-bold text-secondary-900">{s.value}</span>
                <span className="text-sm text-secondary-500">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-dominant-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">How it works</h2>
            <p className="text-secondary-600">Three simple steps to your next role.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-50 text-accent-600 font-bold text-lg mb-4 mx-auto shadow-sm shadow-accent-500/30">
                  {step.num}
                </div>
                <step.icon className="h-6 w-6 text-accent-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-secondary-900 mb-2">{step.title}</h3>
                <p className="text-secondary-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-2">Browse by category</h2>
              <p className="text-secondary-600">Jobs from entry-level to executive, across every industry.</p>
            </div>
            <Link to="/jobs" className="text-sm font-medium text-accent-600 hover:text-accent-700">View all jobs &rarr;</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to="/jobs"
                className={`group card p-5 hover:border-accent-200 transition-all`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${cat.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-secondary-900">{cat.name}</h3>
                <p className="text-sm text-secondary-500">{cat.jobs} openings</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dual audience */}
      <section className="section bg-secondary-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="card-dark p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">For job seekers</h2>
              <ul className="space-y-4 text-secondary-300">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Search 10,000+ jobs across every income level</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>One-click apply with your profile and cover letter</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Track every application from applied to hired</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Free to use &mdash; no subscriptions, no hidden fees</span>
                </li>
              </ul>
              <Link to="/register?role=job_seeker" className="mt-8 inline-block btn-primary">Start finding work</Link>
            </div>
            <div className="card-dark p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">For employers</h2>
              <ul className="space-y-4 text-secondary-300">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Post jobs in minutes &mdash; no credit card required</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Manage applications and update status in one dashboard</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Reach candidates from entry-level to executive</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent-500" />
                  <span>Verified employer badge to build candidate trust</span>
                </li>
              </ul>
              <Link to="/employer" className="mt-8 inline-block btn-outline">Post a job</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-10 md:p-16 text-center">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">Ready to find your next role?</h2>
            <p className="text-secondary-600 mb-8">Join thousands of job seekers and employers already on Vua Kazi.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register?role=job_seeker" className="btn-primary px-8 py-3 text-base">Join as job seeker</Link>
              <Link to="/employer" className="btn-outline px-8 py-3 text-base">Post a job</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-secondary-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" className="h-8 w-8" alt="Vua Kazi logo" />
              <span className="font-bold text-lg tracking-tight text-secondary-900">Vua Kazi</span>
            </div>
            <p className="text-secondary-500 text-sm">
              Vua Kazi &middot; Job search and applications &middot; MIT License
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/" className="text-secondary-500 hover:text-accent-600 transition-colors">Terms of Service</Link>
              <Link to="/" className="text-secondary-500 hover:text-accent-600 transition-colors">EULA</Link>
              <Link to="/" className="text-secondary-500 hover:text-accent-600 transition-colors">Cookies &amp; Data</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
