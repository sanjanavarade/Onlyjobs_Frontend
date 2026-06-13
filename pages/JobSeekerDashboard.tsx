
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ReferralStatus } from '../types';
import { api, BASE } from '../services/api';
import {
  FileText, CheckCircle, Clock, Send, MessageSquare,
  Upload, Search, BrainCircuit, Loader2, Sparkles, User, XCircle, Mail, ShieldCheck,
  ExternalLink, AlertCircle, Gauge
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const JobSeekerDashboard: React.FC = () => {
  const { user } = useAuth();
  const initials = (user?.name ?? '')
    .split(' ')
    .map((w) => w.charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'U';
  const [activeTab, setActiveTab] = useState<'referrals' | 'profile' | 'ai-match'>('referrals');
  const [applications, setApplications] = useState<any[]>([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [matching, setMatching] = useState(false);
  const [matchResult, setMatchResult] = useState<any>(null);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [jobText, setJobText] = useState('');

  // Resume upload + deterministic ATS score
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const [resumeScore, setResumeScore] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const ALLOWED_EXT = ['.pdf', '.doc', '.docx'];
  const MAX_MB = 5;

  useEffect(() => {
    api.get<any[]>('/api/applications/my')
      .then((data) => setApplications(data ?? []))
      .catch(() => {})
      .finally(() => setLoadingApps(false));
    api.get<any>('/api/users/profile')
      .then((p) => { setResumeUrl(p?.resume_url ?? null); setResumeScore(p?.resume_score ?? null); })
      .catch(() => {});
  }, []);

  const handleResumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file later
    if (!file) return;

    // Client-side checks are for UX only — the backend enforces type/size/content.
    const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!ALLOWED_EXT.includes(ext)) { setUploadError('Please choose a PDF or DOCX file.'); return; }
    if (file.size > MAX_MB * 1024 * 1024) { setUploadError(`File must be under ${MAX_MB}MB.`); return; }

    const form = new FormData();
    form.append('resume', file);
    setUploading(true);
    setUploadError(null);
    try {
      const data = await api.upload<{ resume_url: string; resume_score: number }>('/api/users/resume', form);
      setResumeUrl(data.resume_url);
      setResumeScore(data.resume_score);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleAIMatch = async () => {
    if (!jobText.trim()) return;
    setMatching(true);
    setMatchError(null);
    try {
      const result = await api.post<{ matchPercentage: number }>('/api/users/resume/match', { jobDescription: jobText });
      setMatchResult(result);
    } catch (err) {
      setMatchResult(null);
      setMatchError(err instanceof Error ? err.message : 'Could not calculate match.');
    } finally {
      setMatching(false);
    }
  };

  const statusIcons = {
    [ReferralStatus.REQUESTED]: <Clock className="text-yellow-500" size={18} />,
    [ReferralStatus.REVIEWED]: <Search className="text-blue-500" size={18} />,
    [ReferralStatus.REFERRED]: <CheckCircle className="text-green-500" size={18} />,
    [ReferralStatus.INTERVIEW]: <MessageSquare className="text-purple-500" size={18} />,
    [ReferralStatus.HIRED]: <Sparkles className="text-brand-500" size={18} />,
    // Fix: Added XCircle icon for the REJECTED status
    [ReferralStatus.REJECTED]: <XCircle className="text-red-500" size={18} />
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 space-y-2">
          {[
            { id: 'referrals', icon: <Send size={20} />, label: 'My Referrals' },
            { id: 'profile', icon: <User size={20} />, label: 'Profile' },
            { id: 'ai-match', icon: <BrainCircuit size={20} />, label: 'AI Resume Matcher' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id 
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20" 
                  : "bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <div className="flex-grow space-y-6">
          {activeTab === 'referrals' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold dark:text-white">My Applications</h2>
                <span className="text-sm font-medium text-gray-500">{applications.length} Applications</span>
              </div>

              {loadingApps ? (
                <div className="grid gap-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 animate-pulse">
                      <div className="flex justify-between items-start mb-8">
                        <div className="space-y-2">
                          <div className="h-5 w-48 bg-slate-100 dark:bg-slate-800 rounded"></div>
                          <div className="h-4 w-32 bg-slate-100 dark:bg-slate-800 rounded"></div>
                        </div>
                        <div className="h-7 w-24 bg-slate-100 dark:bg-slate-800 rounded-full"></div>
                      </div>
                      <div className="flex justify-between">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <div key={s} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800"></div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : applications.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-brand-200 dark:border-slate-700 p-12 text-center">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
                    <FileText className="text-brand-500" size={36} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">No applications yet</h3>
                  <p className="text-slate-500 dark:text-gray-400 max-w-sm mx-auto mb-8">
                    You haven't applied to any roles yet. Browse verified openings and request a referral to get started.
                  </p>
                  <Link
                    to="/jobs"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-500/25 hover:-translate-y-0.5"
                  >
                    <Search size={18} />
                    Browse Jobs &amp; Apply
                  </Link>
                </div>
              ) : (
                <div className="grid gap-4">
                {applications.map((app) => {
                  const status = (app.status as string).charAt(0).toUpperCase() + app.status.slice(1) as ReferralStatus;
                  const stage = app.status as string;
                  // Referred lights up only when a real anonymous (ring-signed) referral exists.
                  const steps = [
                    { label: 'Applied',     done: true },
                    { label: 'Shortlisted', done: ['shortlisted', 'interview', 'hired'].includes(stage) },
                    { label: 'Referred',  done: !!app.referred },
                    { label: 'Interview', done: ['interview', 'hired'].includes(stage) },
                    { label: 'Hired',     done: stage === 'hired' },
                  ];
                  const furthest = steps.reduce((acc, s, i) => (s.done ? i : acc), 0);
                  const progressPct = (furthest / (steps.length - 1)) * 100;
                  return (
                  <div key={app.application_id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-lg font-bold dark:text-white">{app.title}</h3>
                        <p className="text-brand-600 font-medium">{app.company_name}</p>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-gray-100 dark:border-slate-700">
                        {statusIcons[status] ?? statusIcons[ReferralStatus.REQUESTED]}
                        <span className="text-sm font-bold uppercase tracking-wider dark:text-gray-300">{app.status}</span>
                      </div>
                    </div>

                    {/* Timeline: Applied → Shortlisted → Referred → Interview → Hired */}
                    <div className="relative mt-8">
                      <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 dark:bg-slate-800 -translate-y-1/2 -z-0"></div>
                      <div
                        className="absolute top-1/2 left-0 h-1 bg-brand-600 dark:bg-brand-500 -translate-y-1/2 -z-0 transition-all"
                        style={{ width: `${progressPct}%` }}
                      ></div>
                      <div className="flex justify-between relative z-10">
                        {steps.map((step, i) => (
                          <div key={i} className="flex flex-col items-center gap-2">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                              step.done ? "bg-brand-600 border-brand-600 text-white" : "bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-400"
                            }`}>
                              {step.done ? <CheckCircle size={14} /> : i + 1}
                            </div>
                            <span className={`text-[10px] font-bold uppercase whitespace-nowrap ${step.done ? "text-brand-600 dark:text-brand-400" : "text-gray-400 dark:text-gray-600"}`}>{step.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  );
                })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'ai-match' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl p-8 text-white">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <BrainCircuit size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">AI Resume Matcher</h2>
                    <p className="opacity-80">We compare your uploaded resume against a job description.</p>
                  </div>
                </div>
              </div>

              {!resumeUrl ? (
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-brand-200 dark:border-slate-700 p-10 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
                    <Upload className="text-brand-500" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Upload your resume first</h3>
                  <p className="text-slate-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
                    The matcher uses the resume saved on your profile. Add one to calculate your match score.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors"
                  >
                    <User size={18} /> Go to Profile
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-gray-300 bg-brand-50/60 dark:bg-slate-800/50 border border-brand-100 dark:border-slate-700 rounded-xl px-4 py-3">
                    <FileText size={18} className="text-brand-500 shrink-0" />
                    Using your uploaded resume on file.
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Job Description</label>
                    <textarea
                      className="w-full h-56 p-4 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none resize-none"
                      placeholder="Paste the job requirements here..."
                      value={jobText}
                      maxLength={20000}
                      onChange={(e) => setJobText(e.target.value)}
                    ></textarea>
                  </div>

                  <button
                    onClick={handleAIMatch}
                    disabled={matching || !jobText.trim()}
                    className="w-full py-4 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-3"
                  >
                    {matching ? <Loader2 className="animate-spin" /> : <Sparkles />}
                    {matching ? 'Calculating…' : 'Calculate Match Score'}
                  </button>

                  {matchError && (
                    <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                      <AlertCircle size={16} /> {matchError}
                    </div>
                  )}

                  {matchResult && (
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xl text-center">
                      <div className="flex items-center justify-center gap-2 text-brand-700 dark:text-brand-400 font-bold mb-3">
                        <Gauge size={18} /> Match Score
                      </div>
                      <div className="text-6xl font-extrabold text-brand-600 dark:text-brand-400 mb-5">
                        {matchResult.matchPercentage}<span className="text-3xl text-brand-400">%</span>
                      </div>
                      <div className="max-w-md mx-auto h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-brand-400 to-brand-500 rounded-full transition-all" style={{ width: `${matchResult.matchPercentage}%` }} />
                      </div>
                      <p className="text-sm text-gray-500 mt-4">
                        {matchResult.matchPercentage >= 70
                          ? "Strong alignment — you're a good fit for this role."
                          : matchResult.matchPercentage >= 45
                          ? 'Some alignment — tailor your resume to close the gaps.'
                          : 'Low alignment — this role may not match your resume.'}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-gray-100 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                <div className="w-24 h-24 bg-brand-500 text-white rounded-full flex items-center justify-center text-3xl font-bold shrink-0 shadow-lg shadow-brand-500/25">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white truncate">{user?.name ?? 'Your Profile'}</h2>
                  <p className="flex items-center gap-2 text-slate-500 dark:text-gray-400 mt-1 truncate">
                    <Mail size={16} className="text-brand-500 shrink-0" />
                    {user?.email ?? '—'}
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full text-xs font-semibold">
                    <ShieldCheck size={13} />
                    Job Seeker
                  </span>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="font-semibold text-slate-700 dark:text-gray-300">Profile Strength</span>
                  <span className="font-bold text-brand-600 dark:text-brand-400">65%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[65%] h-full bg-brand-500"></div>
                </div>
                <p className="text-sm text-gray-500 mt-1.5">Add a verified resume to reach 100%</p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={handleResumeChange}
              />

              <div className="grid md:grid-cols-2 gap-8">
                {/* Resume upload card */}
                {resumeUrl ? (
                  <div className="p-6 border-2 border-brand-100 dark:border-brand-900/20 bg-brand-50/40 dark:bg-brand-900/10 rounded-2xl flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                        <FileText className="text-brand-600" />
                      </div>
                      <div>
                        <h4 className="font-bold dark:text-white">Resume on file</h4>
                        <p className="text-xs text-gray-500">PDF / DOCX uploaded</p>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-auto">
                      <a
                        href={`${BASE}${resumeUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-xl transition-colors"
                      >
                        <ExternalLink size={16} /> View
                      </a>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 border border-brand-200 dark:border-slate-700 text-brand-700 dark:text-brand-300 text-sm font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
                      >
                        {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                        {uploading ? 'Uploading…' : 'Replace'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="p-6 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-2xl text-center hover:border-brand-500 transition-colors group disabled:opacity-60"
                  >
                    <div className="w-12 h-12 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-50 transition-colors">
                      {uploading ? <Loader2 className="text-brand-600 animate-spin" /> : <Upload className="text-gray-400 group-hover:text-brand-600" />}
                    </div>
                    <h4 className="font-bold mb-1 dark:text-white">{uploading ? 'Uploading…' : 'Upload Resume'}</h4>
                    <p className="text-sm text-gray-500">PDF, DOCX up to {MAX_MB}MB</p>
                  </button>
                )}

                {/* ATS score card */}
                <div className="p-6 border-2 border-brand-100 dark:border-brand-900/20 bg-brand-50/30 dark:bg-brand-900/10 rounded-2xl flex flex-col justify-center items-center text-center">
                  <div className="flex items-center gap-2 text-brand-700 dark:text-brand-400 font-bold mb-2">
                    <Gauge size={18} /> ATS Resume Score
                  </div>
                  {resumeScore != null ? (
                    <>
                      <div className="text-5xl font-extrabold text-brand-600 dark:text-brand-400">
                        {resumeScore}<span className="text-2xl text-brand-400">/100</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">Looking good — your resume is well-optimized.</p>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">Upload a resume to see your ATS score.</p>
                  )}
                </div>
              </div>

              {uploadError && (
                <div className="mt-4 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                  <AlertCircle size={16} /> {uploadError}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;
