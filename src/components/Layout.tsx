import React, { useEffect, useState } from 'react';
import {
  Bot,
  Download,
  Loader2,
  Mail,
  Menu,
  Moon,
  Phone,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_BRAND, SITE_NAVIGATION } from '../config/siteConfig';
import { PortfolioUIContext } from '../context/PortfolioUIContext';
import { HARSH_PROFILE } from '../data/portfolioData';
import { BackToTopButton, ScrollProgressBar } from './CorporateMotion';
import { CosmicBackdrop } from './CosmicBackdrop';
import { GeminiChatDrawer } from './GeminiChatDrawer';
import { SearchCommandModal } from './SearchCommandModal';
import {
  GitHubLogo,
  InstagramLogo,
  LinkedInLogo,
  WhatsAppLogo,
} from './TechIcons';

export const Layout: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const prefersReduced = useReducedMotion();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [askAiOpen, setAskAiOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [zipDownloading, setZipDownloading] = useState(false);
  const [zipError, setZipError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const handleDownloadZip = async () => {
    if (zipDownloading) return;
    setZipDownloading(true);
    setZipError(null);
    try {
      const response = await fetch('/api/export-zip');
      if (!response.ok) {
        throw new Error(`Export failed (${response.status})`);
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'harsh-patil-portfolio.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } catch {
      setZipError('Unable to download ZIP here. Open preview in a new tab and retry.');
    } finally {
      setZipDownloading(false);
    }
  };

  // Sync Tailwind v4 `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  // Global Cmd/Ctrl+K shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close mobile menu and scroll cleanly to top on route transitions
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const uiValue = {
    openAskAi: () => setAskAiOpen(true),
    openSearch: () => setSearchOpen(true),
    isDark,
    toggleTheme: () => setIsDark((v) => !v),
  };

  return (
    <PortfolioUIContext.Provider value={uiValue}>
      <div className="relative min-h-screen flex flex-col bg-cosmic-canvas text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <CosmicBackdrop />
        <ScrollProgressBar />

        {/* Floating Cosmic Glass Top Navbar */}
        <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-1">
          <div className="max-w-7xl mx-auto rounded-2xl bg-white/88 dark:bg-[#051822]/88 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 shadow-[0_12px_36px_-12px_rgba(2,12,20,0.45)] px-4 sm:px-5 h-16 flex items-center justify-between gap-4">
            {/* Zone 1: Brand Monogram + Title */}
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2DD4BF] to-[#06B6D4] text-[#02121A] font-display text-xs font-extrabold flex items-center justify-center shadow-[0_0_20px_-4px_rgba(20,184,166,0.6)]">
                {SITE_BRAND.shortMark}
              </span>
              <span className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300 transition-colors">
                {SITE_BRAND.wordmark}
              </span>
            </Link>

            {/* Zone 2: Single-Line Centered Glass Nav Capsule */}
            <nav
              aria-label="Primary page navigation"
              className="hidden xl:flex items-center gap-1 rounded-xl bg-slate-100/85 dark:bg-[#03121A]/90 border border-slate-200 dark:border-teal-400/15 px-2 py-1"
            >
              {SITE_NAVIGATION.filter((item) => item.path !== '/').map((item) => {
                const isActive = location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`relative px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-slate-900 dark:text-teal-200 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cosmicNavActivePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white dark:bg-teal-400/15 border border-slate-200 dark:border-teal-400/30 shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            {/* Zone 3: Search, Ask AI & Theme Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search portfolio"
                className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#03121A] border border-slate-200 dark:border-teal-400/20 text-xs text-slate-600 dark:text-slate-300 hover:border-teal-500 dark:hover:border-teal-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                <span>Search</span>
                <kbd className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#07202B] border border-slate-200 dark:border-teal-400/20 text-slate-500 dark:text-teal-200">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setAskAiOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] hover:from-[#0D9488] hover:to-[#0891B2] text-white dark:text-[#02121A] text-xs font-bold shadow-[0_0_24px_-6px_rgba(20,184,166,0.75)] transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Bot className="w-3.5 h-3.5 shrink-0" />
                <span>Ask AI</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDark((v) => !v)}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-xl bg-slate-100 dark:bg-[#03121A] border border-slate-200 dark:border-teal-400/20 text-slate-700 dark:text-amber-300 hover:border-teal-500 dark:hover:border-teal-300 transition-colors cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={
                  mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
                aria-expanded={mobileMenuOpen}
                className="xl:hidden p-2 rounded-xl bg-slate-100 dark:bg-[#03121A] border border-slate-200 dark:border-teal-400/20 text-slate-800 dark:text-white transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Mobile page navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="xl:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-white/95 dark:bg-[#061C26]/95 border border-slate-200 dark:border-teal-400/20 p-3 shadow-xl overflow-hidden"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SITE_NAVIGATION.map((item) => {
                    const isActive =
                      item.path === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(item.path);

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-teal-600 dark:bg-[#14B8A6] text-white dark:text-[#02121A]'
                            : 'bg-slate-100 dark:bg-[#03121A] text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-teal-400/10'
                        }`}
                      >
                        {item.label}
                      </NavLink>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="sm:hidden px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#03121A] text-slate-700 dark:text-teal-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Search</span>
                  </button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Page Content with Smooth Route Transition */}
        <main className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Persistent Cosmic Footer */}
        <footer className="relative z-10 mt-12 border-t border-slate-200 dark:border-teal-400/15 bg-white/80 dark:bg-[#031118]/90 backdrop-blur-md text-slate-700 dark:text-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {HARSH_PROFILE.fullName}
              </p>
              <p className="text-xs text-teal-700 dark:text-teal-300 font-medium">
                {HARSH_PROFILE.headline} · {HARSH_PROFILE.role}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300/85 leading-relaxed max-w-sm">
                B.Tech Computer Engineering student at Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune (Savitribai Phule Pune University).
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Portfolio Pages
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {SITE_NAVIGATION.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Direct Channels
              </p>
              <div className="space-y-2 text-xs">
                <a
                  href={`mailto:${HARSH_PROFILE.email}`}
                  className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300 shrink-0" />
                  <span className="truncate">{HARSH_PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300 shrink-0" />
                  <span>{HARSH_PROFILE.phone}</span>
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={HARSH_PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-white/8 hover:bg-teal-500/15 text-slate-700 dark:text-white border border-slate-200 dark:border-teal-400/15 transition-colors"
                >
                  <LinkedInLogo className="w-4 h-4" />
                </a>
                <a
                  href={HARSH_PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-white/8 hover:bg-teal-500/15 text-slate-700 dark:text-white border border-slate-200 dark:border-teal-400/15 transition-colors"
                >
                  <GitHubLogo className="w-4 h-4" />
                </a>
                <a
                  href={HARSH_PROFILE.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-white/8 hover:bg-teal-500/15 text-slate-700 dark:text-white border border-slate-200 dark:border-teal-400/15 transition-colors"
                >
                  <WhatsAppLogo className="w-4 h-4" />
                </a>
                <a
                  href={HARSH_PROFILE.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-white/8 hover:bg-teal-500/15 text-slate-700 dark:text-white border border-slate-200 dark:border-teal-400/15 transition-colors"
                >
                  <InstagramLogo className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-teal-400/10 bg-slate-100/70 dark:bg-[#020B12]/90">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
              <p>
                © {new Date().getFullYear()} {HARSH_PROFILE.fullName} ·{' '}
                {HARSH_PROFILE.location}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-slate-500 dark:text-teal-200/80">
                  Savitribai Phule Pune University · B.Tech Computer Engineering
                </p>
                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={zipDownloading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#061C26] border border-slate-300 dark:border-teal-400/25 hover:border-teal-500 dark:hover:border-teal-300 text-slate-800 dark:text-teal-200 font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  {zipDownloading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600 dark:text-teal-300" />
                  ) : (
                    <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  )}
                  <span>
                    {zipDownloading ? 'Preparing ZIP...' : 'Download Source ZIP'}
                  </span>
                </button>
                {zipError && (
                  <span className="text-[11px] text-rose-500 dark:text-rose-300">
                    {zipError}
                  </span>
                )}
              </div>
            </div>
          </div>
        </footer>

        <BackToTopButton />
        <GeminiChatDrawer isOpen={askAiOpen} onClose={() => setAskAiOpen(false)} />
        <SearchCommandModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
        />
      </div>
    </PortfolioUIContext.Provider>
  );
};
