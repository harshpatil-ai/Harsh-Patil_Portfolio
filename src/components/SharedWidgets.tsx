import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderGit2,
  LogOut,
  Send,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  EDUCATION_DATA,
  HARSH_PROFILE,
  type ProjectItem,
} from '../data/portfolioData';
import {
  fetchGoogleContacts,
  googleSignIn,
  initAuth,
  logout,
  saveHarshPatilToGoogleContacts,
  type GoogleContactPerson,
} from '../lib/googleAuth';
import { SaveContactConfirmModal } from './Modals';
import { PdfThumbnail } from './PdfCanvasViewer';
import { WhatsAppLogo } from './TechIcons';

/* 1. Pure Circular Portrait Frame with Glowing Concentric Teal Rings */
export const CorporatePortraitFrame: React.FC<{
  size?: 'lg' | 'md';
}> = ({ size = 'lg' }) => {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'lg'
      ? 'w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64'
      : 'w-44 h-44 sm:w-52 sm:h-52';

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center justify-center p-6 sm:p-8"
    >
      {/* Glowing concentric circular halo rings matching the cosmic hero frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-teal-500/20 dark:border-teal-400/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full border border-teal-500/30 dark:border-teal-400/30"
      />
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-cyan-500/35 dark:border-cyan-300/35"
        />
      )}

      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className={`${dims} relative rounded-full p-1 bg-gradient-to-br from-[#2DD4BF] via-[#06B6D4] to-[#0D9488] shadow-[0_0_50px_-10px_rgba(20,184,166,0.6)]`}
      >
        <div className="relative w-full h-full rounded-full overflow-hidden bg-white ring-2 ring-white/90 dark:ring-[#061C26]">
          {!imgError ? (
            <img
              src={HARSH_PROFILE.profilePhotoUrl}
              alt={`${HARSH_PROFILE.fullName} portrait`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center scale-[1.24]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#061C26] to-[#020B12] text-white p-6 text-center">
              <span className="w-16 h-16 rounded-full bg-teal-400/15 border border-teal-400/30 flex items-center justify-center font-display text-2xl font-bold text-teal-200">
                {HARSH_PROFILE.initials}
              </span>
              <p className="mt-3 font-display text-sm font-bold">
                {HARSH_PROFILE.fullName}
              </p>
              <p className="text-xs text-teal-300 mt-0.5">
                {HARSH_PROFILE.role}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

/* 2. Project Visual Frame with Smooth Zoom + Fallback */
export const ProjectMediaFrame: React.FC<{
  project: ProjectItem;
  className?: string;
}> = ({ project, className = 'h-48' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-slate-200 dark:border-teal-400/15 bg-slate-100 dark:bg-[#04141C] ${className}`}
    >
      {!failed ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#061C26] to-[#0B2E3C] text-white p-5 flex flex-col justify-between">
          <FolderGit2 className="w-6 h-6 text-teal-300" />
          <div>
            <p className="font-mono text-[11px] text-teal-200">{project.status}</p>
            <p className="font-display text-base font-bold mt-0.5">
              {project.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* 3. Resume Download & Live Preview Banner */
export const ResumeDownloadBanner: React.FC<{
  onOpenPreview: () => void;
}> = ({ onOpenPreview }) => {
  return (
    <div className="rounded-2xl bg-white/90 dark:bg-[#061C26]/80 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 shadow-xs p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono text-xs font-medium text-teal-700 dark:text-teal-300 inline-flex items-center gap-1.5">
            <FileText className="w-4 h-4 shrink-0" />
            <span>Curriculum Vitae · {HARSH_PROFILE.resumeFilename}</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {HARSH_PROFILE.fullName} — Resume
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            Download the formatted PDF resume for technical screening or inspect the complete document inline. Covers academic standing, full-stack projects, internships, and verified certifications.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={`${HARSH_PROFILE.resumeUrl}?download=1`}
              download={HARSH_PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenPreview}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-teal-400/25 bg-white dark:bg-[#03121A] hover:bg-slate-50 dark:hover:bg-teal-400/10 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-4 h-4 shrink-0 text-teal-600 dark:text-teal-300" />
              <span>Preview Resume</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <button
            type="button"
            onClick={onOpenPreview}
            className="group relative h-52 rounded-xl border border-slate-200 dark:border-teal-400/20 overflow-hidden bg-slate-100 dark:bg-[#03121A] text-left cursor-pointer"
          >
            <PdfThumbnail
              url={HARSH_PROFILE.resumeUrl}
              title={HARSH_PROFILE.resumeFilename}
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#020B12]/90 via-[#020B12]/55 to-transparent text-white flex items-center justify-between text-xs">
              <span className="font-semibold">Click to expand full CV</span>
              <Eye className="w-4 h-4 text-teal-300 group-hover:scale-110 transition-transform" />
            </div>
          </button>

          <div className="rounded-xl bg-slate-50 dark:bg-[#03121A] border border-slate-200 dark:border-teal-400/15 p-4 space-y-2 text-xs">
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 dark:text-slate-400">Degree</span>
              <span className="font-semibold text-slate-900 dark:text-white text-right">
                {EDUCATION_DATA.degree}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 dark:text-slate-400">Standing</span>
              <span className="font-semibold text-slate-900 dark:text-teal-200 tabular-nums text-right">
                {EDUCATION_DATA.cgpa} CGPA · {EDUCATION_DATA.sgpa} SGPA
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 4. Direct Email Inquiry Form */
export const SendMessageForm: React.FC = () => {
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

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#03121A] border border-slate-300 dark:border-teal-400/20 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:border-teal-500 dark:focus:border-teal-300 outline-none transition-colors';
  const labelClass =
    'block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSubmitted(false);
            }}
            placeholder="e.g. Rohan Kulkarni"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSubmitted(false);
            }}
            placeholder="rohan@organization.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Software engineering opportunity, internship, or project inquiry"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share role details, project requirements, or timeline..."
          className={inputClass}
        />
      </div>

      {submitted && (
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/35 px-4 py-3 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>
            Email draft opened for {HARSH_PROFILE.email}. You can also reach out directly via WhatsApp.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>Send Email Inquiry</span>
        </button>

        <a
          href={HARSH_PROFILE.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-[#03121A] hover:bg-slate-800 dark:hover:bg-teal-400/10 text-white border border-slate-700 dark:border-teal-400/25 text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <Calendar className="w-4 h-4 shrink-0 text-teal-400" />
          <span>Connect on WhatsApp</span>
        </a>
      </div>
    </form>
  );
};

/* 5. Google Contacts OAuth Panel */
export const GoogleContactsPanel: React.FC = () => {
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
    <div className="rounded-2xl border border-slate-200 dark:border-teal-400/20 bg-white/90 dark:bg-[#061C26]/80 backdrop-blur-md p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-lg">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Google Contacts Integration</span>
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
            Save Harsh’s Details to Google Contacts
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
            Sign in with Google to add Harsh Pramod Patil ({HARSH_PROFILE.phone}) into your address book after confirmation.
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
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:text-[#02121A] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Save Harsh to Contacts</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-teal-400/20 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-teal-400/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>

      {statusMessage && (
        <div className="mt-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/35 px-4 py-2.5 text-xs text-emerald-900 dark:text-emerald-200 font-medium">
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/35 px-4 py-2.5 text-xs text-red-800 dark:text-red-200 font-medium">
          {errorMessage}
        </div>
      )}

      {accessToken && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-teal-400/15">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-2.5">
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
                  className="rounded-lg px-3 py-2 text-xs border border-slate-200 dark:border-teal-400/15 bg-slate-50 dark:bg-[#03121A] text-slate-900 dark:text-white truncate"
                >
                  <p className="font-semibold truncate">{person.displayName}</p>
                  {person.email && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {person.email}
                    </p>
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

/* 6. WhatsApp Action Button */
export const WhatsAppCtaButton: React.FC<{
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ label = 'WhatsApp', size = 'md', className = '' }) => {
  const sizeClass =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs'
      : size === 'lg'
        ? 'px-5 py-3 text-sm'
        : 'px-4 py-2.5 text-xs sm:text-sm';

  return (
    <a
      href={HARSH_PROFILE.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-2xs transition-colors whitespace-nowrap shrink-0 ${sizeClass} ${className}`}
    >
      <WhatsAppLogo className="w-4 h-4 shrink-0" />
      <span>{label}</span>
      <ExternalLink className="w-3.5 h-3.5 opacity-85 shrink-0" />
    </a>
  );
};
