
import React, { useState, useEffect } from 'react';
import { ReferralStatus } from '../types';
import { api } from '../services/api';
import { 
  FileText, CheckCircle, Clock, Send, MessageSquare, 
  Upload, Search, BrainCircuit, Loader2, Sparkles, User, XCircle
} from 'lucide-react';
import { matchResumeToJob } from '../services/geminiService';

const JobSeekerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'referrals' | 'profile' | 'ai-match'>('referrals');
  const [applications, setApplications] = useState<any[]>([]);
  const [matching, setMatching] = useState(false);
  const [matchResult, setMatchResult] = useState<any>(null);
  const [resumeText, setResumeText] = useState('');
  const [jobText, setJobText] = useState('');

  useEffect(() => {
    api.get<any[]>('/api/applications/my').then(setApplications).catch(() => {});
  }, []);

  const handleAIMatch = async () => {
    if (!resumeText || !jobText) return;
    setMatching(true);
    const result = await matchResumeToJob(resumeText, jobText);
    setMatchResult(result);
    setMatching(false);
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

              <div className="grid gap-4">
                {applications.map((app) => {
                  const status = (app.status as string).charAt(0).toUpperCase() + app.status.slice(1) as ReferralStatus;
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

                    {/* Timeline */}
                    <div className="relative mt-8">
                      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 dark:bg-slate-800 -translate-y-1/2 -z-0"></div>
                      <div className="flex justify-between relative z-10">
                        {[ReferralStatus.REQUESTED, ReferralStatus.REVIEWED, ReferralStatus.REFERRED, ReferralStatus.INTERVIEW, ReferralStatus.HIRED].map((s, i) => {
                          const isCompleted = [ReferralStatus.REQUESTED, ReferralStatus.REVIEWED, ReferralStatus.REFERRED, ReferralStatus.INTERVIEW, ReferralStatus.HIRED].indexOf(status) >= i;
                          return (
                            <div key={s} className="flex flex-col items-center gap-2">
                              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                                isCompleted ? "bg-brand-600 border-brand-600 text-white" : "bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-400"
                              }`}>
                                {isCompleted ? <CheckCircle size={14} /> : i + 1}
                              </div>
                              <span className={`text-[10px] font-bold uppercase ${isCompleted ? "text-brand-600" : "text-gray-400"}`}>{s}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'ai-match' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-brand-600 to-blue-700 rounded-2xl p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <BrainCircuit size={32} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">AI Resume Matcher</h2>
                    <p className="opacity-80">Boost your chances of getting a referral by matching your skills</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Your Resume Content</label>
                    <textarea 
                      className="w-full h-64 p-4 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none resize-none"
                      placeholder="Paste your resume text here..."
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Job Description</label>
                    <textarea 
                      className="w-full h-64 p-4 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none resize-none"
                      placeholder="Paste the job requirements here..."
                      value={jobText}
                      onChange={(e) => setJobText(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleAIMatch}
                disabled={matching || !resumeText || !jobText}
                className="w-full py-4 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-3"
              >
                {matching ? <Loader2 className="animate-spin" /> : <Sparkles />}
                {matching ? 'Analyzing Alignment...' : 'Calculate Match Score'}
              </button>

              {matchResult && (
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xl animate-in zoom-in-95 duration-300">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold dark:text-white">Analysis Result</h3>
                    <div className="flex flex-col items-end">
                      <span className="text-4xl font-extrabold text-brand-600">{matchResult.matchPercentage}%</span>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Match Strength</span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-bold text-green-600 flex items-center gap-2">
                        <CheckCircle size={18} />
                        Key Skill Matches
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.keySkillsMatch.map((s: string) => (
                          <span key={s} className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs font-bold">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-bold text-amber-600 flex items-center gap-2">
                        <Clock size={18} />
                        Missing Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {matchResult.missingSkills.map((s: string) => (
                          <span key={s} className="px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-gray-100 dark:border-slate-800">
                    <h4 className="font-bold mb-4 dark:text-white">AI Suggestions to Improve Referral Chance</h4>
                    <ul className="space-y-2">
                      {matchResult.suggestions.map((s: string, i: number) => (
                        <li key={i} className="flex gap-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-brand-600 font-bold">•</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 bg-brand-100 dark:bg-brand-900/30 rounded-full flex items-center justify-center">
                  <User size={48} className="text-brand-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold dark:text-white">Profile Strength</h2>
                  <div className="mt-2 w-64 h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-[65%] h-full bg-brand-500"></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">65% Complete — Add a verified resume to reach 100%</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-2xl text-center hover:border-brand-500 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-50 transition-colors">
                    <Upload className="text-gray-400 group-hover:text-brand-600" />
                  </div>
                  <h4 className="font-bold mb-1 dark:text-white">Upload Resume</h4>
                  <p className="text-sm text-gray-500">PDF, DOCX up to 5MB</p>
                </div>
                <div className="p-6 border-2 border-brand-100 dark:border-brand-900/20 bg-brand-50/30 dark:bg-brand-900/10 rounded-2xl flex flex-col justify-center">
                  <h4 className="font-bold mb-1 text-brand-700 dark:text-brand-400">LinkedIn Connected</h4>
                  <p className="text-sm text-brand-600/70">Last synced 2 hours ago</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobSeekerDashboard;
