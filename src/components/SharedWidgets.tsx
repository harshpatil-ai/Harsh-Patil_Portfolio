import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
  LogOut,
  Mail,
  Pause,
  Plus,
  Send,
  ShieldCheck,
  UserPlus,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  HARSH_PROFILE,
  type CertificateItem,
  type ProjectItem,
  type ThemeId,
} from '../data/portfolioData';
import type { SpeechState } from '../hooks/useGeminiSpeech';
import type {
  CertificatesManager,
  ProfilePhotoState,
} from '../hooks/usePortfolioMedia';
import type { ResumeStatus } from '../hooks/useResumeStatus';
import {
  fetchGoogleContacts,
  googleSignIn,
  initAuth,
  logout,
  saveHarshPatilToGoogleContacts,
  type GoogleContactPerson,
} from '../lib/googleAuth';
import { SaveContactConfirmModal } from './Modals';
import { PdfFirstPageCard } from './PdfCanvasViewer';
import {
  CppLogo,
  GitHubLogo,
  JavaScriptLogo,
  PythonLogo,
  ReactLogo,
  WhatsAppLogo,
} from './TechIcons';

/* -------------------------------------------------------------------------- */
/* 1. Profile Photo Frame (5 distinct frames + Monogram placeholder + Upload) */
/* -------------------------------------------------------------------------- */
export const ProfilePhotoFrame: React.FC<{
  theme: ThemeId;
  photoState: ProfilePhotoState;
}> = ({ theme, photoState }) => {
  const { photoUrl, isDefaultPhoto } = photoState;

  const imgFitClass = isDefaultPhoto
    ? 'absolute left-1/2 top-1/2 w-[141%] h-auto max-w-none -translate-x-[50.05%] -translate-y-[46.91%]'
    : 'w-full h-full object-cover object-center';

  const renderPlaceholder = (variant: 'dark' | 'light' | 'cyber' | 'bento' | 'corp') => {
    const bgMap = {
      dark: 'bg-gradient-to-br from-[#3B1775] via-[#260D50] to-[#15052E] text-white',
      light: 'bg-gradient-to-b from-[#EFE9DF] to-[#DFD5C5] text-[#111111]',
      cyber: 'bg-gradient-to-br from-[#0F172A] via-[#1E103C] to-[#082F49] text-cyan-200',
      bento: 'bg-gradient-to-br from-[#DBEAFE] via-[#EDE9FE] to-[#FEF3C7] text-[#1E1B4B]',
      corp: 'bg-gradient-to-br from-[#163664] to-[#0F274A] text-white',
    };

    const subTextMap = {
      dark: 'text-purple-200/80',
      light: 'text-[#5C5449]',
      cyber: 'text-cyan-300/80',
      bento: 'text-[#4338CA]',
      corp: 'text-blue-200/85',
    };

    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${bgMap[variant]}`}
      >
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center font-display text-2xl font-extrabold tracking-tight border ${
            variant === 'light'
              ? 'border-[#111111]/15 bg-white/80 text-[#111111]'
              : variant === 'bento'
                ? 'border-[#1E1B4B]/15 bg-white/85 text-[#1E1B4B]'
                : 'border-white/20 bg-white/10 text-white'
          }`}
        >
          {HARSH_PROFILE.initials}
        </div>
        <p className="mt-3 font-display text-sm font-bold tracking-tight">
          {HARSH_PROFILE.fullName}
        </p>
        <p className={`mt-1 text-[11px] font-medium ${subTextMap[variant]}`}>
          {HARSH_PROFILE.role}
        </p>
      </div>
    );
  };

  if (theme === 'royal-purple') {
    const orbitIcons = [
      { label: 'C++', Icon: CppLogo, pos: 'top-2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
      { label: 'Python', Icon: PythonLogo, pos: 'top-[28%] right-1 translate-x-1/3' },
      { label: 'React', Icon: ReactLogo, pos: 'bottom-[14%] right-[12%]' },
      { label: 'JS', Icon: JavaScriptLogo, pos: 'bottom-[14%] left-[12%]' },
      { label: 'GitHub', Icon: GitHubLogo, pos: 'top-[28%] left-1 -translate-x-1/3' },
    ];

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-72 h-72 sm:w-[340px] sm:h-[340px] flex items-center justify-center">
          {/* Glowing particles */}
          <span className="animate-float-particle absolute top-4 left-8 w-2.5 h-2.5 rounded-full bg-orange-400/80 blur-[1px]" />
          <span
            className="animate-float-particle absolute bottom-10 right-6 w-2 h-2 rounded-full bg-purple-300/80"
            style={{ animationDelay: '1.3s' }}
          />
          <span
            className="animate-float-particle absolute top-14 right-8 w-1.5 h-1.5 rounded-full bg-amber-300/80"
            style={{ animationDelay: '2.4s' }}
          />

          {/* Outer dashed orbit ring with rotating tech icons */}
          <div className="animate-orbit-cw absolute inset-0 rounded-full border border-dashed border-purple-300/30">
            {orbitIcons.map(({ label, Icon, pos }) => (
              <div
                key={label}
                title={label}
                className={`absolute ${pos} w-11 h-11 rounded-2xl bg-[#27104E]/95 border border-purple-300/30 shadow-lg flex items-center justify-center text-white`}
              >
                <div className="animate-orbit-ccw">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>

          {/* Inner glow ring */}
          <div className="animate-orbit-slow-ccw absolute inset-8 rounded-full border border-orange-400/35" />

          {/* Circular portrait core */}
          <div className="relative z-10 w-52 h-52 sm:w-60 sm:h-60 rounded-full p-1.5 bg-gradient-to-tr from-[#EA580C] via-[#F97316] to-purple-400 shadow-[0_20px_60px_-15px_rgba(234,88,12,0.5)]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={HARSH_PROFILE.fullName}
                  className={imgFitClass}
                />
              ) : (
                renderPlaceholder('dark')
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'minimal-luxury') {
    return (
      <div className="flex flex-col items-center">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-[#111111]/20 bg-[#EFE9DF] p-3 shadow-[0_24px_60px_-24px_rgba(17,17,17,0.18)]">
          <div className="relative w-full h-full rounded-full overflow-hidden border border-[#111111]/12 bg-white">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={HARSH_PROFILE.fullName}
                className={imgFitClass}
              />
            ) : (
              renderPlaceholder('light')
            )}
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#FAF7F2] border border-[#111111]/15 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.2em] text-[#111111] whitespace-nowrap">
            Pune · India
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'futuristic-ai') {
    return (
      <div className="flex flex-col items-center">
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 flex items-center justify-center">
          <div className="animate-orbit-slow-cw absolute inset-0 rounded-full border border-dashed border-cyan-400/45" />
          <div className="w-full h-full rounded-full p-1 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_40px_rgba(34,211,238,0.3)]">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={HARSH_PROFILE.fullName}
                  className={imgFitClass}
                />
              ) : (
                renderPlaceholder('cyber')
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'creative-bento') {
    return (
      <div className="flex flex-col items-center w-full">
        <div className="relative w-60 h-60 sm:w-64 sm:h-64 rounded-full bg-white border-2 border-[#18181B] shadow-[8px_8px_0px_#18181B] p-1.5 overflow-hidden">
          <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={HARSH_PROFILE.fullName}
                className={imgFitClass}
              />
            ) : (
              renderPlaceholder('bento')
            )}
          </div>
        </div>
      </div>
    );
  }

  /* Corporate Professional */
  return (
    <div className="flex flex-col items-center">
      <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-white p-2 border-2 border-[#0F274A]/15 ring-4 ring-[#2563EB]/15 shadow-xl">
        <div className="relative w-full h-full rounded-full overflow-hidden bg-white">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={HARSH_PROFILE.fullName}
              className={imgFitClass}
            />
          ) : (
            renderPlaceholder('corp')
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Original Technical Project Visuals (SVG / UI Diagrams)                  */
/* -------------------------------------------------------------------------- */
export const ProjectVisual: React.FC<{
  visualKey: ProjectItem['visualKey'];
  dark?: boolean;
}> = ({ visualKey, dark = false }) => {
  if (visualKey === 'plantai') {
    return (
      <div
        className={`relative w-full h-44 rounded-xl overflow-hidden border p-4 flex flex-col justify-between ${
          dark
            ? 'bg-gradient-to-br from-[#07261C] via-[#0F1F24] to-[#111827] border-emerald-400/20 text-white'
            : 'bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF4] to-[#E6F4EA] border-emerald-200 text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono opacity-80">
          <span>BOTANICAL DIAGNOSTIC PIPELINE</span>
          <span className="text-emerald-500 font-semibold">LIVE APP</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          {[
            { label: 'Leaf Scan', sub: 'Image Input' },
            { label: 'Health Check', sub: 'Condition Match' },
            { label: 'Care Guide', sub: 'Water & Light' },
          ].map((step) => (
            <div
              key={step.label}
              className={`rounded-lg py-2.5 px-2 text-center border ${
                dark
                  ? 'bg-white/8 border-emerald-400/20 text-emerald-100'
                  : 'bg-white/95 border-emerald-200 text-emerald-950 shadow-2xs'
              }`}
            >
              <p className="text-[11px] font-bold">{step.label}</p>
              <p className="text-[10px] opacity-75 mt-0.5">{step.sub}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium opacity-75">Vision Classifier → Care Plan</span>
          <span className="font-mono font-semibold text-emerald-500">React + FastAPI</span>
        </div>
      </div>
    );
  }

  if (visualKey === 'financebot') {
    return (
      <div
        className={`relative w-full h-44 rounded-xl overflow-hidden border p-4 flex flex-col justify-between ${
          dark
            ? 'bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#172554] border-white/10 text-white'
            : 'bg-gradient-to-br from-[#ECFDF5] via-[#EFF6FF] to-[#F8FAFC] border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono opacity-80">
          <span>FINANCE LEDGER API</span>
          <span className="text-emerald-500 font-semibold">LIVE APP</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-auto">
          <div
            className={`rounded-lg p-2.5 border ${
              dark ? 'bg-white/8 border-white/15' : 'bg-white border-emerald-200/80'
            }`}
          >
            <p className="text-[10px] opacity-70">Income</p>
            <p className="text-sm font-bold text-emerald-500 mt-0.5">+Tracked</p>
          </div>
          <div
            className={`rounded-lg p-2.5 border ${
              dark ? 'bg-white/8 border-white/15' : 'bg-white border-orange-200/80'
            }`}
          >
            <p className="text-[10px] opacity-70">Expenses</p>
            <p className="text-sm font-bold text-orange-500 mt-0.5">-Logged</p>
          </div>
          <div
            className={`rounded-lg p-2.5 border ${
              dark ? 'bg-white/8 border-white/15' : 'bg-white border-blue-200/80'
            }`}
          >
            <p className="text-[10px] opacity-70">Balance</p>
            <p className="text-sm font-bold text-blue-500 mt-0.5">Summary</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono opacity-75">
          <span>GET /summary · POST /transactions</span>
          <span>Flask</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-44 rounded-xl overflow-hidden border p-4 flex flex-col justify-between ${
        dark
          ? 'bg-gradient-to-br from-[#132A24] via-[#111827] to-[#1F2937] border-white/10 text-white'
          : 'bg-gradient-to-br from-[#F0FDF4] via-[#FEFCE8] to-[#F8FAFC] border-slate-200 text-slate-900'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono opacity-80">
        <span>SMART BIN MONITOR</span>
        <span className="text-amber-500 font-semibold">PLANNED PROTOTYPE</span>
      </div>
      <div className="flex items-end gap-3 my-auto px-2">
        {[
          { label: 'Zone A', pct: '38%', color: 'bg-emerald-500' },
          { label: 'Zone B', pct: '64%', color: 'bg-amber-500' },
          { label: 'Zone C', pct: '85%', color: 'bg-orange-500' },
        ].map((bin) => (
          <div key={bin.label} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full h-14 rounded-lg border p-1 flex items-end ${
                dark ? 'bg-white/5 border-white/15' : 'bg-white border-slate-200'
              }`}
            >
              <div className={`w-full rounded ${bin.color}`} style={{ height: bin.pct }} />
            </div>
            <span className="text-[10px] font-mono opacity-80">{bin.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="opacity-75">Concept Blueprint · Interactive Web Demo</span>
        <span className="font-mono font-semibold text-emerald-500">Clean Campus</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Gemini TTS Bio Audio Button                                             */
/* -------------------------------------------------------------------------- */
export const TtsAudioButton: React.FC<{
  id: string;
  text: string;
  label?: string;
  speech: SpeechState;
  className?: string;
}> = ({ id, text, label = 'Listen to Bio', speech, className = '' }) => {
  const isPlaying = speech.activeId === id;
  const isLoading = speech.loadingId === id;

  return (
    <button
      type="button"
      onClick={() => speech.speak(id, text, { voiceName: 'Charon' })}
      disabled={isLoading}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap disabled:opacity-60 ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : isPlaying ? (
        <Pause className="w-4 h-4 shrink-0" />
      ) : (
        <Volume2 className="w-4 h-4 shrink-0" />
      )}
      <span>
        {isLoading ? 'Generating Audio...' : isPlaying ? 'Stop Voice' : label}
      </span>
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Universal Resume Section Block                                          */
/* -------------------------------------------------------------------------- */
export const ResumeSectionBlock: React.FC<{
  variant: ThemeId;
  resumeStatus: ResumeStatus;
  onUnavailableClick: () => void;
  onViewResumeClick?: () => void;
}> = ({ variant, resumeStatus, onUnavailableClick, onViewResumeClick }) => {
  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!resumeStatus.available) {
      onUnavailableClick();
      return;
    }
    void resumeStatus.downloadResume();
  };

  const containerStyle = (() => {
    switch (variant) {
      case 'royal-purple':
        return 'bg-gradient-to-br from-[#21113F] to-[#160B2E] text-white border border-purple-400/20 rounded-3xl';
      case 'minimal-luxury':
        return 'bg-[#EFE9DF] text-[#111111] border border-[#111111]/15 rounded-none';
      case 'futuristic-ai':
        return 'bg-[#0B1126] text-slate-100 border border-cyan-400/30 rounded-2xl shadow-[0_0_40px_-15px_rgba(34,211,238,0.25)]';
      case 'creative-bento':
        return 'bg-[#FFFBEB] text-[#18181B] border-2 border-[#18181B] rounded-[28px] shadow-[6px_6px_0px_#18181B]';
      case 'corporate':
        return 'bg-white text-slate-900 border border-slate-200 rounded-2xl shadow-sm';
    }
  })();

  const isDark = variant === 'royal-purple' || variant === 'futuristic-ai';

  return (
    <div className={`p-6 sm:p-10 ${containerStyle}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider opacity-80">
            <FileText className="w-4 h-4 shrink-0" />
            <span>Curriculum Vitae</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {HARSH_PROFILE.fullName}
          </h3>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {resumeStatus.available
              ? 'Resume PDF is ready. Download a copy for recruiter screening or open it directly in your browser.'
              : 'Harsh Patil’s final resume PDF is being prepared. Click Download Resume to see the status notice.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={resumeStatus.resumeUrl}
              download={resumeStatus.filename}
              onClick={handleDownloadClick}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                variant === 'minimal-luxury'
                  ? 'bg-[#111111] hover:bg-neutral-800 text-white rounded-none'
                  : variant === 'futuristic-ai'
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 text-slate-950 font-bold'
                    : variant === 'corporate'
                      ? 'bg-[#0F274A] hover:bg-[#193B6E] text-white'
                      : 'bg-[#F97316] hover:bg-[#EA580C] text-white'
              }`}
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>
                {resumeStatus.downloading ? 'Preparing PDF...' : 'Download Resume'}
              </span>
            </a>

            {resumeStatus.available ? (
              onViewResumeClick ? (
                <button
                  type="button"
                  onClick={onViewResumeClick}
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    isDark
                      ? 'border-white/25 bg-white/8 hover:bg-white/15 text-white'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>View Resume</span>
                </button>
              ) : (
                <a
                  href={resumeStatus.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap ${
                    isDark
                      ? 'border-white/25 bg-white/8 hover:bg-white/15 text-white'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>View Resume</span>
                </a>
              )
            ) : (
              <button
                type="button"
                onClick={onUnavailableClick}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap ${
                  isDark
                    ? 'border-amber-400/35 bg-amber-400/10 text-amber-200 hover:bg-amber-400/20'
                    : 'border-amber-600/30 bg-amber-50 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <Clock className="w-4 h-4 shrink-0" />
                <span>Resume Coming Soon</span>
              </button>
            )}
          </div>

          {resumeStatus.downloadError && (
            <p className="text-xs text-red-400 font-medium">
              {resumeStatus.downloadError}
            </p>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          {resumeStatus.available && (
            <PdfFirstPageCard
              url={resumeStatus.resumeUrl}
              title={HARSH_PROFILE.fullName}
              dark={isDark}
              onExpandClick={onViewResumeClick}
            />
          )}

          <div
            className={`rounded-2xl p-5 border ${
              isDark
                ? 'bg-white/5 border-white/10'
                : 'bg-white/90 border-slate-200/80 shadow-2xs'
            }`}
          >
            <p className="text-xs font-mono uppercase tracking-wider opacity-70">
              At-a-Glance Snapshot
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                <dt className="opacity-75">Degree</dt>
                <dd className="font-semibold text-right">B.Tech Computer Engineering</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-current/10 pb-2">
                <dt className="opacity-75">Academic Score</dt>
                <dd className="font-semibold text-right tabular-nums">8.98 CGPA · 9.09 SGPA</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="opacity-75">Primary Stack</dt>
                <dd className="font-semibold text-right">React · TypeScript · Python · C++</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Certificate Upload Bar                                                  */
/* -------------------------------------------------------------------------- */
export const CertificateUploadBar: React.FC<{
  manager: CertificatesManager;
  dark?: boolean;
}> = ({ manager, dark = false }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [detail, setDetail] = useState('');
  const [category, setCategory] =
    useState<CertificateItem['category']>('Engineering & Core');
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;
    const ok = manager.addUploadedCertificate({
      file: selectedFile,
      title,
      issuer,
      credentialDetail: detail,
      category,
    });
    if (ok) {
      setTitle('');
      setIssuer('');
      setDetail('');
      setSelectedFile(null);
      if (fileRef.current) fileRef.current.value = '';
      setOpen(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 ${
        dark
          ? 'bg-white/5 border-white/15 text-white'
          : 'bg-white border-slate-200 text-slate-900 shadow-2xs'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">
            Upload Additional Certificate (PDF / Image)
          </p>
          <p className={`text-xs mt-0.5 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            Add new certificates locally to preview and download alongside your verified credentials.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
            dark
              ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          {open ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{open ? 'Close Uploader' : 'Add Certificate'}</span>
        </button>
      </div>

      {open && (
        <form onSubmit={handleSubmit} className="mt-4 pt-4 border-t border-current/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Certificate Title *"
            required
            className={`px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              dark
                ? 'bg-black/30 border-white/20 text-white placeholder:text-slate-400'
                : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          />
          <input
            type="text"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="Issuer (e.g. Coursera)"
            className={`px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              dark
                ? 'bg-black/30 border-white/20 text-white placeholder:text-slate-400'
                : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          />
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as CertificateItem['category'])
            }
            className={`px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              dark
                ? 'bg-[#120926] border-white/20 text-white'
                : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          >
            <option value="AI & GenAI">AI &amp; GenAI</option>
            <option value="Engineering & Core">Engineering &amp; Core</option>
            <option value="Professional & IP">Professional &amp; IP</option>
          </select>
          <input
            type="text"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Grade / Achievement (optional)"
            className={`px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              dark
                ? 'bg-black/30 border-white/20 text-white placeholder:text-slate-400'
                : 'bg-slate-50 border-slate-300 text-slate-900'
            }`}
          />
          <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
              onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
              required
              className="text-xs file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-orange-600 file:text-white hover:file:bg-orange-500"
            />
            {manager.uploadError && (
              <span className="text-xs text-red-400">{manager.uploadError}</span>
            )}
          </div>
          <button
            type="submit"
            disabled={!selectedFile}
            className="px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#F97316] text-white text-xs font-semibold disabled:opacity-50 transition-colors"
          >
            Upload &amp; Preview
          </button>
        </form>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Send Message Form + Schedule Call                                       */
/* -------------------------------------------------------------------------- */
export const SendMessageForm: React.FC<{
  dark?: boolean;
  accentBgClass?: string;
}> = ({
  dark = false,
  accentBgClass = 'bg-[#EA580C] hover:bg-[#F97316] text-white',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${HARSH_PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  const inputClass = dark
    ? 'w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:border-orange-400 outline-none'
    : 'w-full px-4 py-3 rounded-xl bg-[#F4F3F7] border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 outline-none';

  const labelClass = `block text-[11px] font-bold uppercase tracking-wider mb-1.5 ${
    dark ? 'text-slate-300' : 'text-slate-700'
  }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Your Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSubmitted(false);
            }}
            placeholder="e.g. Alex Johnson"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSubmitted(false);
            }}
            placeholder="alex@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Subject</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Project inquiry, internship, or collaboration"
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Message *</label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your project, timeline, or opportunity..."
          className={inputClass}
        />
      </div>

      {submitted && (
        <div
          className={`rounded-xl px-4 py-3 text-xs flex items-center gap-2 ${
            dark
              ? 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-200'
              : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            Draft opened for {HARSH_PROFILE.email}. You can also message directly on WhatsApp for an instant reply.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="submit"
          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${accentBgClass}`}
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>Send Message</span>
        </button>

        <a
          href={HARSH_PROFILE.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors ${
            dark
              ? 'border-white/20 bg-white/8 hover:bg-white/15 text-white'
              : 'border-slate-900 bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Schedule Quick Call</span>
        </a>
      </div>
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. Google Contacts Panel (OAuth + Confirmation Modal)                      */
/* -------------------------------------------------------------------------- */
export const GoogleContactsPanel: React.FC<{ dark?: boolean }> = ({
  dark = false,
}) => {
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [contacts, setContacts] = useState<GoogleContactPerson[]>([]);
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [savingContact, setSavingContact] = useState(false);
  const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsub = initAuth(
      (user, token) => {
        setSignedInEmail(user.email);
        setAccessToken(token);
      },
      () => {
        setSignedInEmail(null);
        setAccessToken(null);
        setContacts([]);
      }
    );
    return () => unsub();
  }, []);

  const handleSignIn = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    setLoadingAuth(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setSignedInEmail(result.user.email);
        setAccessToken(result.accessToken);
        setLoadingContacts(true);
        const list = await fetchGoogleContacts(result.accessToken);
        setContacts(list);
      }
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Google Sign-In could not be completed.'
      );
    } finally {
      setLoadingAuth(false);
      setLoadingContacts(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setSignedInEmail(null);
    setAccessToken(null);
    setContacts([]);
    setStatusMessage(null);
    setErrorMessage(null);
  };

  const handleConfirmSave = async () => {
    if (!accessToken) return;
    setSavingContact(true);
    setErrorMessage(null);
    try {
      const saved = await saveHarshPatilToGoogleContacts(accessToken);
      setStatusMessage(
        `${saved.displayName} was added to your Google Contacts.`
      );
      setConfirmSaveOpen(false);
      const updated = await fetchGoogleContacts(accessToken);
      setContacts(updated);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not save contact.'
      );
      setConfirmSaveOpen(false);
    } finally {
      setSavingContact(false);
    }
  };

  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${
        dark
          ? 'bg-white/6 border-white/15 text-white'
          : 'bg-white border-slate-200 text-slate-900 shadow-xs'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Google Contacts Integration</span>
          </div>
          <h4 className="font-display text-lg font-bold mt-1">
            Save Harsh’s Details to Google Contacts
          </h4>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            Sign in with Google to save Harsh Pramod Patil ({HARSH_PROFILE.phone}) into your address book after confirmation.
          </p>
        </div>

        {!accessToken ? (
          <button
            type="button"
            onClick={handleSignIn}
            disabled={loadingAuth}
            className="gsi-material-button shrink-0"
          >
            <div className="gsi-material-button-state" />
            <div className="gsi-material-button-content-wrapper">
              <div className="gsi-material-button-icon">
                <svg viewBox="0 0 48 48" style={{ display: 'block' }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>
              <span className="gsi-material-button-contents">
                {loadingAuth ? 'Connecting...' : 'Sign in with Google'}
              </span>
            </div>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmSaveOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#F97316] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" />
              <span>Save Harsh to Contacts</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                dark
                  ? 'border-white/20 text-slate-200 hover:bg-white/10'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>

      {statusMessage && (
        <div className="mt-4 rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-4 py-2.5 text-xs text-emerald-500 font-medium">
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-2.5 text-xs text-red-400 font-medium">
          {errorMessage}
        </div>
      )}

      {accessToken && (
        <div className="mt-4 pt-4 border-t border-current/10">
          <div className="flex items-center justify-between text-xs opacity-75 mb-2.5">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Users className="w-3.5 h-3.5" />
              <span>Connected as {signedInEmail}</span>
            </span>
            {loadingContacts && <span>Loading contacts...</span>}
          </div>
          {contacts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
              {contacts.slice(0, 6).map((person) => (
                <div
                  key={person.resourceName}
                  className={`rounded-lg px-3 py-2 text-xs border truncate ${
                    dark
                      ? 'bg-white/5 border-white/10 text-slate-200'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <p className="font-semibold truncate">{person.displayName}</p>
                  {person.email && (
                    <p className="text-[11px] opacity-70 truncate">{person.email}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <SaveContactConfirmModal
        isOpen={confirmSaveOpen}
        isSaving={savingContact}
        onCancel={() => setConfirmSaveOpen(false)}
        onConfirm={handleConfirmSave}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. Prominent WhatsApp CTA Button                                           */
/* -------------------------------------------------------------------------- */
export const WhatsAppCtaButton: React.FC<{
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ label = 'Chat on WhatsApp', size = 'md', className = '' }) => {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs'
      : size === 'lg'
        ? 'px-5 py-3.5 text-sm'
        : 'px-4 py-2.5 text-xs sm:text-sm';

  return (
    <a
      href={HARSH_PROFILE.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold shadow-sm transition-all whitespace-nowrap shrink-0 ${sizeClass} ${className}`}
    >
      <WhatsAppLogo className="w-4 h-4 shrink-0" />
      <span>{label}</span>
      <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
    </a>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. Floating Scroll-to-Top Button                                           */
/* -------------------------------------------------------------------------- */
export const ScrollToTopButton: React.FC<{
  className?: string;
}> = ({
  className = 'bg-[#1F0B3F] hover:bg-[#2F1360] text-white border border-white/20',
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-20 right-5 z-40 w-11 h-11 rounded-xl flex items-center justify-center shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer ${className}`}
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
  );
};

/* -------------------------------------------------------------------------- */
/* 10. Animated Hero Tagline ("ASPIRING WEB DEVELOPER | C++ DSA | ...")      */
/* -------------------------------------------------------------------------- */
export const AnimatedHeroTagline: React.FC<{
  variant: ThemeId | 'selector';
  className?: string;
}> = ({ variant, className = '' }) => {
  const parts = HARSH_PROFILE.animatedTaglineParts;
  const [partIndex, setPartIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = parts[partIndex] || '';

    if (!isDeleting && charCount === currentText.length) {
      const holdTimer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
      return () => window.clearTimeout(holdTimer);
    }

    if (isDeleting && charCount === 0) {
      const switchTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setPartIndex((prev) => (prev + 1) % parts.length);
      }, 180);
      return () => window.clearTimeout(switchTimer);
    }

    const stepTimer = window.setTimeout(
      () => {
        setCharCount((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? 24 : 44
    );

    return () => window.clearTimeout(stepTimer);
  }, [charCount, isDeleting, partIndex, parts]);

  const palette = (() => {
    switch (variant) {
      case 'royal-purple':
      case 'selector':
        return {
          dot: 'bg-[#F97316]',
          text: 'text-orange-300',
          cursor: 'bg-orange-400',
          stepActive: 'bg-orange-400',
          stepInactive: 'bg-purple-300/30',
        };
      case 'minimal-luxury':
        return {
          dot: 'bg-[#111111]',
          text: 'text-[#111111]',
          cursor: 'bg-[#111111]',
          stepActive: 'bg-[#111111]',
          stepInactive: 'bg-[#111111]/20',
        };
      case 'futuristic-ai':
        return {
          dot: 'bg-cyan-400',
          text: 'text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]',
          cursor: 'bg-cyan-400',
          stepActive: 'bg-cyan-400',
          stepInactive: 'bg-slate-600/60',
        };
      case 'creative-bento':
        return {
          dot: 'bg-amber-300',
          text: 'text-amber-300',
          cursor: 'bg-amber-300',
          stepActive: 'bg-amber-300',
          stepInactive: 'bg-white/30',
        };
      case 'corporate':
        return {
          dot: 'bg-[#2563EB]',
          text: 'text-[#2563EB]',
          cursor: 'bg-[#2563EB]',
          stepActive: 'bg-[#2563EB]',
          stepInactive: 'bg-slate-300',
        };
    }
  })();

  const displayedText = (parts[partIndex] || '').slice(0, charCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`min-h-[28px] flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.16em] ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span
          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${palette.dot}`}
        />
        <span
          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${palette.dot}`}
        />
      </span>

      <span
        aria-live="polite"
        className={`inline-flex items-center min-h-[22px] ${palette.text}`}
      >
        <span>{displayedText}</span>
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
          className={`inline-block w-[2.5px] h-4 ml-1 rounded-full ${palette.cursor}`}
        />
      </span>

      <span className="inline-flex items-center gap-1.5 ml-1" aria-hidden="true">
        {parts.map((part, idx) => (
          <span
            key={part}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === partIndex
                ? `w-4 ${palette.stepActive}`
                : `w-1.5 ${palette.stepInactive}`
            }`}
          />
        ))}
      </span>
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/* 11. Top Scroll Progress Indicator                                          */
/* -------------------------------------------------------------------------- */
export const ScrollProgressBar: React.FC<{ className?: string }> = ({
  className = 'bg-[#F97316]',
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 h-[3px] origin-left z-50 pointer-events-none ${className}`}
    />
  );
};

