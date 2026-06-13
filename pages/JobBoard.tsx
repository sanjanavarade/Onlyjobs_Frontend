
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, Briefcase, DollarSign, BadgeCheck, ArrowRight } from 'lucide-react';
import { api } from '../services/api';

const JobBoard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') ?? '');
  const [locationTerm, setLocationTerm] = useState(searchParams.get('loc') ?? '');
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Debounced server-side search: waits 400ms after the last keystroke, then
  // queries the backend with the search + location filters.
  useEffect(() => {
    const handle = setTimeout(() => {
      const params = new URLSearchParams();
      if (searchTerm.trim()) params.set('search', searchTerm.trim());
      if (locationTerm.trim()) params.set('location', locationTerm.trim());
      const qs = params.toString();
      setLoading(true);
      api.get<any[]>(`/api/jobs${qs ? `?${qs}` : ''}`)
        .then((data) => setJobs(data ?? []))
        .catch(() => setJobs([]))
        .finally(() => setLoading(false));
    }, 400);
    return () => clearTimeout(handle);
  }, [searchTerm, locationTerm]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-extrabold mb-8 dark:text-white">Explore Open Roles</h1>
        
        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none border border-gray-100 dark:border-slate-800">
          <div className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by title, company, or keyword"
              value={searchTerm}
              maxLength={80}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-none bg-slate-50 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all outline-none"
            />
          </div>
          <div className="relative md:w-64">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Location"
              value={locationTerm}
              maxLength={80}
              onChange={(e) => setLocationTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-none bg-slate-50 dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-brand-500 transition-all outline-none"
            />
          </div>
        </div>
      </div>

      {loading && jobs.length === 0 ? (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 animate-pulse">
              <div className="flex justify-between items-start mb-6">
                <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
                <div className="h-6 w-24 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
              </div>
              <div className="h-6 w-3/4 bg-slate-100 dark:bg-slate-800 rounded mb-3"></div>
              <div className="h-4 w-1/2 bg-slate-100 dark:bg-slate-800 rounded mb-8"></div>
              <div className="h-10 w-full bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
            </div>
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="py-20 text-center">
          <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search size={32} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-bold dark:text-white">No jobs found</h3>
          <p className="text-gray-500 mt-2">
            {searchTerm || locationTerm ? 'Try adjusting your filters or search keywords' : 'No approved jobs are live yet — check back soon.'}
          </p>
        </div>
      ) : (
      <div className={`grid lg:grid-cols-3 md:grid-cols-2 gap-8 transition-opacity ${loading ? 'opacity-60' : ''}`}>
        {jobs.map((job) => (
          <div key={job.job_id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center font-bold text-gray-500 overflow-hidden">
                <img src={`https://picsum.photos/seed/${job.company_name}/100/100`} alt={job.company_name} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                <BadgeCheck size={14} />
                <span>Verified Referral</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-2 dark:text-white group-hover:text-brand-600 transition-colors line-clamp-1">{job.title}</h3>
            <p className="text-brand-600 font-bold mb-4">{job.company_name}</p>

            <div className="grid grid-cols-2 gap-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={16} />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Briefcase size={16} />
                <span>{job.job_type}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 col-span-2">
                <DollarSign size={16} />
                <span>{job.salary}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {(job.skills ?? []).slice(0, 3).map((skill: string) => (
                <span key={skill} className="px-2.5 py-1 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-semibold">
                  {skill}
                </span>
              ))}
              {(job.skills ?? []).length > 3 && (
                <span className="px-2.5 py-1 text-slate-400 text-xs font-semibold">+{job.skills.length - 3}</span>
              )}
            </div>

            <Link
              to={`/jobs/${job.job_id}`}
              className="w-full py-3 border-2 border-slate-100 dark:border-slate-800 hover:border-brand-600 hover:text-brand-600 rounded-xl flex items-center justify-center gap-2 text-sm font-bold transition-all dark:text-white"
            >
              View Details
              <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>
      )}
    </div>
  );
};

export default JobBoard;
