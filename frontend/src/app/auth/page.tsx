'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Mail, Lock, User, AlertCircle, Loader2, Github, ShieldCheck, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function AuthForm() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'register' ? 'register' : 'login';
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const { login, register, error, clearError, user } = useAuth();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) router.push('/dashboard');
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (tab === 'login') {
        await login(email, password);
      } else {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match');
        }
        await register(name, email, password);
      }
      router.push('/dashboard');
    } catch (err) {
      // Error is handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-dark flex items-center justify-center p-6 pt-[100px]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[440px] space-y-10"
      >
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-500 mx-auto flex items-center justify-center shadow-xl shadow-cyan-500/20">
            <Lock size={24} className="text-white" />
          </div>
          <div className="space-y-2">
            <h2 className="text-white uppercase tracking-tight">
              {tab === 'login' ? 'Establish Session' : 'Create Identity'}
            </h2>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400">
              {tab === 'login' ? 'Secure Gateway Active' : 'Join Intelligence Network'}
            </p>
          </div>
        </div>

        <div className="premium-card p-8 lg:p-10">
          <div className="flex p-1 rounded-xl bg-white/5 border border-white/5 mb-8 relative">
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg transition-transform duration-500 ease-out ${
                tab === 'login' ? 'translate-x-0' : 'translate-x-[calc(100%+0.5rem)]'
              }`} 
            />
            <button 
              onClick={() => { setTab('login'); clearError(); }}
              className={`flex-1 py-2.5 rounded-lg text-[10px] font-black relative z-10 transition-colors uppercase ${tab === 'login' ? 'text-white' : 'text-slate-500'}`}
            >
              Login
            </button>
            <button 
              onClick={() => { setTab('register'); clearError(); }}
              className={`flex-1 py-2.5 rounded-lg text-[10px] font-black relative z-10 transition-colors uppercase ${tab === 'register' ? 'text-white' : 'text-slate-500'}`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {tab === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3 overflow-hidden"
                >
                  <label className="text-[9px] font-black tracking-widest text-slate-500 uppercase ml-1">Identity Label</label>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input 
                      required
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Crimson"
                      className="w-full h-12 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-xs font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3">
              <label className="text-[9px] font-black tracking-widest text-slate-500 uppercase ml-1">Access Endpoint</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@matrix.net"
                  className="w-full h-12 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-xs font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[9px] font-black tracking-widest text-slate-500 uppercase ml-1">Security Cipher</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-12 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-xs font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>
            </div>

            {tab === 'register' && (
              <div className="space-y-3">
                <label className="text-[9px] font-black tracking-widest text-slate-500 uppercase ml-1">Verify Cipher</label>
                <div className="relative">
                  <ShieldCheck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    required
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-12 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-xs font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all"
                  />
                </div>
              </div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-tight"
              >
                <AlertCircle size={14} className="shrink-0" />
                {error}
              </motion.div>
            )}

            <button 
              disabled={loading}
              className="w-full h-14 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-black text-[10px] uppercase tracking-widest shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Verifying...
                </>
              ) : (
                <>
                  {tab === 'login' ? 'Authenticate' : 'Establish Identity'}
                  <Activity size={16} className="opacity-70" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-white/5 space-y-6">
             <div className="flex items-center justify-center gap-4">
                <div className="h-px bg-white/5 flex-1" />
                <span className="text-[8px] font-black text-slate-600 uppercase tracking-[0.3em]">Network Connect</span>
                <div className="h-px bg-white/5 flex-1" />
             </div>
             <button className="w-full h-12 rounded-xl bg-white/5 border border-white/10 text-white font-black text-[9px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                <Github size={18} /> Continue with GitHub
             </button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-slate-600">
           <span>TLS 1.3 Secure</span>
           <div className="w-1 h-1 rounded-full bg-slate-800" />
           <span>v4.2.0-STABLE</span>
        </div>
      </motion.div>
    </main>
  );
}

export default function AuthPage() {
  return (
    <AuthProvider>
      <Navbar />
      <Suspense fallback={
        <main className="min-h-screen bg-dark flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
        </main>
      }>
        <AuthForm />
      </Suspense>
    </AuthProvider>
  );
}
