import React, { useEffect, useState } from 'react';
import {
  Download,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  SITE_BRAND,
  SITE_NAVIGATION,
} from '../config/siteConfig';
import { HARSH_PROFILE } from '../data/portfolioData';
import { BackToTopButton, ScrollProgressBar } from './CorporateMotion';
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

  // Close mobile menu and scroll cleanly to top on route transitions
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#102A43]">
      <ScrollProgressBar />

      {/* 1. Corporate Sticky Navigation (3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-[#0B1F33]/96 backdrop-blur-md text-white border-b border-white/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-sm sm:text-base font-bold tracking-tight text-white hover:text-blue-200 transition-colors whitespace-nowrap shrink-0"
          >
            {SITE_BRAND.wordmark}
          </Link>

          {/* Zone 2: Single-Line Multi-Page Navigation */}
          <nav
            aria-label="Primary page navigation"
            className="hidden lg:flex items-center gap-3 xl:gap-5"
          >
            {SITE_NAVIGATION.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative py-2 px-1 text-xs xl:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="corporateNavUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-[#2563EB]"
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`${HARSH_PROFILE.resumeUrl}?download=1`}
              download={HARSH_PROFILE.resumeFilename}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/18 text-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile page navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-[#102A43] border-t border-white/10 px-4 py-4 overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {SITE_NAVIGATION.map((item) => {
                  const isActive =
                    item.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.path);

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-white/6 text-slate-200 hover:bg-white/12'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Page Content with Smooth Route Transition */}
      <main className="flex-1 bg-corporate-grid">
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

      {/* 3. Mandatory Persistent Corporate Footer on Every Page */}
      <footer className="bg-[#0B1F33] text-slate-200 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-lg font-bold text-white">
              {HARSH_PROFILE.fullName}
            </p>
            <p className="text-xs text-blue-200 font-medium">
              {HARSH_PROFILE.headline} · {HARSH_PROFILE.role}
            </p>
            <p className="text-xs text-slate-300/85 leading-relaxed max-w-sm">
              B.Tech Computer Engineering student at Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune (Savitribai Phule Pune University).
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
              Portfolio Pages
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {SITE_NAVIGATION.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
              Direct Channels
            </p>
            <div className="space-y-2 text-xs">
              <a
                href={`mailto:${HARSH_PROFILE.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                <span className="truncate">{HARSH_PROFILE.email}</span>
              </a>
              <a
                href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                <span>{HARSH_PROFILE.phone}</span>
              </a>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-white/8 hover:bg-white/16 text-white transition-colors"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-white/8 hover:bg-white/16 text-white transition-colors"
              >
                <GitHubLogo className="w-4 h-4" />
              </a>
              <a
                href={HARSH_PROFILE.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-lg bg-white/8 hover:bg-white/16 text-white transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
              </a>
              <a
                href={HARSH_PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-lg bg-white/8 hover:bg-white/16 text-white transition-colors"
              >
                <InstagramLogo className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#081726]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
            <p>
              © {new Date().getFullYear()} {HARSH_PROFILE.fullName} · {HARSH_PROFILE.location}
            </p>
            <p className="text-slate-400">
              Savitribai Phule Pune University · B.Tech Computer Engineering
            </p>
          </div>
        </div>
      </footer>

      <BackToTopButton />
    </div>
  );
};
