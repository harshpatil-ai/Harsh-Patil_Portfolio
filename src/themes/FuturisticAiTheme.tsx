import React, { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  Mail,
  MapPin,
  Menu,
  Phone,
  Terminal,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ACHIEVEMENTS_DATA,
  EDUCATION_DATA,
  HARSH_PROFILE,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import {
  AnimatedHeroTagline,
  GoogleContactsPanel,
  ProfilePhotoFrame,
  ProjectVisual,
  ResumeSectionBlock,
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

const NAV = [
  { label: 'About', href: '#ai-about' },
  { label: 'Education', href: '#ai-education' },
  { label: 'Skills', href: '#ai-skills' },
  { label: 'Projects', href: '#ai-projects' },
  { label: 'Certificates', href: '#ai-certificates' },
  { label: 'Achievements', href: '#ai-achievements' },
  { label: 'Contact', href: '#ai-contact' },
];

export const FuturisticAiTheme: React.FC<ThemeProps> = ({
  photoState,
  certManager,
  resumeStatus,
  speech,
  onResumeUnavailableClick,
  onViewResumeClick,
  onSelectProject,
  onPreviewCertificate,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleResume = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!resumeStatus.available) {
      onResumeUnavailableClick();
      return;
    }
    void resumeStatus.downloadResume();
  };

  return (
    <div className="min-h-screen bg-[#050814] bg-cyber-grid text-slate-100 pb-20">
      {/* Cyber Navbar */}
      <header className="sticky top-0 z-40 bg-[#050814]/88 backdrop-blur-xl border-b border-cyan-400/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#ai-hero"
            className="flex items-center gap-2.5 font-mono text-sm font-bold tracking-wider text-cyan-300 whitespace-nowrap shrink-0"
          >
            <Terminal className="w-4 h-4 text-purple-400" />
            <span>HP // FULLSTACK.AI</span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={resumeStatus.resumeUrl}
              download={resumeStatus.filename}
              onClick={handleResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 text-xs font-bold transition-all hover:brightness-110 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-xl border border-cyan-400/30 text-cyan-300"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-cyan-400/20 bg-[#070B1C] px-4 py-4 space-y-2">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 font-mono text-xs text-slate-200 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="ai-hero" className="relative py-16 sm:py-24 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/15 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <AnimatedHeroTagline variant="futuristic-ai" />

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-white via-cyan-100 to-purple-300 bg-clip-text text-transparent">
              {HARSH_PROFILE.fullName}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {HARSH_PROFILE.shortIntro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#ai-projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-slate-950 text-sm font-bold transition-all hover:brightness-110 shadow-[0_0_25px_rgba(34,211,238,0.35)] whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ai-contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-cyan-400/40 bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-200 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>

              <WhatsAppCtaButton label="WhatsApp Direct" size="md" />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:border-cyan-400/50 text-xs font-mono text-slate-200"
              >
                <LinkedInLogo className="w-4 h-4 text-cyan-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:border-purple-400/50 text-xs font-mono text-slate-200"
              >
                <GitHubLogo className="w-4 h-4 text-purple-300" />
                <span>GitHub</span>
              </a>
              <TtsAudioButton
                id="ai-bio"
                text={HARSH_PROFILE.voiceBioScript}
                label="Synth Voice Intro"
                speech={speech}
                className="border border-purple-400/35 bg-purple-500/15 hover:bg-purple-500/25 text-purple-200"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex justify-center">
            <ProfilePhotoFrame theme="futuristic-ai" photoState={photoState} />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="ai-about" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-2xl bg-[#0B1126]/90 border border-cyan-400/25 p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              // 01. ABOUT ME
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Full-Stack Engineering &amp; Applied AI
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {HARSH_PROFILE.aboutSummary}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0B1126]/90 border border-purple-400/25 p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-300">
              // TELEMETRY PROFILE
            </p>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <dt className="text-slate-400">Location</dt>
                <dd className="font-semibold text-right">{HARSH_PROFILE.location}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <dt className="text-slate-400">Languages</dt>
                <dd className="font-semibold text-right">
                  {HARSH_PROFILE.languages.join(' · ')}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Primary Track</dt>
                <dd className="font-semibold text-cyan-300 text-right">
                  {HARSH_PROFILE.role}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="ai-education" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              // 02. EDUCATION
            </p>
            <h2 className="font-display text-3xl font-bold mt-1">
              Academic Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-2xl bg-[#0B1126]/90 border border-cyan-400/25 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-cyan-300">
                <span>{EDUCATION_DATA.degree}</span>
                <span>{EDUCATION_DATA.period}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {EDUCATION_DATA.college}
              </h3>
              <p className="text-sm text-slate-300">
                {EDUCATION_DATA.university} · {EDUCATION_DATA.location}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {EDUCATION_DATA.milestones.map((m) => (
                  <div
                    key={m.period}
                    className="rounded-xl bg-white/5 border border-white/10 p-4"
                  >
                    <p className="font-mono text-xs text-purple-300">
                      {m.period} · {m.title}
                    </p>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/15 border border-cyan-400/40 p-6 flex flex-col justify-center">
                <p className="font-mono text-xs text-cyan-300">CGPA SCORE</p>
                <p className="font-display text-4xl font-extrabold text-white mt-2">
                  {EDUCATION_DATA.cgpa}
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-600/15 border border-purple-400/40 p-6 flex flex-col justify-center">
                <p className="font-mono text-xs text-purple-300">SGPA SCORE</p>
                <p className="font-display text-4xl font-extrabold text-white mt-2">
                  {EDUCATION_DATA.sgpa}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="ai-skills" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              // 03. CAPABILITY MATRIX
            </p>
            <h2 className="font-display text-3xl font-bold mt-1">
              Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-[#0B1126]/90 border border-white/12 p-6 space-y-4 hover:border-cyan-400/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{cat.subtitle}</p>
                  </div>
                  <Cpu className="w-5 h-5 text-cyan-300" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl bg-white/5 border border-white/10 p-3.5"
                    >
                      <p className="font-mono text-sm font-bold text-cyan-300">
                        {skill.name}
                      </p>
                      <p className="text-xs text-slate-300 mt-1">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="ai-projects" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              // 04. SYSTEM MODULES
            </p>
            <h2 className="font-display text-3xl font-bold mt-1">Projects</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS_DATA.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl bg-[#0B1126]/95 border border-cyan-400/20 p-5 flex flex-col justify-between hover:border-purple-400/50 transition-colors"
              >
                <div className="space-y-4">
                  <ProjectVisual visualKey={project.visualKey} dark />
                  <div>
                    <p className="font-mono text-[11px] text-cyan-300">
                      {project.type} · {project.status}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-purple-300">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/20 bg-white/8 text-white text-xs font-semibold"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-purple-400/35 bg-purple-500/15 text-purple-200 text-xs font-semibold cursor-pointer"
                  >
                    <span>Inspect</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="ai-certificates" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              // 05. VERIFIED CREDENTIALS
            </p>
            <h2 className="font-display text-3xl font-bold mt-1">
              Certificates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certManager.certificates.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl bg-[#0B1126]/90 border border-white/12 p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-[11px] text-cyan-300">
                    {cert.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white mt-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-purple-300 mt-1">{cert.issuer}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {cert.credentialDetail}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                  {cert.fileUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/15 border border-cyan-400/35 text-cyan-200 text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                      <a
                        href={cert.fileUrl}
                        download={cert.downloadName || 'certificate'}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-400/35 text-purple-200 text-xs font-semibold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    </>
                  )}
                  {cert.isUserUploaded && (
                    <button
                      type="button"
                      onClick={() => certManager.removeUploadedCertificate(cert.id)}
                      className="p-1.5 text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="ai-achievements" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              // 06. ACHIEVEMENTS
            </p>
            <h2 className="font-display text-3xl font-bold mt-1">
              Milestones &amp; Honors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                className="rounded-2xl bg-[#0B1126]/90 border border-purple-400/25 p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                  <span>{ach.metric}</span>
                  <Trophy className="w-4 h-4 text-purple-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {ach.title}
                </h3>
                <p className="text-sm text-slate-300">{ach.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume */}
      <section id="ai-resume" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ResumeSectionBlock
            variant="futuristic-ai"
            resumeStatus={resumeStatus}
            onUnavailableClick={onResumeUnavailableClick}
            onViewResumeClick={onViewResumeClick}
          />
        </div>
      </section>

      {/* Contact */}
      <section id="ai-contact" className="py-16 border-t border-cyan-400/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl bg-[#0B1126]/95 border border-cyan-400/25 p-6 sm:p-8 space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                // 07. CONNECT
              </p>
              <h2 className="font-display text-3xl font-bold text-white mt-1">
                Direct Channels
              </h2>
            </div>

            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${HARSH_PROFILE.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40"
              >
                <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="truncate">{HARSH_PROFILE.email}</span>
              </a>
              <a
                href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40"
              >
                <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>{HARSH_PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <MapPin className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>{HARSH_PROFILE.location}</span>
              </div>
            </div>

            <WhatsAppCtaButton
              label="Chat on WhatsApp"
              size="lg"
              className="w-full"
            />

            <div className="grid grid-cols-3 gap-2 pt-2">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-mono hover:border-cyan-400/50"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-mono hover:border-purple-400/50"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={HARSH_PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-mono hover:border-pink-400/50"
              >
                <InstagramLogo className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-[#0B1126]/95 border border-purple-400/25 p-6 sm:p-8">
              <SendMessageForm
                dark
                accentBgClass="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110"
              />
            </div>
            <GoogleContactsPanel dark />
          </div>
        </div>
      </section>

      <footer className="border-t border-cyan-400/20 py-8 text-xs font-mono text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {HARSH_PROFILE.fullName}</span>
          <span>{HARSH_PROFILE.headline} · {HARSH_PROFILE.role}</span>
        </div>
      </footer>

      <ScrollToTopButton className="bg-cyan-400 hover:bg-cyan-300 text-slate-950 border border-cyan-200" />
    </div>
  );
};
