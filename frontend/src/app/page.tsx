'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Zap, BarChart3, Shield, ChevronDown, Activity, Globe, Navigation, Map as MapIcon } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/contexts/AuthContext';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LandingPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const features = [
    { 
      title: 'Real-time Traffic', 
      desc: 'Milliseconds-latency ingestion of vehicle telemetry and density data.',
      icon: Activity,
      col: '#00f3ff'
    },
    { 
      title: 'Smart Optimization', 
      desc: 'Multi-variant pathfinding algorithms powered by edge intelligence.',
      icon: Navigation,
      col: '#9d00ff'
    },
    { 
      title: 'Traffic Analytics', 
      desc: 'Comprehensive visual modeling of peak behavior and congestion flows.',
      icon: BarChart3,
      col: '#10b981'
    },
    { 
      title: 'Historical Tracking', 
      desc: 'Secure distributed logging of tactical routing missions.',
      icon: Shield,
      col: '#ef4444'
    }
  ];

  return (
    <AuthProvider>
      <Navbar />
      <main ref={containerRef} className="bg-dark overflow-x-hidden pt-[70px]">
        
        {/* ============ HERO SECTION ============ */}
        <section className="relative min-h-[95vh] flex items-center overflow-hidden border-b border-white/5">
          {/* Background Video & Overlay */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-night-traffic-in-the-city-2189-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-dark/60 z-10" /> {/* Dark Overlay 0.6 */}
            
            {/* Ambient Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse z-20" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-700 z-20" />
          </div>

          <div className="page-container w-full relative z-30 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-black uppercase tracking-widest">
                <Activity size={14} /> Intelligence Pipeline Active
              </div>
              <div className="space-y-4">
                <h1 className="text-white">
                   Live Traffic <br />
                   <span className="gradient-text">Density Visualizer</span>
                </h1>
                <p className="text-lg text-slate-400 font-bold max-w-xl">
                   Smart traffic intelligence and real-time route optimization. Leverage machine learning to navigate urban friction with cinematic data visualization.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/map" className="w-full sm:w-auto h-14 px-10 rounded-2xl bg-gradient-to-r from-[#00f3ff] to-[#9d00ff] text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-105 transition-all flex items-center justify-center gap-3">
                  Explore Live Map <Navigation size={18} />
                </Link>
                <Link href="/analytics" className="w-full sm:w-auto h-14 px-10 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                  View Analytics <BarChart3 size={18} />
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-8 border-t border-white/5">
                {[
                  { label: 'Active Nodes', val: '2.4K+' },
                  { label: 'Latency', val: '< 15ms' },
                  { label: 'Uptime', val: '99.9%' }
                ].map(stat => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black text-white">{stat.val}</div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Map Preview */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-square lg:aspect-auto h-[500px] w-full"
            >
              <div className="absolute inset-0 glass rounded-[2rem] border-white/10 shadow-3xl overflow-hidden group">
                 <div className="absolute inset-0 bg-dark-panel p-2">
                    <div className="w-full h-full rounded-[1.5rem] bg-[#050B18] overflow-hidden relative">
                       {/* Abstract Map Background */}
                       <div className="absolute inset-0 opacity-40">
                          <svg width="100%" height="100%" viewBox="0 0 1000 1000" className="stroke-slate-800" fill="none">
                             <path d="M0 200 H1000 M0 400 H1000 M0 600 H1000 M0 800 H1000" strokeWidth="2" />
                             <path d="M200 0 V1000 M400 0 V1000 M600 0 V1000 M800 0 V1000" strokeWidth="2" />
                             <path d="M100 0 L900 1000" strokeWidth="4" className="stroke-cyan-500/50" />
                             <path d="M0 800 L1000 200" strokeWidth="4" className="stroke-purple-500/50" />
                          </svg>
                       </div>
                       
                       {/* Moving Traffic Dots */}
                       {[...Array(8)].map((_, i) => (
                         <motion.div
                           key={i}
                           animate={{
                             x: [Math.random() * 400, Math.random() * 400],
                             y: [Math.random() * 400, Math.random() * 400],
                           }}
                           transition={{ duration: 10 + Math.random() * 5, repeat: Infinity, ease: "linear" }}
                           className={`absolute w-1.5 h-1.5 rounded-full blur-[1px] ${i % 3 === 0 ? 'bg-red-500 shadow-[0_0_8px_red]' : 'bg-cyan-400 shadow-[0_0_8px_cyan]'}`}
                         />
                       ))}

                       <div className="absolute top-8 left-8 p-4 glass rounded-xl border-white/10 min-w-[160px] animate-fade-in text-left">
                          <div className="text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2">Network Load</div>
                          <div className="text-2xl font-black text-white">42.2%</div>
                          <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                             <div className="w-2/3 h-full bg-cyan-500 shadow-[0_0_8px_#00f3ff]" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============ FEATURE GRID SECTION ============ */}
        <section className="section-padding bg-dark-0 border-b border-white/5">
          <div className="page-container">
            <div className="text-center space-y-4 mb-20">
              <h2 className="text-white uppercase tracking-tight">Ecosystem Capabilities</h2>
              <p className="text-slate-500 font-bold max-w-2xl mx-auto">
                Engineered for massive-scale urban monitoring and predictive infrastructure analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={f.title} 
                  className="premium-card p-8 group h-full flex flex-col"
                >
                  <div className="w-14 h-14 rounded-2xl bg-dark border border-white/5 flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform">
                    <f.icon size={24} style={{ color: f.col }} />
                  </div>
                  <h3 className="text-white text-lg mb-4">{f.title}</h3>
                  <p className="text-sm text-slate-500 font-bold leading-relaxed flex-1">
                    {f.desc}
                  </p>
                  <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                     <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Active Module</span>
                     <ArrowRight size={14} className="text-slate-600 group-hover:text-white transition-colors" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CALL TO ACTION ============ */}
        <section className="section-padding relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
           <div className="page-container relative z-10 text-center space-y-10">
              <div className="max-w-3xl mx-auto space-y-6">
                 <h2 className="text-white leading-tight">Ready to optimize your urban transit performance?</h2>
                 <p className="text-slate-400 font-bold text-lg">
                   Experience the next generation of traffic intelligence. Deploy your routing mission today.
                 </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                 <Link href="/map" className="h-16 px-12 rounded-2xl bg-white text-dark font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center">
                    Get Started Now
                 </Link>
                 <Link href="/about" className="h-16 px-12 rounded-2xl border border-white/10 text-white font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-all flex items-center">
                    View Network Ops
                 </Link>
              </div>
           </div>
        </section>

        {/* ============ FOOTER ============ */}
        <footer className="py-20 border-t border-white/5 bg-dark-0">
          <div className="page-container flex flex-col md:flex-row items-start justify-between gap-16">
            <div className="space-y-6 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                  <MapIcon size={16} className="text-white" />
                </div>
                <span className="font-black text-xl text-white">TrafficViz</span>
              </div>
              <p className="text-slate-500 text-sm font-bold">
                Professional urban intelligence and predictive routing systems. Designed for zero-latency monitoring.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
              {[
                { title: 'Terminal', links: ['Live Map', 'Route Planner', 'Analytics'] },
                { title: 'Company', links: ['About Ops', 'Network Status', 'Privacy'] },
                { title: 'Social', links: ['X / Twitter', 'GitHub', 'LinkedIn'] }
              ].map(group => (
                <div key={group.title} className="space-y-6">
                  <div className="text-[10px] font-black text-white uppercase tracking-widest">{group.title}</div>
                  <div className="flex flex-col gap-4">
                    {group.links.map(link => (
                      <a key={link} href="#" className="text-sm font-bold text-slate-500 hover:text-cyan-400 transition-colors">{link}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="page-container mt-20 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-600">
            <div>© 2026 TrafficViz Intelligence Platform</div>
            <div className="flex gap-8">
               <span>Encrypted Secure Protocol</span>
               <span>v4.2.0-STABLE</span>
            </div>
          </div>
        </footer>
      </main>
    </AuthProvider>
  );
}
