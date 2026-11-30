import React, { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Eye,
  Mail,
  MapPin,
  Menu,
  Phone,
  Trash2,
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

const LINKS = [
  { label: 'About', href: '#ml-about' },
  { label: 'Education', href: '#ml-education' },
  { label: 'Skills', href: '#ml-skills' },
  { label: 'Projects', href: '#ml-projects' },
  { label: 'Certificates', href: '#ml-certificates' },
  { label: 'Achievements', href: '#ml-achievements' },
  { label: 'Contact', href: '#ml-contact' },
];

export const MinimalLuxuryTheme: React.FC<ThemeProps> = ({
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
    <div className="min-h-screen bg-[#FAF7F2] text-[#111111] pb-20">
      {/* Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#111111]/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#ml-hero"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            Harsh Pramod Patil
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs uppercase tracking-[0.14em] text-[#5C5449] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={resumeStatus.resumeUrl}
              download={resumeStatus.filename}
              onClick={handleResume}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 border border-[#111111]/20"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-[#111111]/12 bg-[#FAF7F2] px-5 py-4 space-y-2">
            {LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-xs uppercase tracking-[0.14em] text-[#111111]"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="ml-hero" className="py-16 sm:py-24 border-b border-[#111111]/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <AnimatedHeroTagline variant="minimal-luxury" />

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.06] text-[#111111]">
              {HARSH_PROFILE.fullName}
            </h1>

            <p className="text-base sm:text-lg text-[#4B443C] leading-relaxed max-w-xl">
              {HARSH_PROFILE.shortIntro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#ml-projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#ml-contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#111111] hover:bg-[#EFE9DF] text-[#111111] text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                <span>Contact Me</span>
              </a>

              <WhatsAppCtaButton label="WhatsApp" size="md" className="rounded-none!" />
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.14em] text-[#4B443C]">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#111111]"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#111111]"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <TtsAudioButton
                id="ml-bio"
                text={HARSH_PROFILE.voiceBioScript}
                label="Audio Monograph"
                speech={speech}
                className="rounded-none! border border-[#111111]/25 bg-[#EFE9DF] hover:bg-[#E5DDD0] text-[#111111]"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex justify-center">
            <ProfilePhotoFrame theme="minimal-luxury" photoState={photoState} />
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="ml-about" className="py-16 sm:py-20 border-b border-[#111111]/12 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
              01 · Profile
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight">About Me</h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-lg text-[#2F2A24] leading-relaxed">
              {HARSH_PROFILE.aboutSummary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#111111]/12">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#6E655A]">
                  Location
                </p>
                <p className="text-sm font-medium mt-1">{HARSH_PROFILE.location}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#6E655A]">
                  Languages
                </p>
                <p className="text-sm font-medium mt-1">
                  {HARSH_PROFILE.languages.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#6E655A]">
                  Discipline
                </p>
                <p className="text-sm font-medium mt-1">{HARSH_PROFILE.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="ml-education" className="py-16 sm:py-20 border-b border-[#111111]/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
              02 · Academics
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight">Education</h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-[#111111]/15 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl font-normal">
                  {EDUCATION_DATA.degree}
                </h3>
                <span className="font-mono text-xs text-[#6E655A]">
                  {EDUCATION_DATA.period}
                </span>
              </div>
              <p className="text-sm font-medium text-[#2F2A24]">
                {EDUCATION_DATA.college} · {EDUCATION_DATA.university}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#111111]/10">
                <div className="bg-[#FAF7F2] p-4 border border-[#111111]/10">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#6E655A]">
                    CGPA
                  </p>
                  <p className="font-serif text-3xl mt-1">{EDUCATION_DATA.cgpa}</p>
                </div>
                <div className="bg-[#FAF7F2] p-4 border border-[#111111]/10">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#6E655A]">
                    SGPA
                  </p>
                  <p className="font-serif text-3xl mt-1">{EDUCATION_DATA.sgpa}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="ml-skills" className="py-16 sm:py-20 border-b border-[#111111]/12 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
              03 · Craft &amp; Tooling
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight mt-1">
              Technical Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="border-t border-[#111111] pt-5 space-y-4"
              >
                <div>
                  <h3 className="font-serif text-xl">{cat.title}</h3>
                  <p className="text-xs text-[#6E655A] mt-0.5">{cat.subtitle}</p>
                </div>
                <ul className="space-y-2.5">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#111111]/10 pb-2 text-sm"
                    >
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-xs text-[#6E655A]">{skill.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="ml-projects" className="py-16 sm:py-20 border-b border-[#111111]/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
              04 · Selected Works
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight mt-1">
              Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS_DATA.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-[#111111]/15 p-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <ProjectVisual visualKey={project.visualKey} />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E655A]">
                      {project.type} · {project.status}
                    </p>
                    <h3 className="font-serif text-2xl font-normal mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#4B443C] mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-[#6E655A]">
                    {project.technologies.join(' / ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#111111]/10 flex flex-wrap gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 bg-[#111111] text-white text-xs font-medium uppercase tracking-wider"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 border border-[#111111] text-xs font-medium uppercase tracking-wider"
                    >
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="px-3.5 py-2 bg-[#EFE9DF] text-[#111111] text-xs font-medium uppercase tracking-wider cursor-pointer"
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
      <section id="ml-certificates" className="py-16 sm:py-20 border-b border-[#111111]/12 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
              05 · Credentials
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight mt-1">
              Certificates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certManager.certificates.map((cert) => (
              <div
                key={cert.id}
                className="bg-[#FAF7F2] border border-[#111111]/15 p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E655A]">
                    {cert.issuer}
                  </p>
                  <h3 className="font-serif text-lg mt-1">{cert.title}</h3>
                  <p className="text-xs text-[#4B443C] mt-1">
                    {cert.credentialDetail}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#111111]/10 flex items-center gap-2">
                  {cert.fileUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111111] text-white text-xs font-medium cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                      <a
                        href={cert.fileUrl}
                        download={cert.downloadName || 'certificate'}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111111] text-xs font-medium"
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
      <section id="ml-achievements" className="py-16 border-b border-[#111111]/12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
              06 · Honors
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight mt-1">
              Achievements
            </h2>
          </div>

          <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12 bg-white">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
              >
                <span className="md:col-span-3 font-mono text-xs uppercase tracking-wider text-[#6E655A]">
                  {ach.metric}
                </span>
                <h3 className="md:col-span-4 font-serif text-lg">{ach.title}</h3>
                <p className="md:col-span-5 text-sm text-[#4B443C]">{ach.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume */}
      <section id="ml-resume" className="py-16 border-b border-[#111111]/12 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <ResumeSectionBlock
            variant="minimal-luxury"
            resumeStatus={resumeStatus}
            onUnavailableClick={onResumeUnavailableClick}
            onViewResumeClick={onViewResumeClick}
          />
        </div>
      </section>

      {/* Contact */}
      <section id="ml-contact" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#6E655A]">
                07 · Correspondence
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-tight mt-1">
                Contact
              </h2>
            </div>

            <div className="space-y-3 text-sm border-y border-[#111111]/12 py-5">
              <a
                href={`mailto:${HARSH_PROFILE.email}`}
                className="flex items-center gap-3 hover:underline"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{HARSH_PROFILE.email}</span>
              </a>
              <a
                href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{HARSH_PROFILE.phone}</span>
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{HARSH_PROFILE.location}</span>
              </p>
            </div>

            <WhatsAppCtaButton
              label="Chat on WhatsApp"
              size="lg"
              className="w-full rounded-none!"
            />

            <div className="flex items-center gap-4 text-xs uppercase tracking-wider">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={HARSH_PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <InstagramLogo className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#111111]/15 p-6 sm:p-8">
              <SendMessageForm accentBgClass="bg-[#111111] hover:bg-neutral-800 text-white rounded-none!" />
            </div>
            <GoogleContactsPanel />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#111111]/15 bg-[#EFE9DF] py-8 text-xs text-[#4B443C]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {HARSH_PROFILE.fullName}</span>
          <span>{HARSH_PROFILE.location}</span>
        </div>
      </footer>

      <ScrollToTopButton className="bg-[#111111] hover:bg-neutral-800 text-white border border-[#111111]" />
    </div>
  );
};
