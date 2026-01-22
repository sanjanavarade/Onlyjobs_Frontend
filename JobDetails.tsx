
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_JOBS } from '../constants';
import { 
  MapPin, Briefcase, Calendar, DollarSign, 
  ChevronLeft, Send, ShieldCheck, CheckCircle2, 
  Info, Share2, Bookmark
} from 'lucide-react';

const JobDetails: React.FC = () => {
  const { id } = useParams();
  const job = MOCK_JOBS.find(j => j.id === id);
  const [isRequested, setIsRequested] = useState(false);

  if (!job) return <div className="p-20 text-center">Job not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link to="/jobs" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-600 font-medium mb-8 transition-colors">
        <ChevronLeft size={20} />
        Back to Jobs
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center overflow-hidden">
                  <img src={`https://picsum.photos/seed/${job.company}/200/200`} alt={job.company} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold dark:text-white">{job.title}</h1>
                  <p className="text-brand-600 text-lg font-bold mt-1">{job.company}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-3 bg-slate-50 dark:bg-slate-800 text-gray-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                  <Bookmark size={20} />
                </button>
                <button className="p-3 bg-slate-50 dark:bg-slate-800 text-gray-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-gray-50 dark:border-slate-800 mb-8">
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Location</span>
                <p className="font-semibold flex items-center gap-2 dark:text-gray-300">
                  <MapPin size={16} className="text-brand-600" />
                  {job.location}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Experience</span>
                <p className="font-semibold flex items-center gap-2 dark:text-gray-300">
                  <Briefcase size={16} className="text-brand-600" />
                  {job.experience}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Salary</span>
                <p className="font-semibold flex items-center gap-2 dark:text-gray-300">
                  <DollarSign size={16} className="text-brand-600" />
                  {job.salary}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Type</span>
                <p className="font-semibold flex items-center gap-2 dark:text-gray-300">
                  <Calendar size={16} className="text-brand-600" />
                  {job.type}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-bold mb-4 dark:text-white">About the Role</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                  {job.description}
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-4 dark:text-white">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map(s => (
                    <span key={s} className="px-4 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium border border-gray-100 dark:border-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-gray-100 dark:border-slate-800 shadow-xl sticky top-24">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white">
                <ShieldCheck size={18} />
              </div>
              <span className="font-bold text-brand-600 uppercase tracking-tighter">Verified Referrer</span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-green-500" />
                <span className="text-sm dark:text-gray-300">Verified Employee at {job.company}</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-green-500" />
                <span className="text-sm dark:text-gray-300">Blockchain Identity Confirmed</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-green-500" />
                <span className="text-sm dark:text-gray-300">Active Referral Slot Available</span>
              </div>
            </div>

            {!isRequested ? (
              <button 
                onClick={() => setIsRequested(true)}
                className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2 group"
              >
                <span>Request Referral</span>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-2xl text-center">
                <CheckCircle2 className="mx-auto text-green-600 mb-2" />
                <p className="text-green-800 dark:text-green-400 font-bold">Request Sent!</p>
                <p className="text-xs text-green-700/60 dark:text-green-400/60">The referrer will review your profile shortly.</p>
              </div>
            )}

            <div className="mt-6 flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
              <Info size={20} className="text-brand-600 shrink-0" />
              <p className="text-xs text-gray-500 leading-normal">
                Make sure your resume is up to date in your dashboard to increase your chances of a referral.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
