'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, ArrowRight, ArrowUpRight, Copy, Check, ArrowUp } from 'lucide-react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import CustomCursor from './CustomCursor';
import SystemButton from './SystemButton';
import { LenisContext } from '../lib/LenisContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  // Real-time clock (client-only to avoid hydration mismatch)
  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Close menu on route change & scroll to top
  useEffect(() => {
    setIsMenuOpen(false);
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  // Handle scroll visual state + scroll spy via Lenis
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const sectionIds = ['studio', 'expertise', 'process', 'work'];

    const handleScroll = () => {
      setScrolled(lenis.scroll > 50);

      // Only track sections on homepage
      if (pathname !== '/') {
        setActiveSection('');
        return;
      }

      // Find the section currently in view
      let currentSection = '';
      const viewportMiddle = window.innerHeight * 0.4;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMiddle && rect.bottom > 0) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    };

    lenis.on('scroll', handleScroll);
    return () => {
      lenis.off('scroll', handleScroll);
    };
  }, [pathname]);

  const handleHeaderAction = () => {
    if (isNavigating) return;
    setIsNavigating(true);
    setTimeout(() => {
      router.push('/contato');
      lenisRef.current?.scrollTo(0, { immediate: true });
      setTimeout(() => setIsNavigating(false), 100);
    }, 1200);
  }

  const navItems = [
    { label: 'Studio', path: '/#studio' },
    { label: 'Expertise', path: '/#expertise' },
    { label: 'Work', path: '/#work' },
    { label: 'Process', path: '/#process' },
  ];

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    // If it's a hash link
    if (path.includes('#')) {
      e.preventDefault();
      const targetId = path.split('#')[1];

      // If we are not on home, go there first
      if (pathname !== '/') {
        router.push('/');
        // Wait for navigation then scroll
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) lenisRef.current?.scrollTo(element, { offset: 0, duration: 1.2 });
        }, 500);
      } else {
        // We are on home, just scroll
        const element = document.getElementById(targetId);
        if (element) lenisRef.current?.scrollTo(element, { offset: 0, duration: 1.2 });
      }
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-white bg-black selection:bg-teal selection:text-black relative cursor-none">

      <CustomCursor />

      {/* GLOBAL TRANSITION OVERLAYS FOR HEADER ACTION */}
      <div
        className={`fixed inset-0 bg-white pointer-events-none transition-opacity duration-300 ease-out z-[99999] ${isNavigating ? 'opacity-100 delay-[800ms]' : 'opacity-0'}`}
      ></div>
      <div
        className={`fixed inset-0 bg-teal pointer-events-none transition-transform duration-[800ms] ease-in-out z-[99998] ${isNavigating ? 'translate-x-0' : '-translate-x-full'}`}
      ></div>

      {/* Architectural Vertical Guide Lines - The "Premium" Structural Look */}
      <div className="fixed inset-0 pointer-events-none z-0 flex justify-between px-4 md:px-6 max-w-[1400px] mx-auto w-full">
        <div className="w-px h-full bg-white/5"></div>
        <div className="hidden md:block w-px h-full bg-white/5"></div>
        <div className="hidden lg:block w-px h-full bg-white/5"></div>
        <div className="hidden md:block w-px h-full bg-white/5"></div>
        <div className="w-px h-full bg-white/5"></div>
      </div>

      {/* Floating Capsule Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-4">
        <div
          className={`
            transition-all duration-500 ease-out flex items-center justify-between
            ${scrolled || isMenuOpen
              ? 'w-[95%] md:w-[85%] lg:w-[1000px] bg-black/80 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] py-3 px-6'
              : 'w-full max-w-[1400px] bg-transparent border-transparent py-4 px-0'
            }
          `}
        >
          <Link href="/" onClick={() => lenisRef.current?.scrollTo(0, { duration: 1.2 })} className="z-50 flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-bold font-heading text-xl rounded-full group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              V²
            </div>
            <span className={`font-heading font-bold tracking-tight transition-opacity ${scrolled ? 'opacity-0 md:opacity-100' : 'opacity-100'}`}>
              V²M Studio
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <div className="flex items-center bg-white/5 rounded-full p-1.5 border border-white/5 backdrop-blur-md">
              {navItems.map((item) => {
                const sectionId = item.path.split('#')[1];
                const isActive = activeSection === sectionId && pathname === '/';
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${isActive
                      ? 'bg-white text-black'
                      : 'text-white/60 hover:text-white hover:bg-white/10'
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <SystemButton
                onClick={handleHeaderAction}
                isActive={isNavigating}
                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${scrolled ? 'border-teal/50' : 'border-white'}`}
              >
                Start Project
              </SystemButton>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden z-50 p-2 text-white hover:text-teal transition-colors cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-40 transition-all duration-700 ease-[0.22,1,0.36,1] md:hidden ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="absolute inset-0 bg-plus-pattern opacity-10"></div>
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-6 relative z-10">

          {navItems.map((item, idx) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => handleNavClick(e, item.path)}
              className={`text-4xl font-heading font-bold transition-all duration-500 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                } text-white/40 hover:text-teal`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/contato"
            onClick={() => setIsMenuOpen(false)}
            className="mt-12 px-12 py-5 border border-white/20 text-white rounded-full text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all cursor-pointer"
          >
            Let&apos;s Talk
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <LenisContext.Provider value={lenisRef.current}>
        <main className="flex-grow relative z-10">
          {children}
        </main>
      </LenisContext.Provider>

      {/* Footer */}
      <footer className="bg-black relative z-10 overflow-hidden border-t border-white/10">

        {/* Scanner Effect */}
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/60 to-transparent shadow-[0_0_20px_rgba(0,240,255,0.5)] animate-scan-vertical pointer-events-none z-20"></div>

        {/* Ambient Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] pointer-events-none rounded-full opacity-40" style={{ background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.1) 0%, transparent 70%)', filter: 'blur(120px)' }}></div>

        {/* Background Grid */}
        <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none"></div>

        {/* === MEGA CTA ROW === */}
        <div className="relative border-b border-white/5">
          <Link
            href="/contato"
            className="group flex items-center justify-center py-16 md:py-24 relative overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-teal scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left z-0"></div>
            <h2 className="text-[12vw] md:text-[14vw] font-heading font-bold tracking-tighter leading-[0.85] text-white mix-blend-difference relative z-10 flex items-center gap-4 md:gap-8">
              SCALE NOW
              <ArrowRight className="w-[6vw] h-[6vw] group-hover:rotate-[-45deg] transition-transform duration-500" />
            </h2>
          </Link>
        </div>

        {/* === INFINITE MARQUEE === */}
        <div className="border-b border-white/5 py-4 overflow-hidden relative">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {[...Array(2)].map((_, i) => (
              <span key={i} className="flex items-center gap-8 mr-8">
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">V²M STUDIO</span>
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">DESIGN SYSTEM v3.0</span>
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">UX/UI ENGINEERING</span>
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">FRONT-END DEVELOPMENT</span>
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">TOLEDO, PR — GLOBAL</span>
                <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse"></span>
              </span>
            ))}
          </div>
        </div>

        {/* === DATA COLUMNS === */}
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 py-16 md:py-24">

            {/* Column 1: System Directory */}
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-2 h-2 bg-teal rounded-full"></div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-teal">System Directory</h4>
              </div>
              <ul className="space-y-4">
                {[
                  { label: 'Home', path: '/#studio' },
                  { label: 'Services', path: '/#expertise' },
                  { label: 'Work', path: '/#work' },
                  { label: 'Process', path: '/#process' },
                  { label: 'About', path: '/sobre' },
                  { label: 'Contact', path: '/contato' },
                ].map((item) => (
                  <li key={item.label}>
                    {item.path.includes('#') ? (
                      <a
                        href={item.path}
                        onClick={(e) => handleNavClick(e, item.path)}
                        className="text-sm text-white/50 hover:text-white hover:pl-4 transition-all duration-300 flex items-center gap-2 cursor-pointer group"
                      >
                        <ArrowRight size={12} className="text-teal opacity-0 group-hover:opacity-100 transition-opacity" />
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.path}
                        className="text-sm text-white/50 hover:text-white hover:pl-4 transition-all duration-300 flex items-center gap-2 cursor-pointer group"
                      >
                        <ArrowRight size={12} className="text-teal opacity-0 group-hover:opacity-100 transition-opacity" />
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Neural Network */}
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-2 h-2 bg-teal rounded-full"></div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-teal">Neural Network</h4>
              </div>
              <ul className="space-y-4">
                {[
                  { label: 'LinkedIn', url: '#' },
                  { label: 'Instagram', url: '#' },
                  { label: 'GitHub', url: '#' },
                  { label: 'Dribbble', url: '#' },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-2 cursor-pointer group"
                    >
                      {item.label}
                      <ArrowUpRight size={12} className="text-teal opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Signal Transmission */}
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-2 h-2 bg-teal rounded-full"></div>
                <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-teal">Signal Transmission</h4>
              </div>

              <div className="bg-tech-dots bg-tech-dots-size p-6 border border-white/5 space-y-4">
                <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Electronic Mail</p>
                <p className="text-white text-lg font-medium">contato@v2m.studio</p>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText('contato@v2m.studio');
                    setEmailCopied(true);
                    setTimeout(() => setEmailCopied(false), 2000);
                  }}
                  className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-teal hover:text-white transition-colors cursor-pointer"
                >
                  {emailCopied ? (
                    <><Check size={14} /> Copied to Clipboard</>
                  ) : (
                    <><Copy size={14} /> Copy Email</>
                  )}
                </button>
              </div>

              <div className="pt-4">
                <p className="text-xs font-mono text-white/40 uppercase tracking-wider mb-1">Base of Operations</p>
                <p className="text-white/70 text-sm">Toledo, PR — Brazil</p>
              </div>
            </div>
          </div>
        </div>

        {/* === HUD STATUS BAR === */}
        <div className="border-t border-white/10 relative z-10">
          <div className="container mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Status Indicator */}
            <div className="flex items-center gap-3">
              <div className="relative w-3 h-3">
                <div className="absolute inset-0 bg-teal rounded-full animate-ping opacity-30"></div>
                <div className="relative w-3 h-3 bg-teal rounded-full"></div>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">System Online</span>
              <span className="text-[10px] font-mono text-white/20">|</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">V²M Studio © 2026</span>
            </div>

            {/* Real-Time Clock */}
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-mono text-white/40">
                {currentTime ? currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '--:--:--'}
              </span>
              <span className="text-[10px] font-mono text-white/20">|</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Toledo, PR</span>
              <span className="w-1 h-1 bg-white/20 rounded-full"></span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Global</span>
            </div>

            {/* Back to Top */}
            <button
              onClick={() => lenisRef.current?.scrollTo(0, { duration: 1.5 })}
              className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40 hover:text-teal transition-colors cursor-pointer group"
            >
              <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
              Back to Top
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
