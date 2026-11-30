import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Languages,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  Terminal,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ACHIEVEMENTS_DATA,
  CODING_JOURNEY_DATA,
  EDUCATION_DATA,
  HARSH_PROFILE,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
  type CertificateItem,
} from '../data/portfolioData';
import {
  AnimatedHeroTagline,
  GoogleContactsPanel,
  ProfilePhotoFrame,
  ProjectVisual,
  ResumeSectionBlock,
  ScrollProgressBar,
  ScrollToTopButton,
  SendMessageForm,
  TtsAudioButton,
  WhatsAppCtaButton,
} from '../components/SharedWidgets';
import {
  GitHubLogo,
  InstagramLogo,
  LinkedInLogo,
} from '../components/TechIcons';
import type { ThemeProps } from './themeTypes';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

type CertFilter = 'All' | CertificateItem['category'];

const CERT_FILTERS: CertFilter[] = [
  'All',
  'AI & GenAI',
  'Engineering & Core',
  'Professional & IP',
];

export const RoyalPurpleTheme: React.FC<ThemeProps> = ({
  photoState,
  certManager,
  resumeStatus,
  speech,
  onResumeUnavailableClick,
  onViewResumeClick,
  onSelectProject,
  onPreviewCertificate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!resumeStatus.available) {
      onResumeUnavailableClick();
      return;
    }
    void resumeStatus.downloadResume();
  };

  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);
  const filteredCertificates =
    certFilter === 'All'
      ? certManager.certificates
      : certManager.certificates.filter((c) => c.category === certFilter);

  return (
    <div className="min-h-screen bg-[#FAF9FC] dark:bg-[#160B2E] text-[#1E1336] dark:text-[#FAF9FC] transition-colors duration-200">
      <ScrollProgressBar className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-purple-400" />

      {/* 1. Royal Purple Glass Navigation */}
      <header className="sticky top-0 z-40 bg-[#160B2E]/92 backdrop-blur-xl border-b border-purple-300/15 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-display font-extrabold tracking-wide text-sm sm:text-base whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-[#F97316] text-white flex items-center justify-center text-xs font-extrabold shadow-sm">
              {HARSH_PROFILE.initials}
            </span>
            <span>{HARSH_PROFILE.brandName}</span>
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold text-purple-100/85 hover:text-[#F97316] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/18 text-purple-100 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={resumeStatus.resumeUrl}
              download={resumeStatus.filename}
              onClick={handleResumeClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#160B2E] border-t border-white/10 px-4 py-4 space-y-1.5 overflow-hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-purple-100 hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <WhatsAppCtaButton label="WhatsApp Direct" size="sm" className="w-full" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Premium Royal Purple Hero Section */}
      <section
        id="hero"
        className="relative overflow-hidden bg-gradient-to-br from-[#160B2E] via-[#21113F] to-[#2B1554] text-white py-14 sm:py-20 lg:py-24"
      >
        {/* Subtle Ambient Background Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-20 w-96 h-96 rounded-full bg-[#F97316]/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 w-[28rem] h-[28rem] rounded-full bg-purple-500/20 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <AnimatedHeroTagline variant="royal-purple" />

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
              {HARSH_PROFILE.brandName}
            </h1>

            <p className="font-serif text-lg sm:text-xl text-purple-100/90">
              {HARSH_PROFILE.fullName} · {HARSH_PROFILE.headline} &amp; {HARSH_PROFILE.role}
            </p>

            <p className="text-base sm:text-lg text-purple-100/80 max-w-2xl leading-relaxed">
              {HARSH_PROFILE.shortIntro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold transition-all shadow-lg whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={resumeStatus.resumeUrl}
                download={resumeStatus.filename}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 bg-white/10 hover:bg-white/18 backdrop-blur-md text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>
                  {resumeStatus.downloading ? 'Preparing PDF...' : 'Download Resume'}
                </span>
              </a>

              {resumeStatus.available && (
                <button
                  type="button"
                  onClick={onViewResumeClick}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/20 bg-white/6 hover:bg-white/14 text-purple-100 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Resume</span>
                </button>
              )}

              <WhatsAppCtaButton label="WhatsApp Me" size="md" />
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 backdrop-blur-sm text-xs font-semibold text-white transition-colors"
              >
                <LinkedInLogo className="w-4 h-4 text-sky-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 backdrop-blur-sm text-xs font-semibold text-white transition-colors"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <TtsAudioButton
                id="royal-bio"
                text={HARSH_PROFILE.voiceBioScript}
                label="Voice Intro"
                speech={speech}
                className="bg-white/10 hover:bg-white/20 border border-white/15 text-amber-200 cursor-pointer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <ProfilePhotoFrame theme="royal-purple" photoState={photoState} />
          </motion.div>
        </div>

        {/* Full-Width Glass Metrics Bar Below Split Hero */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl bg-white/6 backdrop-blur-md border border-white/12 p-4 sm:p-5">
            <div className="px-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-purple-200/75">
                Degree
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1">
                {EDUCATION_DATA.degree}
              </p>
            </div>
            <div className="px-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-purple-200/75">
                Academic Score
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-[#F97316] mt-1 tabular-nums">
                {EDUCATION_DATA.cgpa} CGPA · {EDUCATION_DATA.sgpa} SGPA
              </p>
            </div>
            <div className="px-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-purple-200/75">
                Verified Certificates
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1 tabular-nums">
                {certManager.certificates.length} Credentials
              </p>
            </div>
            <div className="px-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-purple-200/75">
                Location
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1">
                Pune, Maharashtra
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Me (Editorial + Bento Glass) */}
      <section id="about" className="py-16 sm:py-20 bg-[#FAF9FC] dark:bg-[#160B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
              01. About Me
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1E1336] dark:text-white">
              Engineering Foundations &amp; Builder Mindset
            </h2>
            <p className="text-base text-[#4D3F6B] dark:text-purple-100/80 leading-relaxed">
              {HARSH_PROFILE.aboutSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bento-3d-card rounded-2xl bg-white/85 dark:bg-[#21113F]/85 backdrop-blur-md border border-[#E6DFEF] dark:border-white/12 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#21113F] dark:bg-[#F97316]/20 text-[#F97316] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#1E1336] dark:text-white">
                Biography &amp; Profile
              </h3>
              <p className="text-sm text-[#53466F] dark:text-purple-100/80 leading-relaxed">
                {EDUCATION_DATA.degree} undergraduate in {HARSH_PROFILE.location}, focused on writing structured, maintainable full-stack code and solving practical engineering problems.
              </p>
            </div>

            <div className="bento-3d-card rounded-2xl bg-white/85 dark:bg-[#21113F]/85 backdrop-blur-md border border-[#E6DFEF] dark:border-white/12 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F97316] text-white flex items-center justify-center">
                <Languages className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#1E1336] dark:text-white">
                Languages &amp; Location
              </h3>
              <p className="text-sm text-[#53466F] dark:text-purple-100/80 leading-relaxed">
                Fluent communication in{' '}
                <strong className="text-[#1E1336] dark:text-white">
                  {HARSH_PROFILE.languages.join(', ')}
                </strong>
                . Based in {HARSH_PROFILE.location}.
              </p>
            </div>

            <div className="bento-3d-card rounded-2xl bg-white/85 dark:bg-[#21113F]/85 backdrop-blur-md border border-[#E6DFEF] dark:border-white/12 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#21113F] dark:bg-purple-500/25 text-amber-300 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#1E1336] dark:text-white">
                Focus Areas
              </h3>
              <p className="text-sm text-[#53466F] dark:text-purple-100/80 leading-relaxed">
                Full-stack React + Python applications, RESTful Flask &amp; FastAPI backends, Data Structures &amp; Algorithms in C++, and applied AI workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Education Bento */}
      <section
        id="education"
        className="py-16 bg-white dark:bg-[#1B0E38] border-y border-[#E6DFEF] dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
              02. Academic Record
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl bg-[#FAF9FC] dark:bg-[#21113F] border border-[#E2D9F0] dark:border-white/12 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono uppercase tracking-wider text-[#F97316] font-bold tabular-nums">
                  {EDUCATION_DATA.period}
                </span>
                <span className="font-semibold text-[#4D3F6B] dark:text-purple-200/80">
                  {EDUCATION_DATA.location}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#1E1336] dark:text-white">
                {EDUCATION_DATA.degree}
              </h3>

              <dl className="space-y-2.5 text-sm pt-2">
                <div className="flex flex-wrap justify-between gap-2 border-b border-[#E6DFEF] dark:border-white/10 pb-2">
                  <dt className="text-[#6B5D87] dark:text-purple-200/75 inline-flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#F97316]" />
                    <span>College</span>
                  </dt>
                  <dd className="font-semibold text-right">{EDUCATION_DATA.college}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#6B5D87] dark:text-purple-200/75">University</dt>
                  <dd className="font-semibold text-right">{EDUCATION_DATA.university}</dd>
                </div>
              </dl>

              <div className="pt-3 space-y-3">
                {EDUCATION_DATA.milestones.map((m) => (
                  <div
                    key={m.period}
                    className="rounded-2xl bg-white dark:bg-[#160B2E] border border-[#E6DFEF] dark:border-white/10 p-4"
                  >
                    <p className="text-xs font-mono font-bold text-[#F97316]">
                      {m.period} · {m.title}
                    </p>
                    <p className="text-sm text-[#52466B] dark:text-purple-100/80 mt-1 leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bento-3d-card rounded-3xl bg-gradient-to-br from-[#21113F] to-[#160B2E] text-white p-7 border border-purple-400/20 shadow-lg flex-1 flex flex-col justify-center">
                <p className="text-xs font-mono uppercase tracking-widest text-amber-300">
                  Cumulative CGPA
                </p>
                <p className="font-display text-5xl font-extrabold text-[#F97316] mt-2 tabular-nums">
                  {EDUCATION_DATA.cgpa}
                </p>
                <p className="text-sm text-purple-100/80 mt-2">
                  First-Year B.Tech Computer Engineering standing under SPPU.
                </p>
              </div>

              <div className="bento-3d-card rounded-3xl bg-white dark:bg-[#21113F] border border-[#E2D9F0] dark:border-white/12 p-7 shadow-xs flex-1 flex flex-col justify-center">
                <p className="text-xs font-mono uppercase tracking-widest text-[#6B5D87] dark:text-purple-200/75">
                  Best Semester SGPA
                </p>
                <p className="font-display text-5xl font-extrabold text-[#21113F] dark:text-white mt-2 tabular-nums">
                  {EDUCATION_DATA.sgpa}
                </p>
                <p className="text-sm text-[#52466B] dark:text-purple-100/80 mt-2">
                  Strong performance across core engineering, programming, and applied mathematics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Technical Skills Bento Matrix */}
      <section id="skills" className="py-16 sm:py-20 bg-[#FAF9FC] dark:bg-[#160B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
              03. Capabilities
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
              Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="bento-3d-card rounded-2xl bg-white/90 dark:bg-[#21113F]/90 backdrop-blur-md border border-[#E4DCF0] dark:border-white/12 p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#1E1336] dark:text-white">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#6B5D87] dark:text-purple-200/75 mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#21113F]/8 dark:bg-white/10 text-[#21113F] dark:text-[#F97316] flex items-center justify-center shrink-0">
                    {cat.id === 'programming' ? (
                      <Terminal className="w-4 h-4" />
                    ) : (
                      <Code2 className="w-4 h-4" />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl bg-[#FAF9FC] dark:bg-[#160B2E]/85 border border-[#EBE4F4] dark:border-white/10 p-3.5 hover:border-[#F97316]/60 transition-colors"
                    >
                      <p className="text-sm font-bold text-[#1E1336] dark:text-white">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#5E507B] dark:text-purple-200/80 mt-1 leading-snug">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Projects (Larger Bento Grid Cards) + All Projects */}
      <section
        id="projects"
        className="py-16 sm:py-20 bg-white dark:bg-[#1B0E38] border-y border-[#E6DFEF] dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Featured Live Projects */}
          <div className="space-y-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
                04. Featured Applications
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
                Featured Projects
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bento-3d-card rounded-3xl bg-gradient-to-br from-[#21113F] to-[#160B2E] text-white border border-purple-400/20 p-6 sm:p-7 flex flex-col justify-between shadow-lg"
                >
                  <div className="space-y-4">
                    <ProjectVisual visualKey={project.visualKey} dark />

                    <div className="space-y-2">
                      <p className="text-xs font-mono text-amber-300">
                        {project.type} · {project.status}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm text-purple-100/85 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <p className="text-xs font-mono text-purple-200/80">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/12 flex flex-wrap items-center gap-2.5">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <GitHubLogo className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/12 text-purple-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Case Details</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* All Projects Including Planned Concept */}
          <div id="all-projects" className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
                05. Complete Index
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
                All Projects &amp; Prototypes
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PROJECTS_DATA.map((project) => (
                <article
                  key={project.id}
                  className="bento-3d-card rounded-2xl bg-[#FAF9FC] dark:bg-[#21113F] border border-[#E4DCF0] dark:border-white/12 p-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <ProjectVisual visualKey={project.visualKey} dark={isDark} />

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono font-semibold text-[#EA580C] dark:text-amber-300">
                        {project.type} · {project.status}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#1E1336] dark:text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#52466B] dark:text-purple-100/80 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <p className="text-xs font-mono text-[#6B5D87] dark:text-purple-200/75">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E6DFEF] dark:border-white/10 flex flex-wrap items-center gap-2">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#21113F] dark:bg-white/12 hover:bg-[#2E1858] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <GitHubLogo className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D8CEEB] dark:border-white/20 bg-white dark:bg-white/5 hover:bg-[#F4EFFB] dark:hover:bg-white/10 text-[#1E1336] dark:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Details</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Certificates & Credentials (No Upload Preview) */}
      <section id="certificates" className="py-16 sm:py-20 bg-[#FAF9FC] dark:bg-[#160B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
                06. Verified Training
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
                Certificates &amp; Credentials
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter certificates by category"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white dark:bg-[#21113F] border border-[#E4DCF0] dark:border-white/12"
            >
              {CERT_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={certFilter === cat}
                  onClick={() => setCertFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    certFilter === cat
                      ? 'bg-[#21113F] dark:bg-[#F97316] text-white'
                      : 'text-[#52466B] dark:text-purple-200/80 hover:text-[#1E1336] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((cert) => (
              <div
                key={cert.id}
                className="bento-3d-card rounded-2xl bg-white dark:bg-[#21113F] border border-[#E4DCF0] dark:border-white/12 p-5 flex flex-col justify-between shadow-2xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#EA580C] dark:text-amber-300 font-semibold">
                    <span>{cert.category}</span>
                    <FileCheck2 className="w-4 h-4 shrink-0" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1E1336] dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#4D3F6B] dark:text-purple-200">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-[#6B5D87] dark:text-purple-200/75">
                    {cert.credentialDetail}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EEE8F6] dark:border-white/10 flex flex-wrap items-center gap-2">
                  {cert.fileUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#21113F] dark:bg-white/12 hover:bg-[#31185E] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </button>

                      <a
                        href={cert.fileUrl}
                        download={cert.downloadName || 'certificate'}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Achievements & Experience */}
      <section
        id="achievements"
        className="py-16 bg-white dark:bg-[#1B0E38] border-y border-[#E6DFEF] dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
              07. Milestones &amp; Experience
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
              Achievements &amp; Internships
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                className="bento-3d-card rounded-2xl bg-[#FAF9FC] dark:bg-[#21113F] border border-[#E4DCF0] dark:border-white/12 p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#EA580C] dark:text-amber-300">
                    {ach.metric}
                  </span>
                  <Trophy className="w-4 h-4 text-[#21113F] dark:text-[#F97316]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#1E1336] dark:text-white">
                  {ach.title}
                </h3>
                <p className="text-sm text-[#52466B] dark:text-purple-100/80 leading-relaxed">
                  {ach.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GitHub Profile & Coding Journey */}
      <section id="journey" className="py-16 sm:py-20 bg-[#FAF9FC] dark:bg-[#160B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
              08. Open Source &amp; Progression
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
              GitHub Profile &amp; Coding Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* GitHub Profile + Public Repositories */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-gradient-to-br from-[#21113F] to-[#160B2E] text-white border border-purple-400/20 p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
                      <GitHubLogo className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-amber-300">GitHub Profile</p>
                      <p className="font-display text-lg font-bold">
                        @{CODING_JOURNEY_DATA.githubHandle}
                      </p>
                    </div>
                  </div>
                  <a
                    href={CODING_JOURNEY_DATA.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Visit Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-sm text-purple-100/80 leading-relaxed">
                  Public repositories featuring full-stack Flask, FastAPI, React, TypeScript, and SQLite applications.
                </p>

                <div className="space-y-3 pt-2">
                  {CODING_JOURNEY_DATA.repositories.map((repo) => (
                    <div
                      key={repo.name}
                      className="rounded-2xl bg-white/6 border border-white/12 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-white">
                          <FolderGit2 className="w-4 h-4 text-[#F97316]" />
                          <span>{repo.name}</span>
                        </span>
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-amber-300 hover:underline inline-flex items-center gap-1"
                        >
                          <span>Repo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-xs text-purple-100/80">{repo.summary}</p>
                      <p className="text-[11px] font-mono text-purple-200/70">{repo.stack}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Engineering Timeline */}
            <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#21113F] border border-[#E4DCF0] dark:border-white/12 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B5D87] dark:text-purple-200/80">
                <GitBranch className="w-4 h-4 text-[#F97316]" />
                <span>Chronological Engineering Progression</span>
              </div>

              <div className="space-y-4">
                {CODING_JOURNEY_DATA.timeline.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-2xl bg-[#FAF9FC] dark:bg-[#160B2E] border border-[#EBE4F4] dark:border-white/10 p-4 sm:p-5 space-y-1.5"
                  >
                    <p className="font-mono text-xs font-bold text-[#F97316]">
                      {step.phase}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#1E1336] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#52466B] dark:text-purple-100/80 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Resume Section */}
      <section
        id="resume"
        className="py-16 bg-white dark:bg-[#1B0E38] border-t border-[#E6DFEF] dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ResumeSectionBlock
            variant="royal-purple"
            resumeStatus={resumeStatus}
            onUnavailableClick={onResumeUnavailableClick}
            onViewResumeClick={onViewResumeClick}
          />
        </div>
      </section>

      {/* 11. Contact Section (Real Links + Google Contacts + Mailto Draft) */}
      <section
        id="contact"
        className="py-16 bg-[#FAF9FC] dark:bg-[#160B2E] border-t border-[#E6DFEF] dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F97316] font-semibold">
              09. Get In Touch
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight mt-1 text-[#1E1336] dark:text-white">
              Contact Harsh Patil
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#21113F] to-[#160B2E] text-white border border-purple-400/20 p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <h3 className="font-display text-xl font-bold flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#F97316]" />
                  <span>Direct Contact Details</span>
                </h3>

                <div className="space-y-3 text-sm">
                  <a
                    href={`mailto:${HARSH_PROFILE.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/8 hover:bg-white/14 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span className="truncate">{HARSH_PROFILE.email}</span>
                  </a>

                  <a
                    href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/8 hover:bg-white/14 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span className="tabular-nums">{HARSH_PROFILE.phone}</span>
                  </a>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/8">
                    <MapPin className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span>{HARSH_PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/15">
                <p className="text-xs font-mono uppercase tracking-wider text-purple-200">
                  Instant Messaging &amp; Socials
                </p>
                <WhatsAppCtaButton
                  label="Message on WhatsApp"
                  size="lg"
                  className="w-full"
                />

                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <a
                    href={HARSH_PROFILE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold"
                  >
                    <LinkedInLogo className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={HARSH_PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold"
                  >
                    <GitHubLogo className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={HARSH_PROFILE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold"
                  >
                    <InstagramLogo className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl bg-white dark:bg-[#21113F] border border-[#E4DCF0] dark:border-white/12 p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold text-[#1E1336] dark:text-white">
                  Compose Email Draft
                </h3>
                <p className="text-xs text-[#6B5D87] dark:text-purple-200/75 mt-1 mb-4">
                  Opens your default email client pre-addressed to {HARSH_PROFILE.email}.
                </p>
                <SendMessageForm dark={isDark} />
              </div>

              <GoogleContactsPanel dark={isDark} />
            </div>
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-[#160B2E] text-purple-100/85 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-semibold text-white">
            © {new Date().getFullYear()} {HARSH_PROFILE.fullName} · {EDUCATION_DATA.degree} · {HARSH_PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="/designs"
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-white transition-colors font-semibold"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>5 Individual Designs &amp; ZIPs</span>
            </a>
            <a
              href={HARSH_PROFILE.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors font-semibold"
            >
              WhatsApp
            </a>
            <a
              href={HARSH_PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F97316] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={HARSH_PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F97316] transition-colors"
            >
              GitHub
            </a>
            <a
              href={HARSH_PROFILE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F97316] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      <ScrollToTopButton className="bg-[#21113F] hover:bg-[#F97316] text-white border border-white/20" />
    </div>
  );
};
