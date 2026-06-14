
import React, { useState, useEffect } from 'react';
import { api, BASE } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Users, CheckCircle, XCircle, ShieldCheck, BadgeCheck, Zap,
  Plus, Briefcase, Building2, MapPin, DollarSign, Loader2, X, Clock, AlertCircle,
  UserPlus, Lock, Fingerprint, Link2, Eye, EyeOff, FileText,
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

const EMPTY_REFER = { job_id: '', candidate_name: '', candidate_email: '', password: '' };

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

  // Anonymous referrals (ring signatures)
  const [referrals, setReferrals] = useState<any[]>([]);
  const [showRefer, setShowRefer] = useState(false);
  const [referring, setReferring] = useState(false);
  const [refError, setRefError] = useState<string | null>(null);
  const [refResult, setRefResult] = useState<any>(null);
  const [refForm, setRefForm] = useState({ ...EMPTY_REFER });
  const [showRefPassword, setShowRefPassword] = useState(false);

  const refreshJobs = () => api.get<any[]>('/api/recruiter/jobs').then(setMyJobs).catch(() => {});
  const refreshReferrals = () => api.get<any[]>('/api/referrals').then(setReferrals).catch(() => {});

  useEffect(() => {
    api.get<any[]>('/api/recruiter/applicants').then(setRequests).catch(() => {}).finally(() => setLoading(false));
    api.get<any>('/api/recruiter/me').then(setCompany).catch(() => {});
    refreshJobs();
    refreshReferrals();
  }, [user]);

  const hasCompany = !!company?.company_id;
  const setField = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const setRefField = (k: string, v: string) => setRefForm((f) => ({ ...f, [k]: v }));

  // Auto-fill the referral form from an applicant the recruiter already has.
  const handlePickApplicant = (applicationId: string) => {
    const r = requests.find((x: any) => x.application_id === applicationId);
    if (!r) return;
    setRefForm((f) => ({
      ...f,
      candidate_name: r.name ?? '',
      candidate_email: r.email ?? '',
      job_id: r.job_id ?? f.job_id,
    }));
  };

  const handleRefer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refForm.job_id) { setRefError('Select a job to refer for.'); return; }
    if (!refForm.candidate_name.trim() || !refForm.candidate_email.trim()) {
      setRefError('Candidate name and email are required.'); return;
    }
    if (refForm.password.length < 8) { setRefError('Enter your account password to sign anonymously.'); return; }
    setReferring(true); setRefError(null); setRefResult(null);
    try {
      const res = await api.post<any>('/api/referrals', {
        job_id: refForm.job_id,
        candidate_name: refForm.candidate_name.trim(),
        candidate_email: refForm.candidate_email.trim(),
        password: refForm.password,
      });
      setRefResult(res);
      setRefForm({ ...EMPTY_REFER });
      refreshReferrals();
    } catch (err) {
      setRefError(err instanceof Error ? err.message : 'Could not submit referral.');
    } finally {
      setReferring(false);
    }
  };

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
    if (!form.company_name.trim()) {
      setFormError('Company name is required.');
      return;
    }
    setPosting(true);
    setFormError(null);
    try {
      const skills = form.skills.split(',').map((s) => s.trim()).filter(Boolean);
      await api.post('/api/jobs', {
        title: form.title.trim(),
        description: form.description.trim(),
        salary: form.salary.trim(),
        location: form.location.trim(),
        job_type: form.job_type,
        skills,
        company_name: form.company_name.trim(),
        website: form.website.trim() || undefined,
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
  const successfullyReferred = requests.filter(r => r.status === 'shortlisted').length;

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
        <div className="flex gap-3">
          <button
            onClick={() => { setRefError(null); setRefResult(null); setShowRefer(true); }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-slate-900 border border-brand-200 dark:border-slate-700 text-brand-700 dark:text-brand-300 font-semibold rounded-xl transition-all hover:border-brand-500"
          >
            <Fingerprint size={18} /> Refer Candidate
          </button>
          <button
            onClick={() => { setFormError(null); setShowForm(true); }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-md shadow-brand-500/25 hover:-translate-y-0.5"
          >
            <Plus size={18} /> Post a Job
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[
          { icon: <Users className="text-blue-500" />, label: "Total Requests", val: loading ? '…' : String(totalRequests) },
          { icon: <BadgeCheck className="text-green-500" />, label: "Successfully Referred", val: loading ? '…' : String(successfullyReferred) },
          { icon: <Zap className="text-purple-500" />, label: "Active Jobs", val: String(myJobs.length) }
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
                  <th className="px-8 py-4">Resume</th>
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
                    <td className="px-8 py-6">
                      {req.resume_url ? (
                        <a
                          href={`${BASE}${req.resume_url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View résumé"
                          className="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-700 dark:text-brand-400 text-sm font-semibold transition-colors"
                        >
                          <FileText size={18} /> View
                        </a>
                      ) : (
                        <span className="text-xs text-gray-400" title="No résumé uploaded">—</span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-sm text-gray-500">
                      {new Date(req.applied_at).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        req.status === 'applied'      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400' :
                        req.status === 'shortlisted'  ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'  :
                        req.status === 'hired'        ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'  :
                        'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {req.status === 'shortlisted' ? (
                          <>
                            <CheckCircle size={14} />
                            Shortlisted
                          </>
                        ) : (
                          req.status
                        )}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      {req.status === 'applied' ? (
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
                      ) : (
                        <div className="flex justify-end">
                          {req.status === 'shortlisted' && (
                            <span className="text-xs font-semibold text-green-600 dark:text-green-400">✓ Shortlisted</span>
                          )}
                          {req.status === 'rejected' && (
                            <span className="text-xs font-semibold text-red-600 dark:text-red-400">✗ Rejected</span>
                          )}
                          {req.status === 'hired' && (
                            <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">✓ Hired</span>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Anonymous Referrals */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm mt-8">
        <div className="px-8 py-6 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
              <Fingerprint size={20} className="text-brand-500" /> Anonymous Referrals
            </h2>
            <p className="text-xs text-slate-500 mt-1">Ring-signed by a verified employee — the signer's identity is hidden, even from you.</p>
          </div>
          <button onClick={() => { setRefError(null); setRefResult(null); setShowRefer(true); }} className="text-brand-600 text-sm font-bold hover:underline">+ Refer</button>
        </div>
        {referrals.length === 0 ? (
          <div className="px-8 py-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
              <ShieldCheck className="text-brand-500" size={26} />
            </div>
            <p className="text-gray-500">No anonymous referrals yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-slate-800">
            {referrals.map((r: any) => (
              <div key={r.referral_id} className="px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold dark:text-white truncate">{r.candidate_name}</h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      <ShieldCheck size={11} /> Verified employee
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 truncate">{r.candidate_email} · for {r.title}</div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0" title={r.blockchain_tx}>
                  <Link2 size={14} className="text-brand-400" />
                  <span className="font-mono">{String(r.blockchain_tx).slice(0, 18)}…</span>
                </div>
              </div>
            ))}
          </div>
        )}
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
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Company</div>
                <input
                  value={form.company_name} maxLength={255}
                  onChange={(e) => setField('company_name', e.target.value)}
                  placeholder="Company name *"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Website</div>
                <input
                  value={form.website} maxLength={255}
                  onChange={(e) => setField('website', e.target.value)}
                  placeholder="Website (optional)"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>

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

      {/* Refer Candidate (anonymous) modal */}
      {showRefer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" onClick={() => !referring && setShowRefer(false)}>
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
              <h3 className="text-lg font-bold dark:text-white flex items-center gap-2"><Fingerprint size={20} className="text-brand-500" /> Refer a Candidate</h3>
              <button onClick={() => setShowRefer(false)} className="p-1.5 text-gray-400 hover:text-slate-700 dark:hover:text-white rounded-lg" aria-label="Close">
                <X size={20} />
              </button>
            </div>

            {refResult ? (
              <div className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
                  <ShieldCheck className="text-brand-500" size={30} />
                </div>
                <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Referral submitted anonymously</h4>
                <p className="text-sm text-slate-500 mb-4">
                  {refResult.anonymous
                    ? `Signed within a ring of ${refResult.ring_size} employees — no one can tell it was you.`
                    : `Signed, but the ring currently has only ${refResult.ring_size} employee — anonymity kicks in once more colleagues refer.`}
                </p>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-6">
                  <Link2 size={14} className="text-brand-400" />
                  <span className="font-mono break-all">{refResult.blockchain_tx}</span>
                  {refResult.simulated && <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">simulated chain</span>}
                </div>
                <button onClick={() => setShowRefer(false)} className="px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors">Done</button>
              </div>
            ) : (
              <form onSubmit={handleRefer} className="p-6 space-y-4">
                <div className="flex items-start gap-2 text-xs text-slate-600 dark:text-gray-300 bg-brand-50/60 dark:bg-slate-800/50 border border-brand-100 dark:border-slate-700 rounded-xl px-4 py-3">
                  <ShieldCheck size={16} className="text-brand-500 shrink-0 mt-0.5" />
                  Your referral is signed with a ring signature: the company can verify a real employee vouched for this candidate, but never learns which one.
                </div>

                {requests.length > 0 && (
                  <select
                    onChange={(e) => handlePickApplicant(e.target.value)}
                    defaultValue=""
                    className="w-full px-4 py-2.5 rounded-xl border border-dashed border-brand-200 dark:border-slate-700 bg-brand-50/40 dark:bg-slate-800/40 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                  >
                    <option value="">Auto-fill from an applicant (optional)…</option>
                    {requests.map((r: any) => (
                      <option key={r.application_id} value={r.application_id}>{r.name} — {r.title}</option>
                    ))}
                  </select>
                )}

                <select
                  value={refForm.job_id}
                  onChange={(e) => setRefField('job_id', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                >
                  <option value="">Select a job to refer for…</option>
                  {myJobs.map((j: any) => <option key={j.job_id} value={j.job_id}>{j.title}</option>)}
                </select>

                <div className="relative">
                  <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    value={refForm.candidate_name} maxLength={120}
                    onChange={(e) => setRefField('candidate_name', e.target.value)}
                    placeholder="Candidate full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>
                <input
                  type="email"
                  value={refForm.candidate_email} maxLength={254}
                  onChange={(e) => setRefField('candidate_email', e.target.value)}
                  placeholder="Candidate email"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type={showRefPassword ? 'text' : 'password'}
                    value={refForm.password}
                    onChange={(e) => setRefField('password', e.target.value)}
                    placeholder="Your account password (to sign)"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRefPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-600 transition-colors"
                    aria-label={showRefPassword ? 'Hide password' : 'Show password'}
                  >
                    {showRefPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">Your password derives your signing key in the moment and is never stored.</p>

                {refError && (
                  <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                    <AlertCircle size={16} /> {refError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={referring}
                  className="w-full py-3 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  {referring ? <Loader2 size={18} className="animate-spin" /> : <Fingerprint size={18} />}
                  {referring ? 'Signing…' : 'Submit Anonymous Referral'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default ReferrerDashboard;
