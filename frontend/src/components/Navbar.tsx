'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X, Map, BarChart3, Navigation, LayoutDashboard, Home, Info, LogOut, User } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/map', label: 'Live Map', icon: Map },
  { href: '/route', label: 'Route Planner', icon: Navigation },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/about', label: 'About', icon: Info },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] h-[70px] transition-all duration-300 flex items-center ${
        scrolled 
          ? 'bg-dark/80 backdrop-blur-xl border-b border-white/5 shadow-lg' 
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="page-container w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#00f3ff] to-[#9d00ff] shadow-lg shadow-cyan-500/20">
            <Map size={18} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-black text-lg tracking-tight text-white hidden sm:block">TrafficViz</span>
        </Link>

        {/* Desktop Nav - Perfectly Centered */}
        <div className="hidden lg:flex items-center justify-center flex-1 ml-12">
          <div className="flex items-center gap-8 xl:gap-10"> {/* 32px to 40px gap */}
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-2 py-1 text-sm font-bold tracking-wide transition-all duration-300 relative group ${
                  pathname === href
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
                {/* Underline Animation */}
                <div className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[#00f3ff] to-[#9d00ff] rounded-full transition-all duration-300 origin-left ${
                  pathname === href ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                }`} />
              </Link>
            ))}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 shrink-0">
          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="hidden sm:flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
                  <User size={14} className="text-slate-400 group-hover:text-cyan-400" />
                </div>
                <span className="text-xs font-bold text-white max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
              </Link>
              <button
                onClick={logout}
                className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/5 transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/auth" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">
                Sign In
              </Link>
              <Link
                href="/auth?tab=register"
                className="h-10 px-5 rounded-lg text-sm font-black text-white bg-gradient-to-r from-[#00f3ff] to-[#9d00ff] hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-cyan-500/10 flex items-center"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`lg:hidden fixed inset-0 top-[70px] bg-dark/95 backdrop-blur-2xl transition-all duration-300 ${
        mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}>
        <div className="flex flex-col p-6 gap-2">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-4 p-4 rounded-xl text-base font-bold transition-all ${
                pathname === href
                  ? 'bg-white/5 text-[#00f3ff]'
                  : 'text-slate-400'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
