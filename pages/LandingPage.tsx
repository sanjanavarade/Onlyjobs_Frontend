
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, ArrowRight, BadgeCheck, TrendingUp, Calendar,
  Star, Users, Building2, Sparkles, Quote, CheckCircle, Briefcase, DollarSign,
} from 'lucide-react';

const FEATURED_JOBS = [
  { company: 'Slack', role: 'Graphics Designer', salary: '$250–$300/week', location: 'New York, USA', type: 'Full Time' },
  { company: 'Amazon', role: 'Product Sales Specialist', salary: '$250–$300/week', location: 'New York, USA', type: 'Full Time' },
  { company: 'Intel', role: 'Finance Manager', salary: '$250–$300/week', location: 'New York, USA', type: 'Full Time' },
  { company: 'Stripe', role: 'Marketing Manager', salary: '$250–$300/week', location: 'Remote', type: 'Full Time' },
  { company: 'Airbnb', role: 'General Accountant', salary: '$250–$300/week', location: 'New York, USA', type: 'Full Time' },
  { company: 'Bemis', role: 'Backend Engineer', salary: '$250–$300/week', location: 'Dublin, IE', type: 'Full Time' },
];

const STEPS = [
  { n: '1', title: 'Register Account', desc: 'Create your profile in minutes and tell us about the role you are looking for.' },
  { n: '2', title: 'Find Your Job', desc: 'Search thousands of verified openings and get matched by our AI engine.' },
  { n: '3', title: 'Get Referred', desc: 'Request a referral from a real employee and skip straight to the top of the pile.' },
];

const STATS = [
  { icon: <Building2 size={22} />, value: '10k+', label: 'Companies' },
  { icon: <Briefcase size={22} />, value: '50k+', label: 'Open Roles' },
  { icon: <Users size={22} />, value: '100k+', label: 'Referrers' },
  { icon: <TrendingUp size={22} />, value: '40%', label: 'Conversion' },
];

const TESTIMONIALS = [
  { name: 'John Cina', role: 'CEO, Slack', initials: 'JC', quote: 'The referral network changed how we hire. Verified candidates reach us in days, not weeks, and the AI match scores are remarkably accurate.' },
  { name: 'Maria Lopez', role: 'Engineer, Stripe', initials: 'ML', quote: 'I was referred within a week of signing up. Skipping the cold-application black hole made all the difference in landing my role.' },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    if (location.trim()) params.set('loc', location.trim());
    const qs = params.toString();
    navigate(qs ? `/jobs?${qs}` : '/jobs');
  };

  return (
    <div className="w-full">
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-mint-100 via-mint-50 to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950" />
        <div className="absolute -z-10 -top-24 -left-24 w-96 h-96 bg-brand-200/50 dark:bg-brand-500/10 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 pt-16 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — copy + search */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/70 dark:bg-slate-800/70 border border-brand-100 dark:border-slate-700 text-brand-700 dark:text-brand-300 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles size={14} />
              10,000+ referrals completed
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 dark:text-white leading-[1.1] mb-6">
              Find a Job With <br className="hidden md:block" />
              Your <span className="text-brand-500">Interests</span> and <span className="text-brand-500">Abilities</span>
            </h1>

            <p className="text-lg text-slate-500 dark:text-gray-400 mb-8 max-w-lg">
              Skip the line and connect with verified employees. Referrals convert at 40% vs. 2% for cold applications — ONLY JOBS gets you noticed.
            </p>

            {/* Functional search → /jobs */}
            <form onSubmit={handleSearch} className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-brand-900/5 border border-brand-100 dark:border-slate-800 p-2 flex flex-col sm:flex-row gap-2 max-w-xl">
              <label className="flex items-center gap-2 flex-1 px-3">
                <Search size={18} className="text-slate-400 shrink-0" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  maxLength={80}
                  placeholder="Job title or keyword"
                  aria-label="Job title or keyword"
                  className="w-full py-2.5 bg-transparent outline-none text-slate-700 dark:text-white placeholder:text-slate-400"
                />
              </label>
              <div className="hidden sm:block w-px bg-slate-100 dark:bg-slate-800" />
              <label className="flex items-center gap-2 flex-1 px-3">
                <MapPin size={18} className="text-slate-400 shrink-0" />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  maxLength={80}
                  placeholder="District, City"
                  aria-label="Location"
                  className="w-full py-2.5 bg-transparent outline-none text-slate-700 dark:text-white placeholder:text-slate-400"
                />
              </label>
              <button type="submit" className="px-7 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-md shadow-brand-500/25">
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <Link to="/login" className="px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-500/25 hover:-translate-y-0.5">
                Get Started
              </Link>
              <Link to="/jobs" className="inline-flex items-center gap-2 px-2 font-semibold text-slate-700 dark:text-gray-200 hover:text-brand-600 transition-colors">
                Browse all jobs <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right — illustration */}
          <div className="relative mx-auto w-full max-w-lg lg:pl-6">
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
              <div className="w-[80%] h-[80%] bg-gradient-to-br from-brand-200 to-brand-400 dark:from-brand-600 dark:to-brand-800 rounded-full blur-2xl opacity-50" />
            </div>

            {/* Candidate match card */}
            <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-brand-900/10 border border-brand-100 dark:border-slate-800 p-6 max-w-sm mx-auto">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-500 text-white flex items-center justify-center font-bold text-lg">AR</div>
                <div className="flex-1">
                  <div className="font-bold text-slate-800 dark:text-white">Aisha Raman</div>
                  <div className="text-sm text-slate-500">Senior Frontend Engineer</div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full text-xs font-semibold">
                  <BadgeCheck size={12} /> Referred
                </span>
              </div>

              <div className="mt-5 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">AI Match Score</span>
                  <span className="font-bold text-brand-600 dark:text-brand-400">92%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full w-[92%] bg-gradient-to-r from-brand-400 to-brand-500 rounded-full" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {['React', 'TypeScript', 'Node'].map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-brand-50 dark:bg-slate-800 text-brand-700 dark:text-brand-300 text-xs font-semibold">{s}</span>
                ))}
              </div>

              <button className="mt-5 w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm rounded-xl transition-colors">
                View Referral
              </button>
            </div>

            {/* Floating chips */}
            <div className="absolute -top-4 -left-2 sm:-left-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-brand-100 dark:border-slate-800 px-4 py-3 hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center"><TrendingUp size={18} /></div>
              <div>
                <div className="text-[11px] text-slate-400">Conversion</div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">40% Referral</div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-1 sm:-right-4 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-brand-100 dark:border-slate-800 px-4 py-3 hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center"><Calendar size={18} /></div>
              <div>
                <div className="text-[11px] text-slate-400">Interview</div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">Fri, 10:00 AM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted by */}
        <div className="max-w-6xl mx-auto px-4 pb-14">
          <p className="text-center text-sm text-slate-400 font-medium mb-6">Trusted by candidates hired at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
            {['Slack', 'Amazon', 'Kellogg’s', 'Bemis', 'Deribit', 'Intel'].map((c) => (
              <span key={c} className="text-xl font-bold text-slate-400/80 dark:text-slate-600 tracking-tight">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== How it Work ===== */}
      <section className="py-20 bg-white dark:bg-slate-900/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white mb-4">
              How it <span className="text-brand-500">Work</span>
            </h2>
            <p className="text-slate-500 max-w-md mx-auto">Follow these simple steps and we'll help you find a job easily.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {STEPS.map((step) => (
              <div key={step.n} className="relative bg-mint-50 dark:bg-slate-800/50 rounded-3xl p-8 border border-brand-100 dark:border-slate-800 hover:-translate-y-1 transition-transform">
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Step</span>
                  <span className="text-5xl font-extrabold text-brand-500">{step.n}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{step.title}</h3>
                <p className="text-slate-500 dark:text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured jobs ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white mb-3">
                Find the Job That <span className="text-brand-500">Fits Your Life</span>
              </h2>
              <p className="text-slate-500 max-w-xl">Hand-picked openings from top teams — every listing is backed by a verified referrer.</p>
            </div>
            <Link to="/jobs" className="inline-flex items-center gap-2 font-semibold text-brand-600 dark:text-brand-400 hover:gap-3 transition-all whitespace-nowrap">
              Explore all jobs <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
            {FEATURED_JOBS.map((job, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl hover:shadow-brand-900/5 transition-all hover:-translate-y-1 group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-slate-800 text-brand-600 dark:text-brand-300 flex items-center justify-center font-bold">
                    {job.company.charAt(0)}
                  </div>
                  <span className="px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full text-xs font-semibold">{job.type}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-brand-600 transition-colors">{job.role}</h3>
                <p className="text-sm text-slate-400 mb-5">{job.company}</p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-500"><DollarSign size={15} className="text-brand-400" />{job.salary}</div>
                  <div className="flex items-center gap-2 text-sm text-slate-500"><MapPin size={15} className="text-brand-400" />{job.location}</div>
                </div>

                <Link to="/jobs" className="block w-full py-2.5 text-center border border-brand-200 dark:border-slate-700 text-brand-600 dark:text-brand-300 font-semibold text-sm rounded-xl hover:bg-brand-500 hover:text-white hover:border-brand-500 transition-all">
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Stats band ===== */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-brand-500 to-brand-700 rounded-3xl p-10 md:p-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-center text-white">
                <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-white/15 flex items-center justify-center">{s.icon}</div>
                <div className="text-3xl md:text-4xl font-extrabold">{s.value}</div>
                <div className="text-sm text-white/70 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white mb-3">
              What Our <span className="text-brand-500">Clients Say</span> About Us
            </h2>
            <div className="flex items-center justify-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="relative bg-white dark:bg-slate-900 border border-brand-100 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
                <Quote className="text-brand-200 dark:text-brand-800 mb-4" size={36} />
                <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed mb-6">{t.quote}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold">{t.initials}</div>
                  <div>
                    <div className="font-bold text-slate-800 dark:text-white">{t.name}</div>
                    <div className="text-sm text-slate-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto bg-mint-100 dark:bg-slate-900 rounded-3xl p-10 md:p-14 text-center border border-brand-100 dark:border-slate-800">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white mb-4">Ready to get referred?</h2>
          <p className="text-slate-500 dark:text-gray-400 max-w-xl mx-auto mb-8">
            Join thousands of candidates who landed their dream role through a trusted referral. It's free to start.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-500/25 hover:-translate-y-0.5">
              Create Free Account
            </Link>
            <Link to="/jobs" className="px-8 py-4 bg-white dark:bg-slate-800 border border-brand-200 dark:border-slate-700 text-slate-700 dark:text-white font-semibold rounded-xl hover:border-brand-500 transition-all">
              Browse Jobs
            </Link>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-400 mt-6">
            <CheckCircle size={16} className="text-brand-500" /> No credit card required
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
