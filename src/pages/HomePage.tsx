import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Bot,
  Box,
  Briefcase,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  AnimatedCounter,
  CorporateCard,
  HeroWordReveal,
  SectionReveal,
  TypewriterRole,
} from '../components/CorporateMotion';
import {
  CertificatePreviewModal,
  ProjectDetailModal,
} from '../components/Modals';
import { PdfThumbnail } from '../components/PdfCanvasViewer';
import {
  CorporatePortraitFrame,
  ProjectMediaFrame,
  WhatsAppCtaButton,
} from '../components/SharedWidgets';
import {
  GitHubLogo,
  LinkedInLogo,
  SkillIcon,
} from '../components/TechIcons';
import { usePortfolioUI } from '../context/PortfolioUIContext';
import {
  CERTIFICATES_DATA,
  EDUCATION_DATA,
  HARSH_PROFILE,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
  type CertificateItem,
  type ProjectItem,
} from '../data/portfolioData';

export const HomePage: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { openAskAi } = usePortfolioUI();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const featuredCerts = CERTIFICATES_DATA.slice(0, 3);

  return (
    <div>
      {/* 1. Centered Cosmic Glass Hero */}
      <section className="relative pt-6 sm:pt-10 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Quick Social Icon Row */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-xl bg-white/90 dark:bg-[#061C26]/85 border border-slate-200 dark:border-teal-400/20 flex items-center justify-center text-slate-700 dark:text-teal-200 hover:border-teal-500 dark:hover:border-teal-300/60 hover:-translate-y-0.5 transition-all shadow-2xs"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-xl bg-white/90 dark:bg-[#061C26]/85 border border-slate-200 dark:border-teal-400/20 flex items-center justify-center text-slate-700 dark:text-teal-200 hover:border-teal-500 dark:hover:border-teal-300/60 hover:-translate-y-0.5 transition-all shadow-2xs"
              >
                <GitHubLogo className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${HARSH_PROFILE.email}`}
                aria-label="Email Harsh Patil"
                className="w-10 h-10 rounded-xl bg-white/90 dark:bg-[#061C26]/85 border border-slate-200 dark:border-teal-400/20 flex items-center justify-center text-slate-700 dark:text-teal-200 hover:border-teal-500 dark:hover:border-teal-300/60 hover:-translate-y-0.5 transition-all shadow-2xs"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-teal-700 dark:text-teal-300/90 bg-white/85 dark:bg-[#061C26]/75 border border-slate-200 dark:border-teal-400/20 px-3.5 py-2 rounded-xl">
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span>{EDUCATION_DATA.university}</span>
            </div>
          </motion.div>

          {/* Main Centered Cosmic Glass Hero Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 shadow-[0_24px_64px_-16px_rgba(2,12,20,0.55)] p-6 sm:p-10 lg:p-12"
          >
            {/* Subtle Cosmic Inner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[34rem] h-[20rem] rounded-full bg-teal-400/12 dark:bg-[#14B8A6]/12 blur-[110px]"
            />

            {/* Top Row inside Card: Compact Floating Stack Chip */}
            <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 mb-6 sm:mb-2">
              <div className="inline-flex items-center gap-3 rounded-2xl bg-slate-50/90 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/20 px-4 py-2.5 shadow-2xs">
                <span className="w-8 h-8 rounded-xl bg-teal-500/15 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-300 shrink-0">
                  <Code2 className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-slate-900 dark:text-white">
                    Full-Stack Dev
                  </p>
                  <p className="font-mono text-[11px] text-teal-700 dark:text-teal-300/90">
                    C++, React, Python, FastAPI
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-3 rounded-2xl bg-slate-50/90 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/20 px-4 py-2.5 shadow-2xs">
                <span className="w-8 h-8 rounded-xl bg-teal-500/15 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-300 shrink-0">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-slate-900 dark:text-white tabular-nums">
                    SY CGPA {EDUCATION_DATA.cgpa}
                  </p>
                  <p className="font-mono text-[11px] text-teal-700 dark:text-teal-300/90 tabular-nums">
                    SY SGPA {EDUCATION_DATA.sgpa}
                  </p>
                </div>
              </div>
            </div>

            {/* Center Portrait + Identity */}
            <div className="relative z-10 flex flex-col items-center text-center space-y-5">
              <CorporatePortraitFrame size="lg" />

              <div className="space-y-2.5 max-w-3xl">
                <HeroWordReveal
                  text={HARSH_PROFILE.fullName}
                  className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white justify-center"
                />

                <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-teal-700 dark:text-teal-300">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{HARSH_PROFILE.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{EDUCATION_DATA.degree}</span>
                </p>

                <div className="pt-0.5 text-base sm:text-lg font-display font-semibold text-slate-800 dark:text-slate-100">
                  <TypewriterRole
                    roles={[
                      HARSH_PROFILE.headline,
                      HARSH_PROFILE.role,
                      'C++ & React Software Engineer',
                      EDUCATION_DATA.university,
                    ]}
                  />
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed pt-1">
                  {HARSH_PROFILE.shortIntro}
                </p>
              </div>

              {/* Clean Rectangular Technical Highlight Row */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/20 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-100">
                  <Terminal className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>C++ · OOP &amp; DSA</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/20 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-100">
                  <Code2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>React &amp; TypeScript</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/20 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-100">
                  <Cpu className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>Python · Flask &amp; FastAPI</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/20 px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-100">
                  <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>Applied AI</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl bg-teal-500/10 dark:bg-teal-400/10 border border-teal-500/25 dark:border-teal-400/30 px-3.5 py-2 text-xs font-semibold text-teal-800 dark:text-teal-200 tabular-nums">
                  <Award className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>
                    {EDUCATION_DATA.cgpa} CGPA · {EDUCATION_DATA.sgpa} SGPA
                  </span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Action Row Directly Below Hero Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <a
              href={`${HARSH_PROFILE.resumeUrl}?download=1`}
              download={HARSH_PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/95 dark:bg-[#061C26]/90 hover:bg-white dark:hover:bg-[#092836] border border-slate-300 dark:border-teal-400/25 text-slate-900 dark:text-white text-sm font-semibold transition-all shadow-sm hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0" />
              <span>Download Resume</span>
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/95 dark:bg-[#061C26]/90 hover:bg-white dark:hover:bg-[#092836] border border-slate-300 dark:border-teal-400/25 text-slate-900 dark:text-white text-sm font-semibold transition-all shadow-sm hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0" />
              <span>Contact Me</span>
            </Link>

            <button
              type="button"
              onClick={openAskAi}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] hover:from-[#0D9488] hover:to-[#0891B2] text-white dark:text-[#02121A] text-sm font-bold shadow-[0_0_28px_-6px_rgba(20,184,166,0.75)] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <Bot className="w-4 h-4 shrink-0" />
              <span>Ask My AI</span>
            </button>

            <Link
              to="/studio-3d"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/95 dark:bg-[#061C26]/90 hover:bg-white dark:hover:bg-[#092836] border border-slate-300 dark:border-teal-400/25 text-slate-900 dark:text-white text-sm font-semibold transition-all shadow-sm hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Box className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0" />
              <span>3D Studio</span>
            </Link>
          </motion.div>

          {/* 4-Column Executive KPI Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-5 shadow-sm"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Academic Program
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1">
                {EDUCATION_DATA.degree}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {EDUCATION_DATA.university}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                SY Academic Standing
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
                <AnimatedCounter to={9.2} decimals={1} suffix="/10" /> CGPA ·{' '}
                <AnimatedCounter to={9.7} decimals={1} /> SGPA
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Second-Year SPPU Record
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Verified Credentials
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
                <AnimatedCounter to={CERTIFICATES_DATA.length} /> Certificates
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                NPTEL, Cisco, Adobe &amp; Internships
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-teal-700 dark:text-teal-300">
                Location
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1">
                {HARSH_PROFILE.location}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                DYPCOEI · Open to Internships
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Projects Preview */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
                Selected Engineering Work
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-300 hover:text-teal-700 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS_DATA.map((project, idx) => (
              <CorporateCard
                key={project.id}
                index={idx}
                className="group rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-5 flex flex-col justify-between shadow-sm hover:border-teal-500/50 dark:hover:border-teal-300/50 transition-all"
              >
                <div className="space-y-4">
                  <ProjectMediaFrame project={project} className="h-44" />
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {project.type} <span aria-hidden="true">·</span>{' '}
                      <span className="font-semibold text-teal-600 dark:text-teal-300">
                        {project.status}
                      </span>
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-slate-500 dark:text-teal-200/80">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-teal-400/15 flex flex-wrap items-center gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] text-xs font-bold transition-colors whitespace-nowrap"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-[#03121A] dark:hover:bg-[#0B2A38] text-white border border-slate-800 dark:border-teal-400/20 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-teal-400/25 hover:bg-slate-100 dark:hover:bg-teal-400/10 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                    <span>Details</span>
                  </button>
                </div>
              </CorporateCard>
            ))}
          </div>

          {/* Interactive 3D Engineering Showcase Invitation */}
          <SectionReveal delay={0.1}>
            <div className="rounded-2xl bg-gradient-to-r from-[#061C26] via-[#092937] to-[#0B3547] text-white p-6 sm:p-8 border border-teal-400/25 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md">
              <div className="flex items-start gap-4 max-w-2xl">
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-400/35 flex items-center justify-center shrink-0"
                >
                  <Layers className="w-6 h-6 text-teal-300" />
                </motion.div>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                    Real-Time WebGL · Three.js Interactive Model
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Explore the Interactive 3D Engineering Core
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                    Orbit, zoom, inspect sub-assemblies, switch studio material finishes, and scrub the exploded architectural view in real-time 3D.
                  </p>
                </div>
              </div>

              <motion.div
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="shrink-0"
              >
                <Link
                  to="/studio-3d"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-[#02121A] text-sm font-bold transition-colors whitespace-nowrap shadow-[0_0_24px_-6px_rgba(20,184,166,0.75)]"
                >
                  <Box className="w-4 h-4" />
                  <span>Open 3D Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 3. Skills Overview & Education Preview Split */}
      <section className="py-12 sm:py-16 border-y border-slate-200 dark:border-teal-400/15 bg-white/55 dark:bg-[#04141D]/70 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Skills Summary */}
          <SectionReveal className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
                  Technical Capabilities
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  Skills Overview
                </h2>
              </div>
              <Link
                to="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-300 hover:text-teal-700 dark:hover:text-teal-200 whitespace-nowrap"
              >
                <span>Full Skill Matrix</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.slice(0, 4).map((cat, idx) => (
                <CorporateCard
                  key={cat.id}
                  index={idx}
                  className="rounded-2xl bg-white/90 dark:bg-[#061C26]/80 border border-slate-200 dark:border-teal-400/20 p-5 space-y-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {cat.title}
                    </h3>
                    <Code2 className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0" />
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
                    {cat.skills.map((skill) => (
                      <li key={skill.name} className="flex items-center gap-2">
                        <SkillIcon
                          iconKey={skill.name}
                          className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300 shrink-0"
                        />
                        <span className="font-medium">{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </CorporateCard>
              ))}
            </div>
          </SectionReveal>

          {/* Education Preview */}
          <SectionReveal delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
                  Academic Record
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  Education
                </h2>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-300 hover:text-teal-700 dark:hover:text-teal-200 whitespace-nowrap"
              >
                <span>About &amp; Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#061C26] to-[#0B2D3D] text-white p-6 sm:p-7 space-y-5 border border-teal-400/25 shadow-md">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-teal-300">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>{EDUCATION_DATA.period}</span>
                </span>
                <span>Pune, India</span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="text-sm text-slate-200 mt-1">
                  {EDUCATION_DATA.college}
                </p>
                <p className="text-xs text-teal-200/90 mt-0.5">
                  {EDUCATION_DATA.university}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-teal-400/15">
                <div className="rounded-xl bg-[#03121A]/70 border border-teal-400/20 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                    CGPA (SY)
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums">
                    <AnimatedCounter to={9.2} decimals={1} suffix="/10" />
                  </p>
                </div>
                <div className="rounded-xl bg-[#03121A]/70 border border-teal-400/20 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                    SY SGPA
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums">
                    <AnimatedCounter to={9.7} decimals={1} />
                  </p>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-teal-300" />
                  <span>
                    <AnimatedCounter to={4} /> Verified Internships &amp; Training
                  </span>
                </span>
                <Link
                  to="/experience"
                  className="text-teal-300 hover:text-white font-semibold underline underline-offset-4"
                >
                  View Experience
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. Certificates Preview */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
                Verified Credentials
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Certificates Preview
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/gallery"
                className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
              >
                Open Gallery
              </Link>
              <Link
                to="/certificates"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-300 hover:text-teal-700 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
              >
                <span>All {CERTIFICATES_DATA.length} Certificates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCerts.map((cert, idx) => (
              <CorporateCard
                key={cert.id}
                index={idx}
                className="rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 overflow-hidden flex flex-col justify-between shadow-sm hover:border-teal-500/50 dark:hover:border-teal-300/50 transition-all"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="w-full h-44 bg-slate-100 dark:bg-[#03121A] border-b border-slate-200 dark:border-teal-400/15 overflow-hidden block cursor-pointer"
                  >
                    <PdfThumbnail url={cert.fileUrl} title={cert.title} />
                  </button>
                  <div className="p-5 space-y-1.5">
                    <p className="font-mono text-[11px] text-teal-600 dark:text-teal-300 font-medium">
                      {cert.category}
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cert.credentialDetail}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-teal-400/15 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-[#03121A] dark:hover:bg-[#0B2A38] text-white border border-slate-800 dark:border-teal-400/20 text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-teal-400" />
                    <span>Preview</span>
                  </button>
                  <a
                    href={cert.fileUrl}
                    download={cert.downloadName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-teal-400/25 hover:bg-slate-100 dark:hover:bg-teal-400/10 text-slate-800 dark:text-slate-100 text-xs font-semibold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </CorporateCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Executive Contact Call-to-Action */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="rounded-2xl bg-gradient-to-r from-[#061C26] via-[#092A38] to-[#0B3648] text-white p-8 sm:p-10 border border-teal-400/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-md">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs text-teal-300 inline-flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Open to Software Development &amp; Internship Opportunities</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Ready to collaborate or discuss an engineering role?
              </h2>
              <p className="text-sm text-slate-200/90 leading-relaxed">
                Reach out directly via email, phone, WhatsApp, or ask Harsh&apos;s AI assistant to inspect project stacks and verified internship credentials.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openAskAi}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-[#02121A] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Bot className="w-4 h-4" />
                <span>Ask AI</span>
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-teal-400/30 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Open Contact Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppCtaButton label="Message on WhatsApp" size="md" />
            </div>
          </SectionReveal>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificatePreviewModal
        certificate={previewCert}
        onClose={() => setPreviewCert(null)}
      />
    </div>
  );
};
