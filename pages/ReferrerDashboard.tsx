
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Users, CheckCircle, XCircle,
  ShieldCheck, BadgeCheck, Zap
} from 'lucide-react';

const ReferrerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<any[]>('/api/recruiter/applicants')
      .then(setRequests)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.put(`/api/recruiter/applications/${id}/status`, { status: newStatus });
      setRequests(prev => prev.map((r: any) => r.application_id === id ? { ...r, status: newStatus } : r));
    } catch { /* non-fatal */ }
  };

  const totalRequests = requests.length;
  const successfullyReferred = requests.filter(r => ['hired', 'interview'].includes(r.status)).length;
  const activeJobs = new Set(requests.map(r => r.job_id)).size;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <Users className="text-blue-500" />, label: "Total Requests", val: loading ? '…' : String(totalRequests) },
          { icon: <BadgeCheck className="text-green-500" />, label: "Successfully Referred", val: loading ? '…' : String(successfullyReferred) },
          { icon: <Zap className="text-purple-500" />, label: "Active Jobs", val: loading ? '…' : String(activeJobs) },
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

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="px-8 py-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold dark:text-white">Incoming Requests</h2>
          <button className="text-brand-600 text-sm font-bold hover:underline">Manage Job Posts</button>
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
    </div>
  );
};

export default ReferrerDashboard;
