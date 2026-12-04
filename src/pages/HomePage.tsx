import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Box,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Layers,
  Mail,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  AnimatedCounter,
  CorporateCard,
  HeroWordReveal,
  SectionReveal,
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const featuredCerts = CERTIFICATES_DATA.slice(0, 3);

  return (
    <div>
      {/* 1. Executive Corporate Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F33] via-[#102A43] to-[#173A5E] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.2, 0.35, 0.2], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-10 w-[28rem] h-[28rem] rounded-full bg-[#2563EB]/25 blur-[130px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <p className="font-mono text-xs sm:text-sm font-medium text-blue-300">
                {HARSH_PROFILE.headline} <span aria-hidden="true">·</span> {HARSH_PROFILE.role}
              </p>

              <HeroWordReveal
                text={HARSH_PROFILE.fullName}
                className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white"
              />

              <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed">
                {HARSH_PROFILE.shortIntro}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <Link
                    to="/studio-3d"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/12 hover:bg-white/20 border border-blue-300/35 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Box className="w-4 h-4 shrink-0 text-blue-300" />
                    <span>3D Studio</span>
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <a
                    href={`${HARSH_PROFILE.resumeUrl}?download=1`}
                    download={HARSH_PROFILE.resumeFilename}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 bg-white/8 hover:bg-white/15 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Download Resume</span>
                  </a>
                </motion.div>

                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 text-blue-100 hover:bg-white/10 text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Contact Me</span>
                  </Link>
                </motion.div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href={HARSH_PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
                >
                  <LinkedInLogo className="w-4 h-4 text-blue-300" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={HARSH_PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
                >
                  <GitHubLogo className="w-4 h-4 text-white" />
                  <span>GitHub</span>
                </a>
                <WhatsAppCtaButton label="WhatsApp" size="sm" />
              </div>
            </motion.div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <CorporatePortraitFrame size="lg" />
            </div>
          </div>

          {/* 4-Column Executive KPI Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-xl bg-white/8 backdrop-blur-sm border border-white/15 p-4 sm:p-5"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                Academic Program
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1">
                {EDUCATION_DATA.degree}
              </p>
              <p className="text-[11px] text-blue-200/90 mt-0.5">
                {EDUCATION_DATA.university}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                SY Academic Standing
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1 tabular-nums">
                <AnimatedCounter to={9.2} decimals={1} suffix="/10" /> CGPA ·{' '}
                <AnimatedCounter to={9.7} decimals={1} /> SGPA
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                Verified Credentials
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1 tabular-nums">
                <AnimatedCounter to={CERTIFICATES_DATA.length} /> Certificates
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                Location
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-white mt-1">
                Pune, Maharashtra
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Projects Preview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                Selected Engineering Work
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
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
                className="group rounded-xl bg-white border border-[#D9E2EC] p-5 flex flex-col justify-between shadow-2xs hover:shadow-md"
              >
                <div className="space-y-4">
                  <ProjectMediaFrame project={project} className="h-44" />
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] text-[#486581]">
                      {project.type} <span aria-hidden="true">·</span>{' '}
                      <span className="font-semibold text-[#2563EB]">
                        {project.status}
                      </span>
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#102A43]">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#334E68] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-[#486581]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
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
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#102A43] hover:bg-[#0B1F33] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] hover:bg-[#F4F7FA] text-[#102A43] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Details</span>
                  </button>
                </div>
              </CorporateCard>
            ))}
          </div>

          {/* Interactive 3D Engineering Showcase Invitation */}
          <SectionReveal delay={0.1}>
            <div className="rounded-2xl bg-gradient-to-r from-[#0B1F33] via-[#102A43] to-[#163A5F] text-white p-6 sm:p-8 border border-white/12 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="flex items-start gap-4 max-w-2xl">
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-12 h-12 rounded-xl bg-[#2563EB]/25 border border-blue-400/35 flex items-center justify-center shrink-0"
                >
                  <Layers className="w-6 h-6 text-blue-300" />
                </motion.div>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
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
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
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
      <section className="py-16 bg-white border-y border-[#D9E2EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Skills Summary */}
          <SectionReveal className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-[#2563EB]">
                  Technical Capabilities
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] mt-1">
                  Skills Overview
                </h2>
              </div>
              <Link
                to="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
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
                  className="rounded-xl bg-[#F4F7FA] border border-[#D9E2EC] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#102A43]">
                      {cat.title}
                    </h3>
                    <Code2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#334E68]">
                    {cat.skills.map((skill) => (
                      <li key={skill.name} className="flex items-center gap-2">
                        <SkillIcon
                          iconKey={skill.name}
                          className="w-3.5 h-3.5 text-[#102A43] shrink-0"
                        />
                        <span className="font-medium text-[#102A43]">
                          {skill.name}
                        </span>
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
                <p className="font-mono text-xs font-medium text-[#2563EB]">
                  Academic Record
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] mt-1">
                  Education
                </h2>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
              >
                <span>About &amp; Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-xl bg-[#102A43] text-white p-6 sm:p-7 space-y-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-blue-200">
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
                <p className="text-xs text-blue-200 mt-0.5">
                  {EDUCATION_DATA.university}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/15">
                <div className="rounded-lg bg-white/8 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                    CGPA (SY)
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums">
                    <AnimatedCounter to={9.2} decimals={1} suffix="/10" />
                  </p>
                </div>
                <div className="rounded-lg bg-white/8 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-200">
                    SY SGPA
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-1 tabular-nums">
                    <AnimatedCounter to={9.7} decimals={1} />
                  </p>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-blue-300" />
                  <span>
                    <AnimatedCounter to={4} /> Verified Internships &amp; Training
                  </span>
                </span>
                <Link
                  to="/experience"
                  className="text-blue-200 hover:text-white font-semibold underline underline-offset-4"
                >
                  View Experience
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 4. Certificates Preview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                Verified Credentials
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Certificates Preview
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/gallery"
                className="text-sm font-semibold text-[#334E68] hover:text-[#102A43] transition-colors whitespace-nowrap"
              >
                Open Gallery
              </Link>
              <Link
                to="/certificates"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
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
                className="rounded-xl bg-white border border-[#D9E2EC] overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="w-full h-44 bg-[#F4F7FA] border-b border-[#E2E8F0] overflow-hidden block cursor-pointer"
                  >
                    <PdfThumbnail url={cert.fileUrl} title={cert.title} />
                  </button>
                  <div className="p-5 space-y-1.5">
                    <p className="font-mono text-[11px] text-[#2563EB] font-medium">
                      {cert.category}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#102A43]">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#334E68]">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-[#486581]">{cert.credentialDetail}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F1F5F9] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102A43] hover:bg-[#0B1F33] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <a
                    href={cert.fileUrl}
                    download={cert.downloadName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBD5E1] hover:bg-[#F4F7FA] text-[#102A43] text-xs font-semibold"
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
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="rounded-2xl bg-gradient-to-r from-[#102A43] to-[#173A5E] text-white p-8 sm:p-10 border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs text-blue-300 inline-flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Open to Software Development &amp; Internship Opportunities</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Ready to collaborate or discuss an engineering role?
              </h2>
              <p className="text-sm text-slate-200/90 leading-relaxed">
                Reach out directly via email, phone, WhatsApp, or LinkedIn for full-stack development projects, internships, or technical discussions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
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
