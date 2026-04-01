'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/contexts/AuthContext';
import { MapPin, Clock, ArrowRight, RotateCcw, Truck, Bike, Car, Filter, Save, Activity, AlertCircle, CheckCircle2, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const trafficColor: Record<string, string> = {
  Low: '#10b981',
  Medium: '#eab308',
  Heavy: '#ef4444',
};

const vehicles = [
  { id: 'car', icon: Car, label: 'Standard' },
  { id: 'bike', icon: Bike, label: 'Rapid' },
  { id: 'truck', icon: Truck, label: 'Heavy' },
];

type Route = {
  id: number;
  label: string;
  distance: string;
  time: string;
  traffic: string;
  via: string;
  icon: string;
  confidence: string;
};

type RouteResult = {
  origin: string;
  destination: string;
  routes: Route[];
  source: 'osrm' | 'estimate' | 'google' | 'tomtom';
  baseDistance: string;
  baseDuration: string;
};

export default function RoutePage() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [vehicle, setVehicle] = useState('car');
  const [searched, setSearched] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<number | null>(null);
  const [recentSearches, setRecentSearches] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('recent_traffic_searches');
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  const saveSearch = (entry: any) => {
    const updated = [entry, ...recentSearches.filter(s => s.id !== entry.id)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recent_traffic_searches', JSON.stringify(updated));
  };

  const calculateDistance = async (start: string, end: string) => {
    setIsAnalyzing(true);
    setRouteError(null);
    setRouteResult(null);
    try {
      const res = await fetch(`${API_URL}/route/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin: start, destination: end }),
      });
      const data = await res.json();

      if (!res.ok) {
        setRouteError(data.error || 'Route calculation failed.');
        return;
      }

      setRouteResult(data);
      setSearched(true);
      setSelectedRoute(1);
      saveSearch({
        id: Date.now(),
        origin: start,
        destination: end,
        distance: data.baseDistance,
        time: data.baseDuration,
        date: new Date().toLocaleDateString(),
      });
    } catch (err) {
      setRouteError('Network error — make sure the backend server is running.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) return;
    calculateDistance(origin, destination);
  };

  const reloadRoute = (s: any) => {
    setOrigin(s.origin);
    setDestination(s.destination);
    calculateDistance(s.origin, s.destination);
  };

  const handleReset = () => {
    setSearched(false);
    setOrigin('');
    setDestination('');
    setRouteResult(null);
    setRouteError(null);
    setSelectedRoute(null);
  };

  const routes = routeResult?.routes || [];

  return (
    <AuthProvider>
      <Navbar />
      <main className="min-h-screen bg-dark pt-[100px] pb-24">
        <div className="page-container max-w-4xl space-y-12">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest">
              <Activity size={14} /> Intelligence Pipeline
            </div>
            <h1 className="text-white">Route <span className="gradient-text">Planner</span></h1>
            <p className="text-slate-500 font-bold max-w-xl mx-auto">
              Real driving distances powered by OpenStreetMap routing — accurate to within meters.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="premium-card p-10 space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">Origin</label>
                  <input
                    required
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g. New York, USA"
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white text-sm font-bold placeholder-slate-700 focus:outline-none focus:border-cyan-500/40 transition-all shadow-inner"
                  />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black tracking-widest text-slate-500 uppercase">Destination</label>
                  <input
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Boston, USA"
                    className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 text-white text-sm font-bold placeholder-slate-700 focus:outline-none focus:border-cyan-500/40 transition-all shadow-inner"
                  />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-6 border-t border-white/5">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Transport:</span>
                <div className="flex p-1 rounded-xl bg-white/5 border border-white/5">
                  {vehicles.map(({ id, icon: Icon, label }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setVehicle(id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-black transition-all ${
                        vehicle === id
                          ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                          : 'text-slate-500 hover:text-white'
                      }`}
                    >
                      <Icon size={14} /> {label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className="w-full md:w-auto h-14 px-10 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Computing Route...
                  </>
                ) : (
                  <>
                    <Navigation size={18} /> Calculate Route
                  </>
                )}
              </button>
            </div>
          </motion.form>

          {/* Error Banner */}
          <AnimatePresence>
            {routeError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="premium-card p-5 border-red-500/30 bg-red-500/5 flex items-center gap-4"
              >
                <AlertCircle size={20} className="text-red-400 shrink-0" />
                <p className="text-sm font-bold text-red-400">{routeError}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Recent Searches */}
          {recentSearches.length > 0 && !searched && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="flex items-center gap-4">
                <Clock size={18} className="text-slate-500" />
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Recent Searches</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentSearches.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => reloadRoute(s)}
                    className="premium-card p-4 text-left hover:border-cyan-500/40 group overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-3 text-[10px] font-black uppercase tracking-widest text-slate-600">
                      <span>{s.date}</span>
                      <RotateCcw size={12} className="group-hover:rotate-180 transition-transform duration-500" />
                    </div>
                    <div className="text-sm font-bold text-white truncate mb-1">
                      {s.origin} → {s.destination}
                    </div>
                    <div className="text-[10px] font-black uppercase text-cyan-400">
                      {s.distance} • {s.time}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Results */}
          <AnimatePresence>
            {searched && routeResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Summary Bar */}
                <div className="flex items-center justify-between px-2 flex-wrap gap-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                      Route from <span className="text-cyan-400">{routeResult.origin}</span> to <span className="text-white">{routeResult.destination}</span>
                    </p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">
                      Optimal: {routeResult.baseDistance} · {routeResult.baseDuration}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {routeResult.source === 'tomtom' ? (
                      <>
                        <CheckCircle2 size={12} className="text-cyan-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400">TomTom Precise Route</span>
                      </>
                    ) : routeResult.source === 'google' ? (
                      <>
                        <CheckCircle2 size={12} className="text-cyan-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400">Google Maps Data</span>
                      </>
                    ) : routeResult.source === 'osrm' ? (
                      <>
                        <CheckCircle2 size={12} className="text-emerald-400" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">OSRM Route Data</span>
                      </>
                    ) : (
                      <>
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-yellow-400">Estimated Distance</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Route Cards */}
                <div className="grid grid-cols-1 gap-4">
                  {routes.map((r, i) => {
                    const color = trafficColor[r.traffic];
                    const isSelected = selectedRoute === r.id;
                    return (
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={r.id}
                        onClick={() => setSelectedRoute(r.id)}
                        className={`text-left rounded-2xl p-6 lg:p-8 transition-all relative overflow-hidden group border ${
                          isSelected
                            ? 'bg-cyan-500/5 border-cyan-500/40 ring-1 ring-cyan-500/20'
                            : 'bg-white/3 border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-dark/60 border border-white/5 flex items-center justify-center text-3xl shadow-2xl group-hover:scale-110 transition-transform">
                              {r.icon}
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-3">
                                <h3 className="text-white uppercase">{r.label}</h3>
                                <span className="text-[9px] font-black uppercase text-slate-500 bg-white/5 px-2 py-0.5 rounded tracking-widest border border-white/5">
                                  CONF: {r.confidence}
                                </span>
                              </div>
                              <div className="text-xs font-bold text-slate-500 tracking-tight">{r.via}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-8 justify-between md:justify-end border-t md:border-t-0 border-white/5 pt-6 md:pt-0">
                            <div className="text-center">
                              <div className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-1">Distance</div>
                              <div className="text-lg font-black text-white">{r.distance}</div>
                            </div>
                            <div className="text-center">
                              <div className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-1">ETA</div>
                              <div className="text-lg font-black text-white flex items-center gap-2 justify-center">
                                <Clock size={16} className="text-cyan-400" /> {r.time}
                              </div>
                            </div>
                            <div className="text-right min-w-[100px]">
                              <div className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-1">Traffic</div>
                              <div className="text-[12px] font-black uppercase tracking-widest" style={{ color }}>{r.traffic}</div>
                            </div>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="absolute top-0 right-0 w-1.5 h-full bg-gradient-to-b from-cyan-500 to-purple-500" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                  <button
                    onClick={handleReset}
                    className="h-14 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={16} /> New Search
                  </button>
                  <button className="h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500/30 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-emerald-500/10">
                    <Save size={16} /> Save Route
                  </button>
                  <button className="sm:col-span-2 lg:col-span-1 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                    Start Navigation <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </AuthProvider>
  );
}
