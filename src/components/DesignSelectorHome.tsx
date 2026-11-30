import React from 'react';
import {
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  FileArchive,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  EDUCATION_DATA,
  HARSH_PROFILE,
  THEMES,
  type ThemeId,
} from '../data/portfolioData';
import type { ProfilePhotoState } from '../hooks/usePortfolioMedia';
import type { ResumeStatus } from '../hooks/useResumeStatus';
import { AnimatedHeroTagline, WhatsAppCtaButton } from './SharedWidgets';
import { GitHubLogo, InstagramLogo, LinkedInLogo } from './TechIcons';

const MiniThemeWireframe: React.FC<{ themeId: ThemeId }> = ({ themeId }) => {
  if (themeId === 'royal-purple') {
    return (
      <div className="h-36 rounded-xl bg-gradient-to-br from-[#280F52] via-[#1B0939] to-[#120526] p-3.5 flex flex-col justify-between text-white border border-purple-400/20">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider">HARSH PATIL</span>
          <span className="px-2 py-0.5 rounded bg-[#EA580C] text-[9px] font-semibold">
            Resume
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1.5 flex-1">
            <div className="h-2.5 w-3/4 rounded bg-white/85" />
            <div className="h-2 w-1/2 rounded bg-orange-400/80" />
            <div className="h-1.5 w-full rounded bg-white/25" />
          </div>
          <div className="w-14 h-14 rounded-full border-2 border-dashed border-orange-400/70 flex items-center justify-center shrink-0">
            <div className="w-9 h-9 rounded-full bg-purple-400/30 border border-white/30" />
          </div>
        </div>
        <div className="h-3 rounded bg-[#FAF9FC]/95" />
      </div>
    );
  }

  if (themeId === 'minimal-luxury') {
    return (
      <div className="h-36 rounded-xl bg-[#FAF7F2] p-3.5 flex flex-col justify-between text-[#111111] border border-[#111111]/15">
        <div className="flex items-center justify-between border-b border-[#111111]/10 pb-1.5">
          <span className="font-serif text-[11px] font-semibold">H. P. Patil</span>
          <span className="text-[9px] uppercase tracking-widest text-[#6B6359]">
            Monograph
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1">
            <div className="h-3 w-4/5 bg-[#111111]" />
            <div className="h-1.5 w-2/3 bg-[#111111]/35" />
            <div className="h-4 w-20 border border-[#111111] mt-1" />
          </div>
          <div className="w-12 h-12 rounded-full bg-[#EFE9DF] border border-[#111111]/25 shrink-0" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-2.5 bg-[#EFE9DF]" />
          <div className="h-2.5 bg-[#EFE9DF]" />
          <div className="h-2.5 bg-[#EFE9DF]" />
        </div>
      </div>
    );
  }

  if (themeId === 'futuristic-ai') {
    return (
      <div className="h-36 rounded-xl bg-[#050814] bg-cyber-grid p-3.5 flex flex-col justify-between text-cyan-200 border border-cyan-400/30">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-cyan-300">HP // AI.DEV</span>
          <span className="text-[9px] font-mono text-purple-300">SYS.ONLINE</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-1.5 flex-1">
            <div className="h-2.5 w-3/4 rounded bg-gradient-to-r from-cyan-400 to-purple-500" />
            <div className="h-1.5 w-2/3 rounded bg-slate-600" />
            <div className="h-4 w-24 rounded border border-cyan-400/50 bg-cyan-400/10" />
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/35 to-purple-500/35 border border-cyan-300/70 shrink-0" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-3 rounded border border-cyan-400/25 bg-white/5" />
          <div className="h-3 rounded border border-purple-400/25 bg-white/5" />
        </div>
      </div>
    );
  }

  if (themeId === 'creative-bento') {
    return (
      <div className="h-36 rounded-xl bg-[#F2F4F8] p-3 flex flex-col justify-between border border-slate-300">
        <div className="grid grid-cols-4 gap-1.5 h-full">
          <div className="col-span-2 row-span-2 rounded-lg bg-[#2563EB] border border-[#18181B] p-2 flex flex-col justify-between">
            <div className="h-2 w-12 rounded bg-white/90" />
            <div className="h-4 w-full rounded bg-[#EA580C]" />
          </div>
          <div className="rounded-lg bg-[#FFFBEB] border border-[#18181B]" />
          <div className="rounded-lg bg-white border border-[#18181B]" />
          <div className="col-span-2 rounded-lg bg-[#16A34A] border border-[#18181B]" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-36 rounded-xl bg-slate-50 overflow-hidden flex flex-col justify-between border border-slate-200">
      <div className="bg-[#0F274A] px-3.5 py-2.5 flex items-center justify-between text-white">
        <span className="text-[10px] font-bold tracking-wide">HARSH PRAMOD PATIL</span>
        <span className="px-2 py-0.5 rounded bg-[#2563EB] text-[9px] font-semibold">
          8.98 CGPA
        </span>
      </div>
      <div className="px-3.5 py-2 flex items-center justify-between gap-3 flex-1">
        <div className="space-y-1.5 flex-1">
          <div className="h-2.5 w-3/4 bg-[#0F274A] rounded-xs" />
          <div className="h-1.5 w-full bg-slate-300 rounded-xs" />
          <div className="h-1.5 w-2/3 bg-slate-300 rounded-xs" />
        </div>
        <div className="w-11 h-11 rounded-full bg-[#0F274A] border-2 border-[#2563EB]/40 shrink-0" />
      </div>
      <div className="px-3.5 pb-2.5 grid grid-cols-3 gap-1.5">
        <div className="h-3 bg-white border border-slate-200 rounded-xs" />
        <div className="h-3 bg-white border border-slate-200 rounded-xs" />
        <div className="h-3 bg-white border border-slate-200 rounded-xs" />
      </div>
    </div>
  );
};

const ZIP_FILENAMES: Record<ThemeId, string> = {
  'royal-purple': 'Harsh_Patil_Royal_Purple_Portfolio.zip',
  'minimal-luxury': 'Harsh_Patil_Minimal_Luxury_Portfolio.zip',
  'futuristic-ai': 'Harsh_Patil_Futuristic_AI_Portfolio.zip',
  'creative-bento': 'Harsh_Patil_Creative_Bento_Portfolio.zip',
  corporate: 'Harsh_Patil_Corporate_Portfolio.zip',
};

export const DesignSelectorHome: React.FC<{
  activeTheme: ThemeId;
  onOpenDesign: (themeId: ThemeId) => void;
  photoState: ProfilePhotoState;
  resumeStatus: ResumeStatus;
  onResumeUnavailableClick: () => void;
}> = ({
  activeTheme,
  onOpenDesign,
  photoState,
  resumeStatus,
  onResumeUnavailableClick,
}) => {
  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#141024]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#1F0B3F] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
              HP
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-bold tracking-tight truncate">
                {HARSH_PROFILE.fullName}
              </p>
              <p className="text-[11px] text-slate-600 truncate">
                {HARSH_PROFILE.headline} · {HARSH_PROFILE.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Main Portfolio</span>
            </a>

            <WhatsAppCtaButton label="WhatsApp" size="sm" />

            <a
              href={resumeStatus.resumeUrl}
              download={resumeStatus.filename}
              onClick={(e) => {
                e.preventDefault();
                if (!resumeStatus.available) {
                  onResumeUnavailableClick();
                  return;
                }
                void resumeStatus.downloadResume();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EA580C] hover:bg-[#F97316] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {resumeStatus.downloading ? 'Preparing PDF...' : 'Download Resume'}
              </span>
              <span className="sm:hidden">Resume</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Hero Overview Banner */}
        <section className="rounded-3xl bg-gradient-to-br from-[#1F0B3F] via-[#281252] to-[#14072B] text-white p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
                <Layers className="w-4 h-4 shrink-0" />
                <span>5 Complete Portfolio Designs · Shared Real Data</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
                {HARSH_PROFILE.fullName}
              </h1>

              <AnimatedHeroTagline variant="selector" className="pt-0.5" />

              <p className="text-sm text-purple-100/80 max-w-2xl leading-relaxed">
                Preview and switch seamlessly between five distinct portfolio architectures—each presenting the same verified academic credentials ({EDUCATION_DATA.cgpa} CGPA, {EDUCATION_DATA.sgpa} SGPA), technical stack, projects, certificates, and contact channels.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-purple-100/85">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-orange-400" />
                  <span>{EDUCATION_DATA.college}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-orange-400" />
                  <span>{HARSH_PROFILE.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-orange-400" />
                  <span>{HARSH_PROFILE.email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-orange-400" />
                  <span>{HARSH_PROFILE.phone}</span>
                </span>
              </div>
            </div>

            {/* Profile Photo Card synced across all 5 themes */}
            <div className="lg:col-span-4 rounded-2xl bg-white/8 border border-white/15 p-5 flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white border-2 border-[#EA580C] flex items-center justify-center shrink-0">
                {photoState.photoUrl ? (
                  <img
                    src={photoState.photoUrl}
                    alt={HARSH_PROFILE.fullName}
                    className={
                      photoState.isDefaultPhoto
                        ? 'absolute left-1/2 top-1/2 w-[141%] h-auto max-w-none -translate-x-[50.05%] -translate-y-[46.91%]'
                        : 'w-full h-full object-cover object-center'
                    }
                  />
                ) : (
                  <span className="font-display text-2xl font-bold text-[#1F0B3F]">
                    HP
                  </span>
                )}
              </div>
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-bold text-white">
                  {HARSH_PROFILE.fullName}
                </p>
                <p className="text-xs text-amber-300 font-medium">
                  {EDUCATION_DATA.degree}
                </p>
                <p className="text-[11px] text-purple-200/85 leading-snug">
                  {EDUCATION_DATA.cgpa} CGPA · {EDUCATION_DATA.sgpa} SGPA · {EDUCATION_DATA.period}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5 Design Cards Grid */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#EA580C] font-semibold">
                5 Standalone Designs · 5 Separate ZIP Files
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                Open Separately or Download Each Design ZIP
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={HARSH_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#0A66C2] hover:border-slate-300 transition-colors"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>
              <a
                href={HARSH_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-black hover:border-slate-300 transition-colors"
              >
                <GitHubLogo className="w-4 h-4" />
              </a>
              <a
                href={HARSH_PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-pink-600 hover:border-slate-300 transition-colors"
              >
                <InstagramLogo className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {THEMES.map((theme, idx) => {
              const isSelected = activeTheme === theme.id;
              return (
                <motion.article
                  key={theme.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                  className={`rounded-2xl bg-white border p-5 flex flex-col justify-between transition-all hover:shadow-lg ${
                    isSelected
                      ? 'border-[#EA580C] ring-2 ring-[#EA580C]/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <MiniThemeWireframe themeId={theme.id} />

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-semibold text-slate-500">
                        DESIGN 0{idx + 1} · {theme.photoFrameLabel}
                      </span>
                      <div className="flex items-center gap-1">
                        {theme.paletteSwatches.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="w-3.5 h-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 mt-2">
                      {theme.name}
                    </h3>
                    <p className="text-xs font-medium text-[#EA580C] mt-0.5">
                      {theme.tagline}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                      {theme.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#EA580C]" />
                            <span className="font-semibold text-[#EA580C]">
                              Last Viewed
                            </span>
                          </>
                        ) : (
                          <span>Standalone Route: /{theme.id}</span>
                        )}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`/${theme.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#1F0B3F] hover:bg-[#311263] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Open Standalone</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>

                      <a
                        href={`/api/export-zip/${theme.id}`}
                        download={ZIP_FILENAMES[theme.id]}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#F97316] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <FileArchive className="w-3.5 h-3.5 shrink-0" />
                        <span>Download ZIP</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onOpenDesign(theme.id)}
                        aria-label={`Preview ${theme.name} inline`}
                        title="Preview here"
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
