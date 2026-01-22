
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Zap, Search, Send, TrendingUp, Star } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-400 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full text-xs font-bold mb-8 animate-bounce uppercase tracking-wider">
            <Star size={14} />
            <span>Over 10,000+ Referrals Successfully Completed</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            Get <span className="text-brand-600">Referred.</span><br />
            Get <span className="text-brand-600">Hired.</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            Traditional job applications have a 2% conversion rate. Referrals have a 40% conversion rate. Skip the line and connect with verified employees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/jobs" className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-brand-600/20 transform hover:-translate-y-1">
              Browse Jobs
            </Link>
            <Link to="/login" className="px-8 py-4 bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700 hover:border-brand-600 dark:hover:border-brand-500 font-bold rounded-xl transition-all dark:text-white transform hover:-translate-y-1">
              Become a Referrer
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 dark:text-white">How it Works</h2>
            <div className="w-20 h-1.5 bg-brand-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Search className="text-brand-600" size={40} />, title: "Find Your Role", desc: "Search through thousands of verified job postings from top tech companies." },
              { icon: <Zap className="text-brand-600" size={40} />, title: "AI Match & Request", desc: "Use our AI matching engine to verify your resume and request a referral from an actual employee." },
              { icon: <CheckCircle className="text-brand-600" size={40} />, title: "Fast-Track Interview", desc: "Once referred, your application goes to the top of the pile, getting you noticed instantly." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 bg-brand-50 dark:bg-brand-900/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Identity */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-brand-600 rounded-3xl p-10 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Shield size={200} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Identity Verification via Blockchain</h2>
              <p className="text-lg text-brand-100 mb-8">
                We use secure wallet integration to verify the identity of both referrers and job seekers. Trust is the foundation of our network. No more fake profiles.
              </p>
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">100%</span>
                  <span className="text-sm opacity-80">Verified Referrers</span>
                </div>
                <div className="w-px h-10 bg-white/20"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold">Secure</span>
                  <span className="text-sm opacity-80">Data Storage</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/3">
              <div className="p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded-full"></div>
                  <div>
                    <div className="h-4 w-24 bg-white/40 rounded"></div>
                    <div className="h-3 w-16 bg-white/20 rounded mt-2"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 w-full bg-white/20 rounded"></div>
                  <div className="h-2 w-5/6 bg-white/20 rounded"></div>
                  <div className="h-8 w-full bg-white/40 rounded-lg mt-4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
