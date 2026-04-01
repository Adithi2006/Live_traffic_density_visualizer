'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/contexts/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell } from 'recharts';
import { BarChart3, TrendingUp, AlertCircle, Clock, Map as MapIcon, Calendar, Filter, Download, Activity } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const demoPeakData = [
  { hour: '06:00', volume: 450, color: '#10b981' },
  { hour: '07:00', volume: 850, color: '#eab308' },
  { hour: '08:00', volume: 1560, color: '#ef4444' },
  { hour: '09:00', volume: 1420, color: '#ef4444' },
  { hour: '10:00', volume: 980, color: '#eab308' },
];

const demoTrendData = [
  { day: 'Mon', count: 420 },
  { day: 'Tue', count: 380 },
  { day: 'Wed', count: 510 },
  { day: 'Thu', count: 480 },
  { day: 'Fri', count: 620 },
  { day: 'Sat', count: 310 },
  { day: 'Sun', count: 240 },
];

const stats = [
  { label: 'Avg Congestion', value: '42%', icon: BarChart3, color: '#00f3ff' },
  { label: 'Peak Delay', value: '18 min', icon: Clock, color: '#ef4444' },
  { label: 'Routes Opt.', value: '14.2K', icon: TrendingUp, color: '#10b981' },
  { label: 'Active Alerts', value: '12', icon: AlertCircle, color: '#eab308' },
];

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${API_URL}/traffic/analytics`);
        setData(res.data);
      } catch (err) {
        setData({
          peakHours: demoPeakData,
          weeklyTrends: demoTrendData,
          congestedRoutes: [
            { name: '4th Avenue', level: 'Heavy', delay: '+15m', col: '#ef4444' },
            { name: 'Bridge Street', level: 'Medium', delay: '+8m', col: '#eab308' },
            { name: 'East Highway', level: 'Heavy', delay: '+22m', col: '#ef4444' },
          ]
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <AuthProvider>
      <Navbar />
      <main className="min-h-screen bg-dark pt-[100px] pb-24">
        <div className="page-container space-y-12">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest">
                <Activity size={14} /> Data Intelligence
              </div>
              <h1 className="text-white">Traffic <span className="gradient-text">Analytics</span></h1>
              <p className="text-slate-500 font-bold max-w-xl">
                Comprehensive real-time insights and predictive behavior analysis for urban infrastructure.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="h-12 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest flex items-center gap-3 hover:bg-white/10 transition-all">
                <Filter size={16} /> Filters
              </button>
              <button className="h-12 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all">
                <Download size={16} /> Export Protocol
              </button>
            </div>
          </div>

          {/* Key Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="premium-card p-6 flex flex-col justify-between group">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-10 h-10 rounded-xl bg-dark border border-white/5 flex items-center justify-center transition-transform group-hover:scale-110">
                    <s.icon size={18} style={{ color: s.color }} />
                  </div>
                  <div className="text-[9px] font-black uppercase text-slate-600 tracking-widest border border-white/5 px-2 py-0.5 rounded">Active</div>
                </div>
                <div>
                   <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                   <div className="text-[9px] font-black uppercase tracking-widest text-slate-500">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="premium-card p-8 space-y-10">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-white uppercase">Peak Traffic Hours</h3>
                  <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Volumetric density per node</p>
                </div>
                <Calendar size={18} className="text-slate-600" />
              </div>
              <div className="h-[350px] w-full min-h-[350px] relative">
                <ResponsiveContainer width="99%" height={350}>
                  <BarChart data={data?.peakHours || []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                    <XAxis 
                      dataKey="hour" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#475569', fontSize: 10, fontWeight: '900' }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#475569', fontSize: 10, fontWeight: '900' }} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#050B18', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px' }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                      cursor={{ fill: '#ffffff05' }}
                    />
                    <Bar dataKey="volume" radius={[4, 4, 0, 0]}>
                      {data?.peakHours?.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={entry.color || '#00f3ff'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="premium-card p-8 space-y-10">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-white uppercase">Weekly Performance</h3>
                  <p className="text-[9px] font-black uppercase tracking-widest text-slate-500">Route computation efficiency</p>
                </div>
                <TrendingUp size={18} className="text-slate-600" />
              </div>
              <div className="h-[350px] w-full min-h-[350px] relative">
                <ResponsiveContainer width="99%" height={350}>
                  <AreaChart data={data?.weeklyTrends || []} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9d00ff" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#9d00ff" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#475569', fontSize: 10, fontWeight: '900' }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#475569', fontSize: 10, fontWeight: '900' }} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#050B18', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px' }}
                      itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="count" stroke="#9d00ff" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom Row - Corridors */}
          <div className="premium-card p-8 space-y-8">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <MapIcon size={20} className="text-cyan-400" />
                </div>
                <h3 className="text-white uppercase">Critical Congestion Analysis</h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data?.congestedRoutes?.map((route: any, i: number) => (
                  <div key={i} className="p-5 rounded-2xl bg-white/3 border border-white/5 group hover:border-cyan-500/20 transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Node ID: {i+1}02-X</span>
                      <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest bg-dark border border-white/5"
                        style={{ color: route.col }}>{route.level} Impact</span>
                    </div>
                    <div className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors uppercase tracking-tight">{route.name}</div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                       <div className="flex items-center gap-2 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                          <Clock size={12} /> Delay Delta
                       </div>
                       <div className="text-sm font-black text-white" style={{ color: route.col }}>{route.delay}</div>
                    </div>
                  </div>
                ))}
             </div>
          </div>

        </div>
      </main>
    </AuthProvider>
  );
}
