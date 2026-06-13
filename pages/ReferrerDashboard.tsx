
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Users, CheckCircle, XCircle, ShieldCheck, BadgeCheck, Zap,
  Plus, Briefcase, Building2, MapPin, DollarSign, Loader2, X, Clock, AlertCircle,
} from 'lucide-react';

const JOB_TYPES = [
  { value: 'full_time', label: 'Full-time' },
  { value: 'part_time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
];

const EMPTY_FORM = {
  title: '', description: '', salary: '', location: '',
  job_type: 'full_time', skills: '', company_name: '', website: '',
};

const ReferrerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [company, setCompany] = useState<any>(null);
  const [myJobs, setMyJobs] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [posting, setPosting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });

  const refreshJobs = () => api.get<any[]>('/api/recruiter/jobs').then(setMyJobs).catch(() => {});

  useEffect(() => {
    api.get<any[]>('/api/recruiter/applicants').then(setRequests).catch(() => {}).finally(() => setLoading(false));
    api.get<any>('/api/recruiter/me').then(setCompany).catch(() => {});
    refreshJobs();
  }, [user]);

  const hasCompany = !!company?.company_id;
  const setField = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.put(`/api/recruiter/applications/${id}/status`, { status: newStatus });
      setRequests(prev => prev.map((r: any) => r.application_id === id ? { ...r, status: newStatus } : r));
    } catch { /* non-fatal */ }
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setFormError('Title and description are required.');
      return;
    }
    if (!hasCompany && !form.company_name.trim()) {
      setFormError('Company name is required.');
      return;
    }
    setPosting(true);
    setFormError(null);
    try {
      // First-time recruiters create their company (the backend links it to them).
      if (!hasCompany) {
        const created = await api.post<any>('/api/companies', {
          company_name: form.company_name.trim(),
          website: form.website.trim() || undefined,
        });
        setCompany(created);
      }
      const skills = form.skills.split(',').map((s) => s.trim()).filter(Boolean);
      await api.post('/api/jobs', {
        title: form.title.trim(),
        description: form.description.trim(),
        salary: form.salary.trim(),
        location: form.location.trim(),
        job_type: form.job_type,
        skills,
      });
      setForm({ ...EMPTY_FORM });
      setShowForm(false);
      refreshJobs();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not post job.');
    } finally {
      setPosting(false);
    }
  };

  const totalRequests = requests.length;
  const successfullyReferred = requests.filter(r => ['hired', 'interview'].includes(r.status)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white">Referrer Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            {hasCompany ? `Posting as ${company.company_name}` : 'Set up your company to start posting jobs.'}
          </p>
        </div>
        <button
          onClick={() => { setFormError(null); setShowForm(true); }}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-md shadow-brand-500/25 hover:-translate-y-0.5"
        >
          <Plus size={18} /> Post a Job
        </button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <Users className="text-blue-500" />, label: "Total Requests", val: loading ? '…' : String(totalRequests) },
          { icon: <BadgeCheck className="text-green-500" />, label: "Successfully Referred", val: loading ? '…' : String(successfullyReferred) },
          { icon: <Zap className="text-purple-500" />, label: "Active Jobs", val: String(myJobs.length) },
          { icon: <ShieldCheck className="text-brand-500" />, label: "Trust Score", val: "—" }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">{stat.icon}</div>
              <span className="text-sm font-medium text-gray-500">{stat.label}</span>
            </div>
            <p className="text-3xl font-extrabold dark:text-white">{stat.val}</p>
          </div>
        ))}
      </div>

      {/* My Job Posts */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm mb-8">
        <div className="px-8 py-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold dark:text-white">My Job Posts</h2>
          <button onClick={() => { setFormError(null); setShowForm(true); }} className="text-brand-600 text-sm font-bold hover:underline">+ New Job</button>
        </div>
        {myJobs.length === 0 ? (
          <div className="px-8 py-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
              <Briefcase className="text-brand-500" size={26} />
            </div>
            <p className="text-gray-500">You haven't posted any jobs yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-slate-800">
            {myJobs.map((job: any) => (
              <div key={job.job_id} className="px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold dark:text-white">{job.title}</h3>
                    {job.approved ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        <CheckCircle size={11} /> Live
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        <Clock size={11} /> Pending approval
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
                    {job.location && <span className="flex items-center gap-1"><MapPin size={14} />{job.location}</span>}
                    {job.salary && <span className="flex items-center gap-1"><DollarSign size={14} />{job.salary}</span>}
                    <span className="capitalize">{String(job.job_type).replace('_', ' ')}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(job.skills ?? []).slice(0, 4).map((s: string) => (
                    <span key={s} className="px-2 py-1 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-medium">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Incoming Requests */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-gray-100 dark:border-slate-800">
          <h2 className="text-xl font-bold dark:text-white">Incoming Requests</h2>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-8 py-12 text-center text-gray-400">Loading…</div>
          ) : requests.length === 0 ? (
            <div className="px-8 py-12 text-center text-gray-400">No applications yet.</div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50 text-[10px] uppercase tracking-widest font-bold text-gray-400">
                <tr>
                  <th className="px-8 py-4">Candidate</th>
                  <th className="px-8 py-4">Job Role</th>
                  <th className="px-8 py-4">Requested At</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {requests.map((req: any) => (
                  <tr key={req.application_id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center font-bold text-brand-700">
                          {(req.name ?? '?').charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold dark:text-white">{req.name}</div>
                          <div className="text-xs text-gray-500">{req.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="text-sm font-medium dark:text-gray-300">{req.title}</div>
                    </td>
                    <td className="px-8 py-6 text-sm text-gray-500">
                      {new Date(req.applied_at).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        req.status === 'applied'      ? 'bg-yellow-100 text-yellow-700' :
                        req.status === 'shortlisted'  ? 'bg-green-100 text-green-700'  :
                        req.status === 'hired'        ? 'bg-brand-100 text-brand-700'  :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleStatusChange(req.application_id, 'shortlisted')}
                          className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Shortlist">
                          <CheckCircle size={18} />
                        </button>
                        <button
                          onClick={() => handleStatusChange(req.application_id, 'rejected')}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Reject">
                          <XCircle size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Post a Job modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" onClick={() => !posting && setShowForm(false)}>
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
              <h3 className="text-lg font-bold dark:text-white">Post a Job</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 text-gray-400 hover:text-slate-700 dark:hover:text-white rounded-lg" aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handlePostJob} className="p-6 space-y-4">
              {/* Company section */}
              {hasCompany ? (
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-gray-300 bg-brand-50/60 dark:bg-slate-800/50 border border-brand-100 dark:border-slate-700 rounded-xl px-4 py-3">
                  <Building2 size={18} className="text-brand-500 shrink-0" />
                  Posting under <span className="font-semibold">{company.company_name}</span>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-xl bg-brand-50/40 dark:bg-slate-800/40 border border-brand-100 dark:border-slate-700">
                  <div className="sm:col-span-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Your Company</div>
                  <input
                    value={form.company_name} maxLength={255}
                    onChange={(e) => setField('company_name', e.target.value)}
                    placeholder="Company name *"
                    className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                  <input
                    value={form.website} maxLength={255}
                    onChange={(e) => setField('website', e.target.value)}
                    placeholder="Website (optional)"
                    className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>
              )}

              <input
                value={form.title} maxLength={200}
                onChange={(e) => setField('title', e.target.value)}
                placeholder="Job title *"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <textarea
                value={form.description} maxLength={5000}
                onChange={(e) => setField('description', e.target.value)}
                placeholder="Job description *"
                className="w-full h-32 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none resize-none"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  value={form.location} maxLength={200}
                  onChange={(e) => setField('location', e.target.value)}
                  placeholder="Location (e.g. Remote, NY)"
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
                <input
                  value={form.salary} maxLength={100}
                  onChange={(e) => setField('salary', e.target.value)}
                  placeholder="Salary (e.g. $120k–$160k)"
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <select
                  value={form.job_type}
                  onChange={(e) => setField('job_type', e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  {JOB_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
                <input
                  value={form.skills} maxLength={400}
                  onChange={(e) => setField('skills', e.target.value)}
                  placeholder="Skills, comma separated"
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              {formError && (
                <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                  <AlertCircle size={16} /> {formError}
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-gray-500 bg-slate-50 dark:bg-slate-800/50 rounded-lg px-3 py-2">
                <Clock size={14} /> Your job goes live on the board immediately after posting.
              </div>

              <button
                type="submit"
                disabled={posting}
                className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                {posting ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
                {posting ? 'Posting…' : 'Post Job'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferrerDashboard;
