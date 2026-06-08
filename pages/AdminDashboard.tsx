
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { ShieldAlert, UserPlus, TrendingUp, Briefcase, FileCheck, Search } from 'lucide-react';

const MOCK_DATA = [
  { name: 'Mon', referrals: 40 },
  { name: 'Tue', referrals: 30 },
  { name: 'Wed', referrals: 65 },
  { name: 'Thu', referrals: 45 },
  { name: 'Fri', referrals: 90 },
  { name: 'Sat', referrals: 50 },
  { name: 'Sun', referrals: 20 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold dark:text-white">Admin Console</h1>
          <p className="text-gray-500">Platform performance & management</p>
        </div>
        <button className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold rounded-lg hover:opacity-90 transition-opacity">
          Generate Report
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          { icon: <UserPlus className="text-brand-600" />, label: "New Users", val: "1,204", growth: "+12%" },
          { icon: <Briefcase className="text-orange-600" />, label: "Live Jobs", val: "458", growth: "+5%" },
          { icon: <TrendingUp className="text-green-600" />, label: "Success Rate", val: "42%", growth: "+3%" },
          { icon: <ShieldAlert className="text-red-600" />, label: "Flags", val: "12", growth: "-2%" }
        ].map((s, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">{s.icon}</div>
              <span className={`text-xs font-bold ${s.growth.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{s.growth}</span>
            </div>
            <p className="text-sm font-medium text-gray-400 mb-1">{s.label}</p>
            <p className="text-2xl font-bold dark:text-white">{s.val}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <h3 className="font-bold mb-8 dark:text-white">Weekly Referral Volume</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="referrals" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
          <h3 className="font-bold mb-8 dark:text-white">Job Approval Queue</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-700 font-bold">J</div>
                  <div>
                    <p className="font-bold text-sm dark:text-white">Product Manager Role at Microsoft</p>
                    <p className="text-xs text-gray-500">Submitted by Satya N. (Verified)</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 bg-brand-600 text-white text-xs font-bold rounded-lg">Approve</button>
                  <button className="px-4 py-1.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-xs font-bold rounded-lg dark:text-white">Review</button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 text-sm font-bold text-gray-400 hover:text-brand-600 transition-colors">View All Pending Jobs</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
