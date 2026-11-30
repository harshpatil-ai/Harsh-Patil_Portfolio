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

const BENTO_LINKS = [
  { label: 'About', href: '#cb-about' },
  { label: 'Skills', href: '#cb-skills' },
  { label: 'Projects', href: '#cb-projects' },
  { label: 'Certificates', href: '#cb-certificates' },
  { label: 'Achievements', href: '#cb-achievements' },
  { label: 'Contact', href: '#cb-contact' },
];

export const CreativeBentoTheme: React.FC<ThemeProps> = ({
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
    <div className="min-h-screen bg-[#F2F4F8] text-[#18181B] pb-20">
      {/* Bold Bento Header */}
      <header className="sticky top-0 z-40 bg-[#F2F4F8]/95 backdrop-blur-md border-b-2 border-[#18181B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#cb-hero"
            className="inline-flex items-center gap-2 font-display font-extrabold text-sm sm:text-base whitespace-nowrap shrink-0"
          >
            <span className="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B]">
              HP
            </span>
            <span>{HARSH_PROFILE.fullName}</span>
          </a>

          <nav className="hidden lg:flex items-center gap-5">
            {BENTO_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-bold uppercase tracking-wider text-zinc-700 hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={resumeStatus.resumeUrl}
              download={resumeStatus.filename}
              onClick={handleResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EA580C] hover:bg-[#F97316] text-white text-xs font-bold border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-xl bg-white border-2 border-[#18181B]"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t-2 border-[#18181B] bg-white px-4 py-3 space-y-2">
            {BENTO_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-xs font-bold uppercase tracking-wider"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Bento Hero Grid */}
        <section id="cb-hero" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-8 rounded-[28px] bg-[#2563EB] text-white border-2 border-[#18181B] shadow-[8px_8px_0px_#18181B] p-6 sm:p-10 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <AnimatedHeroTagline variant="creative-bento" />
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                {HARSH_PROFILE.fullName}
              </h1>
              <p className="text-base text-blue-50/90 max-w-2xl leading-relaxed">
                {HARSH_PROFILE.shortIntro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#cb-projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#F97316] text-white text-xs sm:text-sm font-bold border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#cb-contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#18181B] hover:bg-amber-50 text-xs sm:text-sm font-bold border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] whitespace-nowrap"
              >
                <span>Contact Me</span>
              </a>

              <WhatsAppCtaButton
                label="WhatsApp"
                size="md"
                className="border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <TtsAudioButton
                id="bento-bio"
                text={HARSH_PROFILE.voiceBioScript}
                label="Voice Intro"
                speech={speech}
                className="bg-amber-300 hover:bg-amber-200 text-[#18181B] border-2 border-[#18181B]"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-4 rounded-[28px] bg-[#FFFBEB] border-2 border-[#18181B] shadow-[8px_8px_0px_#18181B] p-6 flex flex-col items-center justify-center">
            <ProfilePhotoFrame theme="creative-bento" photoState={photoState} />
          </div>
        </section>

        {/* Bento About & Education Tiles */}
        <section id="cb-about" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 rounded-[28px] bg-white border-2 border-[#18181B] shadow-[6px_6px_0px_#18181B] p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              About Me
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Full Stack Builder from Pune
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              {HARSH_PROFILE.aboutSummary}
            </p>
            <p className="text-xs font-mono font-bold text-zinc-800 pt-2 border-t border-zinc-200">
              Languages: {HARSH_PROFILE.languages.join(' · ')} | {HARSH_PROFILE.location}
            </p>
          </div>

          <div className="md:col-span-5 rounded-[28px] bg-[#18181B] text-white border-2 border-[#18181B] shadow-[6px_6px_0px_#2563EB] p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-amber-400 font-bold inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Education · {EDUCATION_DATA.period}</span>
              </p>
              <h3 className="font-display text-xl font-bold mt-2">
                {EDUCATION_DATA.degree}
              </h3>
              <p className="text-xs text-zinc-300 mt-1">
                {EDUCATION_DATA.college}
              </p>
              <p className="text-xs text-zinc-400">{EDUCATION_DATA.university}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-2xl bg-white/10 p-3.5">
                <p className="text-[11px] font-mono text-amber-300">CGPA</p>
                <p className="font-display text-2xl font-extrabold">
                  {EDUCATION_DATA.cgpa}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3.5">
                <p className="text-[11px] font-mono text-sky-300">SGPA</p>
                <p className="font-display text-2xl font-extrabold">
                  {EDUCATION_DATA.sgpa}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Skills */}
        <section id="cb-skills" className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const cardTints = [
                'bg-white',
                'bg-[#EFF6FF]',
                'bg-[#FEF3C7]',
                'bg-[#ECFDF5]',
              ];
              return (
                <div
                  key={cat.id}
                  className={`rounded-[26px] ${cardTints[idx % cardTints.length]} border-2 border-[#18181B] shadow-[5px_5px_0px_#18181B] p-6 space-y-4`}
                >
                  <div>
                    <h3 className="font-display text-xl font-extrabold">{cat.title}</h3>
                    <p className="text-xs text-zinc-600">{cat.subtitle}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-xl bg-white border border-[#18181B]/25 p-3"
                      >
                        <p className="text-sm font-bold">{skill.name}</p>
                        <p className="text-xs text-zinc-600 mt-0.5">{skill.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bento Projects */}
        <section id="cb-projects" className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold">Projects</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROJECTS_DATA.map((project) => (
              <article
                key={project.id}
                className="rounded-[26px] bg-white border-2 border-[#18181B] shadow-[6px_6px_0px_#18181B] p-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <ProjectVisual visualKey={project.visualKey} />
                  <div>
                    <p className="font-mono text-[11px] font-bold text-[#EA580C]">
                      {project.type} · {project.status}
                    </p>
                    <h3 className="font-display text-xl font-extrabold mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-700 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-zinc-600">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-200 flex flex-wrap gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EA580C] text-white text-xs font-bold border border-[#18181B]"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#18181B] text-white text-xs font-bold"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="px-3.5 py-2 rounded-xl bg-[#F2F4F8] border border-[#18181B] text-xs font-bold cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bento Certificates */}
        <section id="cb-certificates" className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold">Certificates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certManager.certificates.map((cert) => (
              <div
                key={cert.id}
                className="rounded-[24px] bg-white border-2 border-[#18181B] shadow-[5px_5px_0px_#18181B] p-5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-[11px] font-bold text-[#2563EB]">
                    {cert.category}
                  </p>
                  <h3 className="font-display text-lg font-extrabold mt-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-zinc-700 mt-1">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {cert.credentialDetail}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center gap-2">
                  {cert.fileUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181B] text-white text-xs font-bold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                      <a
                        href={cert.fileUrl}
                        download={cert.downloadName || 'certificate'}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EA580C] text-white text-xs font-bold"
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
        </section>

        {/* Bento Achievements */}
        <section id="cb-achievements" className="space-y-5">
          <h2 className="font-display text-3xl font-extrabold">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENTS_DATA.map((ach) => (
              <div
                key={ach.id}
                className="rounded-[24px] bg-white border-2 border-[#18181B] shadow-[5px_5px_0px_#18181B] p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#EA580C]">
                    {ach.metric}
                  </span>
                  <Trophy className="w-4 h-4 text-[#2563EB]" />
                </div>
                <h3 className="font-display text-lg font-extrabold">{ach.title}</h3>
                <p className="text-sm text-zinc-700">{ach.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section id="cb-resume">
          <ResumeSectionBlock
            variant="creative-bento"
            resumeStatus={resumeStatus}
            onUnavailableClick={onResumeUnavailableClick}
            onViewResumeClick={onViewResumeClick}
          />
        </section>

        {/* Contact */}
        <section id="cb-contact" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-[28px] bg-[#18181B] text-white border-2 border-[#18181B] shadow-[6px_6px_0px_#EA580C] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-3xl font-extrabold">Contact Harsh</h2>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${HARSH_PROFILE.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10"
              >
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">{HARSH_PROFILE.email}</span>
              </a>
              <a
                href={`tel:${HARSH_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/10"
              >
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{HARSH_PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{HARSH_PROFILE.location}</span>
              </div>
            </div>

            <WhatsAppCtaButton
              label="Chat on WhatsApp"
              size="lg"
              className="w-full"
            />

            <div className="grid grid-cols-3 gap-2">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-xs font-bold"
              >
                <LinkedInLogo className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-xs font-bold"
              >
                <GitHubLogo className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={HARSH_PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-xs font-bold"
              >
                <InstagramLogo className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[28px] bg-white border-2 border-[#18181B] shadow-[6px_6px_0px_#18181B] p-6 sm:p-8">
              <SendMessageForm />
            </div>
            <GoogleContactsPanel />
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[#18181B] bg-white py-8 text-xs font-bold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {HARSH_PROFILE.fullName}</span>
          <span>{HARSH_PROFILE.headline} · {HARSH_PROFILE.role}</span>
        </div>
      </footer>

      <ScrollToTopButton className="bg-[#18181B] hover:bg-zinc-800 text-white border-2 border-white" />
    </div>
  );
};
