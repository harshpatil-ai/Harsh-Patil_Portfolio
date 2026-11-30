import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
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

const CORP_LINKS = [
  { label: 'Summary', href: '#cp-about' },
  { label: 'Education', href: '#cp-education' },
  { label: 'Skills', href: '#cp-skills' },
  { label: 'Projects', href: '#cp-projects' },
  { label: 'Certificates', href: '#cp-certificates' },
  { label: 'Achievements', href: '#cp-achievements' },
  { label: 'Contact', href: '#cp-contact' },
];

export const CorporateTheme: React.FC<ThemeProps> = ({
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
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Executive Navy Header */}
      <header className="sticky top-0 z-40 bg-[#0F274A] text-white border-b border-blue-900/60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#cp-hero"
            className="flex items-center gap-2.5 font-display font-bold text-sm sm:text-base tracking-tight whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center text-xs font-extrabold">
              HP
            </span>
            <span>{HARSH_PROFILE.fullName}</span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {CORP_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-semibold text-blue-100/85 hover:text-white transition-colors whitespace-nowrap shrink-0"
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg bg-white/10"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[#0B1E3B] border-t border-white/10 px-4 py-3 space-y-2">
            {CORP_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-xs font-semibold text-blue-100"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Executive Hero */}
      <section id="cp-hero" className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5"
          >
            <AnimatedHeroTagline variant="corporate" />

            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0F274A] tracking-tight leading-[1.1]">
              {HARSH_PROFILE.fullName}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {HARSH_PROFILE.shortIntro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#cp-projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F274A] hover:bg-[#173A6E] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#cp-contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>

              <WhatsAppCtaButton label="WhatsApp Me" size="md" className="rounded-lg!" />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800"
              >
                <LinkedInLogo className="w-4 h-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <TtsAudioButton
                id="corp-bio"
                text={HARSH_PROFILE.voiceBioScript}
                label="Recruiter Audio Summary"
                speech={speech}
                className="border border-blue-200 bg-blue-50 hover:bg-blue-100 text-[#0F274A] rounded-lg!"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex justify-center">
            <ProfilePhotoFrame theme="corporate" photoState={photoState} />
          </div>
        </div>
      </section>

      {/* Executive Summary / About */}
      <section id="cp-about" className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Executive Summary
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F274A]">
              About Me
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {HARSH_PROFILE.aboutSummary}
            </p>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-[#0F274A] text-white p-6 sm:p-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
              Candidate Brief
            </p>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-3 border-b border-white/15 pb-2">
                <dt className="text-blue-200">Location</dt>
                <dd className="font-semibold text-right">{HARSH_PROFILE.location}</dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/15 pb-2">
                <dt className="text-blue-200">Languages</dt>
                <dd className="font-semibold text-right">
                  {HARSH_PROFILE.languages.join(', ')}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-blue-200">Phone</dt>
                <dd className="font-semibold text-right">{HARSH_PROFILE.phone}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="cp-education" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F274A]">
            Education
          </h2>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>{EDUCATION_DATA.period}</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0F274A]">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="text-sm font-semibold text-slate-800">
                {EDUCATION_DATA.college}
              </p>
              <p className="text-sm text-slate-600">
                {EDUCATION_DATA.university} · {EDUCATION_DATA.location}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
                <p className="text-xs font-semibold text-slate-500 uppercase">CGPA</p>
                <p className="font-display text-3xl font-extrabold text-[#0F274A] mt-1">
                  {EDUCATION_DATA.cgpa}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
                <p className="text-xs font-semibold text-slate-500 uppercase">SGPA</p>
                <p className="font-display text-3xl font-extrabold text-[#2563EB] mt-1">
                  {EDUCATION_DATA.sgpa}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="cp-skills" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F274A]">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-2xs space-y-4"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F274A]">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500">{cat.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl bg-slate-50 border border-slate-200/80 p-3"
                    >
                      <p className="text-sm font-bold text-slate-900">{skill.name}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="cp-projects" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F274A]">
            Projects
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS_DATA.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <ProjectVisual visualKey={project.visualKey} />
                  <div>
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {project.type} · {project.status}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0F274A] mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-slate-500">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F274A] text-white text-xs font-semibold"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="cp-certificates" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F274A]">
            Certificates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certManager.certificates.map((cert) => (
              <div
                key={cert.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#2563EB]">
                    {cert.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0F274A] mt-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-700 mt-1">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {cert.credentialDetail}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  {cert.fileUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F274A] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                      <a
                        href={cert.fileUrl}
                        download={cert.downloadName || 'certificate'}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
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
                      className="p-1.5 text-red-600 cursor-pointer"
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
      <section id="cp-achievements" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F274A]">
            Achievements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2563EB]">
                    {ach.metric}
                  </span>
                  <Trophy className="w-4 h-4 text-[#0F274A]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F274A]">
                  {ach.title}
                </h3>
                <p className="text-sm text-slate-600">{ach.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume */}
      <section id="cp-resume" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ResumeSectionBlock
            variant="corporate"
            resumeStatus={resumeStatus}
            onUnavailableClick={onResumeUnavailableClick}
            onViewResumeClick={onViewResumeClick}
          />
        </div>
      </section>

      {/* Contact */}
      <section id="cp-contact" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl bg-[#0F274A] text-white p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold">Contact Information</h2>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${HARSH_PROFILE.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10"
              >
                <Mail className="w-4 h-4 text-blue-300 shrink-0" />
                <span className="truncate">{HARSH_PROFILE.email}</span>
              </a>
              <a
                href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10"
              >
                <Phone className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{HARSH_PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10">
                <MapPin className="w-4 h-4 text-blue-300 shrink-0" />
                <span>{HARSH_PROFILE.location}</span>
              </div>
            </div>

            <WhatsAppCtaButton
              label="Message on WhatsApp"
              size="lg"
              className="w-full rounded-lg!"
            />

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/10 text-xs font-semibold"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/10 text-xs font-semibold"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={HARSH_PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/10 text-xs font-semibold"
              >
                <InstagramLogo className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs">
              <SendMessageForm accentBgClass="bg-[#0F274A] hover:bg-[#193B6E] text-white rounded-lg!" />
            </div>
            <GoogleContactsPanel />
          </div>
        </div>
      </section>

      <footer className="bg-[#0F274A] text-blue-100/85 py-8 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {HARSH_PROFILE.fullName}</span>
          <span>{HARSH_PROFILE.email} · {HARSH_PROFILE.phone}</span>
        </div>
      </footer>

      <ScrollToTopButton className="bg-[#0F274A] hover:bg-[#193B6E] text-white border border-blue-300/30" />
    </div>
  );
};
