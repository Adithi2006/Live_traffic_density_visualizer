'use client';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/contexts/AuthContext';
import { MapPin, Zap, BarChart3, Shield, Globe, Code2, Server, Database, ChevronRight, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const techStack = [
  { icon: Code2, label: 'Next.js 15', desc: 'React framework', color: '#00f3ff' },
  { icon: Globe, label: 'Mapbox GL JS', desc: 'Interactive maps', color: '#9d00ff' },
  { icon: BarChart3, label: 'Recharts', desc: 'Data visualization', color: '#10b981' },
  { icon: Server, label: 'Node.js + Express', desc: 'Backend API', color: '#eab308' },
  { icon: Database, label: 'MongoDB', desc: 'Infrastructure', color: '#f43f5e' },
  { icon: Cpu, label: 'Framer Motion', desc: 'Fluid animations', color: '#3b82f6' },
];

export default function AboutPage() {
  return (
    <AuthProvider>
      <Navbar />
      <div className="min-h-screen pt-[110px] pb-24 px-6 md:px-12 bg-[#020617] relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 space-y-20">
          
          {/* Cinematic Hero */}
          <div className="text-center space-y-8">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 rounded-[2rem] mx-auto flex items-center justify-center bg-gradient-to-br from-[#00f3ff] to-[#9d00ff] shadow-[0_15px_40px_rgba(0,243,255,0.4)]"
            >
              <Globe size={40} className="text-white" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">
                About <span className="gradient-text">TrafficViz</span>
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg font-bold leading-relaxed">
                A professional-grade urban intelligence platform engineered for zero-latency monitoring and cinematic data visualization.
              </p>
            </motion.div>
          </div>

          {/* Mission Module */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="premium-card p-12 md:p-16 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px]" />
            <div className="relative z-10 space-y-12">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-8">
                     <h2 className="text-3xl font-black text-white uppercase tracking-tight">Our Mission</h2>
                     <p className="text-slate-400 font-bold leading-relaxed text-lg">
                       Modern cities generate billions of data points every second. Our mission is to transform this raw noise into actionable intelligence, reducing urban friction and optimizing travel performance through predictive modeling.
                     </p>
                     <div className="flex items-center gap-4">
                        <div className="h-0.5 flex-1 bg-white/5" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 shrink-0">Efficiency Engine v2.5</span>
                        <div className="h-0.5 flex-1 bg-white/5" />
                     </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                     {[
                       { icon: Zap, title: 'Rapid Response', col: '#00f3ff' },
                       { icon: Shield, title: 'Data Integrity', col: '#10b981' },
                       { icon: BarChart3, title: 'Strategic Analytics', col: '#9d00ff' },
                     ].map(item => (
                       <div key={item.title} className="p-6 rounded-2xl bg-white/3 border border-white/5 flex items-center gap-6 group hover:bg-white/5 transition-all">
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-dark-panel border border-white/10 group-hover:scale-110 transition-transform">
                             <item.icon size={20} style={{ color: item.col }} />
                          </div>
                          <span className="text-lg font-black text-white uppercase tracking-tight">{item.title}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Core Infrastructure */}
          <div className="space-y-12">
            <div className="text-center">
               <h2 className="text-3xl font-black text-white uppercase tracking-tight">Core Infrastructure</h2>
               <p className="text-slate-500 font-bold text-sm tracking-widest uppercase mt-2">State-of-the-art tech stack</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {techStack.map((tech, i) => (
                <motion.div 
                  key={tech.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="premium-card p-8 flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-dark-panel border border-white/5 shadow-2xl group-hover:scale-110 transition-transform">
                    <tech.icon size={24} style={{ color: tech.color }} />
                  </div>
                  <div>
                    <div className="font-black text-white uppercase tracking-tight">{tech.label}</div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{tech.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Data Governance Note */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 rounded-[2rem] border border-cyan-500/20 bg-cyan-500/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Shield size={120} className="text-cyan-400" />
            </div>
            <div className="relative z-10 space-y-6">
               <h3 className="text-xl font-black text-[#00f3ff] uppercase tracking-widest flex items-center gap-3">
                  <Shield size={20} /> Data Governance & Security
               </h3>
               <p className="text-slate-400 font-bold leading-relaxed max-w-3xl">
                 TrafficViz operates with a security-first philosophy. All routing data is processed through encrypted tactical clusters, ensuring 100% privacy and integrity of urban mobility streams. Our infrastructure adheres to the highest standards of data protection.
               </p>
               <button className="flex items-center gap-2 text-white font-black uppercase text-xs tracking-[0.2em] group">
                 Security Whitepaper <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AuthProvider>
  );
}
