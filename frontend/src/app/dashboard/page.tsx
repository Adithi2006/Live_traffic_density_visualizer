'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { BarChart3, Clock, Navigation, User, ShieldCheck, RefreshCw, ChevronRight, Activity, Calendar, ArrowRight } from 'lucide-react';
import axios from 'axios';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const trafficColor: Record<string, string> = {
  Low: '#10b981',
  Medium: '#eab308',
  Heavy: '#ef4444',
};

function DashboardInner() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      router.push('/auth');
      return;
    }
    fetchHistory();
  }, [token]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/traffic/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setHistory(res.data);
    } catch (err) {
      console.error('Failed to fetch operational history:', err);
      // Fallback for visualization if API is unreachable
      setHistory([
        { _id: '1', startLocation: 'North Corridor', destination: 'Central Hub', distance: '12.4 km', duration: '28 min', trafficLevel: 'Heavy', searchDate: new Date().toISOString() },
        { _id: '2', startLocation: 'West Sector', destination: 'East Terminal', distance: '8.2 km', duration: '15 min', trafficLevel: 'Low', searchDate: new Date().toISOString() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { label: 'Network Operations', value: history.length, icon: Navigation, col: '#00f3ff' },
    { label: 'Critical Friction', value: history.filter(h => h.trafficLevel === 'Heavy').length, icon: Activity, col: '#ef4444' },
    { label: 'Compute Latency', value: '4.2ms', icon: Clock, col: '#a855f7' },
    { label: 'Protocol Sync', value: 'Active', icon: ShieldCheck, col: '#10b981' },
  ];

  return (
    <main className="min-h-screen bg-dark pt-[100px] pb-24">
      <div className="page-container space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest">
               Command Center
            </div>
            <h1 className="text-white">Network <span className="gradient-text">Dashboard</span></h1>
            <p className="text-slate-500 font-bold max-w-xl">
              Welcome back, <span className="text-white">{user?.name}</span>. Secure urban monitoring is initialized for {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}.
            </p>
          </div>

          <div className="flex items-center gap-4">
             <button onClick={fetchHistory} className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all">
               <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
             </button>
             <button onClick={logout} className="h-12 px-6 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-500/20 transition-all">
               Terminate Session
             </button>
          </div>
        </div>

        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="premium-card p-8 flex flex-col items-center text-center space-y-6">
             <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-1 border border-white/10">
                <div className="w-full h-full rounded-xl bg-dark flex items-center justify-center text-slate-700">
                   <User size={32} />
                </div>
             </div>
             <div className="space-y-1">
                <h3 className="text-white uppercase text-lg">{user?.name}</h3>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{user?.email}</p>
             </div>
             <div className="w-full pt-6 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest">
                   <span className="text-slate-600">Access Level</span>
                   <span className="text-cyan-400">Tactical Elite</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                   <div className="w-2/3 h-full bg-gradient-to-r from-cyan-500 to-purple-500 shadow-[0_0_8px_#00f3ff]" />
                </div>
             </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {stats.map((s, i) => (
                <div key={s.label} className="premium-card p-6 flex flex-col justify-between group h-full">
                   <div className="w-10 h-10 rounded-xl bg-dark border border-white/5 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                      <s.icon size={18} style={{ color: s.col }} />
                   </div>
                   <div>
                      <div className="text-2xl font-black text-white mb-1 uppercase tracking-tight">{s.value}</div>
                      <div className="text-[9px] font-black uppercase tracking-widest text-slate-600">{s.label}</div>
                   </div>
                </div>
             ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 premium-card p-8 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                      <Activity size={20} className="text-cyan-400" />
                   </div>
                   <h3 className="text-white uppercase">Operational History</h3>
                </div>
                <Link href="/map" className="text-[10px] font-black uppercase text-cyan-400 tracking-widest hover:text-white transition-colors flex items-center gap-2">New Node <ChevronRight size={14} /></Link>
              </div>

              {loading ? (
                <div className="py-20 flex flex-col items-center justify-center gap-4">
                   <div className="w-8 h-8 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
                   <p className="text-[9px] font-black uppercase tracking-widest text-slate-600">Syncing Intelligence</p>
                </div>
              ) : (
                <div className="space-y-3">
                   {history.map((h, i) => {
                     const col = trafficColor[h.trafficLevel] || '#1e293b';
                     return (
                        <div key={h._id} className="flex items-center gap-6 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-cyan-500/20 transition-all group">
                           <div className="w-10 h-10 rounded-lg bg-dark flex items-center justify-center shrink-0 border border-white/5">
                              <Navigation size={18} style={{ color: col }} />
                           </div>
                           <div className="flex-1 min-w-0 space-y-1">
                              <div className="text-xs font-black text-white uppercase tracking-tight flex items-center gap-3">
                                 {h.startLocation} 
                                 <ArrowRight size={12} className="text-slate-700" /> 
                                 {h.destination}
                              </div>
                              <div className="text-[9px] font-black uppercase tracking-widest text-slate-500">
                                 {h.distance} · {h.duration} · {new Date(h.searchDate).toLocaleDateString()}
                              </div>
                           </div>
                           <div className="shrink-0 text-right space-y-1">
                              <div className="text-[9px] font-black uppercase tracking-widest" style={{ color: col }}>{h.trafficLevel} Friction</div>
                              <div className="text-[8px] font-black uppercase text-slate-700">Protocol {h._id.slice(-4)}</div>
                           </div>
                        </div>
                     );
                   })}
                </div>
              )}
           </div>

           <div className="space-y-8">
              <div className="premium-card p-8 space-y-8">
                 <div className="flex items-center gap-4">
                    <Calendar size={20} className="text-purple-400" />
                    <h3 className="text-white uppercase">System Forecast</h3>
                 </div>
                 <div className="space-y-6">
                    {[
                      { l: 'PM Surge (T+24h)', v: 'Critical Density', c: '#ef4444' },
                      { l: 'Node-4 Correlation', v: 'Nominal Flow', c: '#10b981' },
                    ].map(item => (
                       <div key={item.l} className="space-y-2">
                          <div className="text-[9px] font-black uppercase tracking-widest text-slate-600">{item.l}</div>
                          <div className="flex items-center gap-2">
                             <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.c }} />
                             <div className="text-xs font-black text-white uppercase tracking-tight">{item.v}</div>
                          </div>
                       </div>
                    ))}
                 </div>
                 <Link href="/analytics" className="h-12 w-full flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all">
                    Access Intel Engine
                 </Link>
              </div>

              <div className="premium-card p-8 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/20 space-y-6 shadow-2xl shadow-cyan-500/10 relative overflow-hidden">
                 <Navigation size={120} className="absolute -right-8 -bottom-8 opacity-5 -rotate-12" />
                 <h3 className="text-white uppercase">Deploy Algorithm</h3>
                 <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase tracking-widest">
                   Initialize a new pathfinding mission to find the optimal corridor in milliseconds.
                 </p>
                 <Link href="/map" className="h-12 w-full flex items-center justify-center rounded-xl bg-cyan-500 text-white font-black text-[10px] uppercase tracking-widest shadow-lg shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all">
                    Dispatch Agent
                 </Link>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <AuthProvider>
      <Navbar />
      <DashboardInner />
    </AuthProvider>
  );
}
