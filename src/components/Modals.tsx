import React, { useEffect } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Mail,
  ShieldCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HARSH_PROFILE,
  type CertificateItem,
  type GalleryItem,
  type ProjectItem,
} from '../data/portfolioData';
import { INCUBATION_CENTRE_CONFIG } from '../config/siteConfig';
import { PdfFullViewer } from './PdfCanvasViewer';

/* 1. Project Case Study Modal */
export const ProjectDetailModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/75 backdrop-blur-xs p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="w-full max-w-2xl rounded-2xl bg-white text-[#102A43] border border-[#D9E2EC] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="relative h-56 sm:h-64 bg-[#0B1F33] shrink-0">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/85 via-[#0B1F33]/25 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-lg bg-[#0B1F33]/80 hover:bg-[#0B1F33] text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <p className="text-xs font-mono text-blue-200">
                  {project.type} <span aria-hidden="true">·</span> {project.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold mt-1"
                >
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#486581]">
                  Overview
                </h4>
                <p className="text-sm text-[#334E68] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#486581]">
                  Technical Architecture
                </h4>
                <p className="text-sm text-[#334E68] leading-relaxed">
                  {project.architectureSummary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0]">
                <p className="text-xs font-mono text-[#486581]">
                  Stack: <span className="text-[#102A43] font-medium">{project.technologies.join(' · ')}</span>
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F4F7FA] text-[#102A43] text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>View GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 2. Certificate Preview Modal */
export const CertificatePreviewModal: React.FC<{
  certificate: CertificateItem | null;
  onClose: () => void;
}> = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/80 backdrop-blur-xs p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-white text-[#102A43] border border-[#D9E2EC] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-6 py-4 bg-[#102A43] text-white flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-blue-200 truncate">
                  {certificate.issuer} · {certificate.category}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-base sm:text-lg font-bold truncate"
                >
                  {certificate.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={certificate.fileUrl}
                  download={certificate.downloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-[#F4F7FA] overflow-y-auto flex-1">
              {certificate.fileType === 'image' ? (
                <div className="flex items-center justify-center bg-white rounded-xl border border-[#D9E2EC] p-4 overflow-hidden">
                  <img
                    src={certificate.fileUrl}
                    alt={`${certificate.title} certificate`}
                    referrerPolicy="no-referrer"
                    style={
                      certificate.rotateDeg
                        ? { transform: `rotate(${certificate.rotateDeg}deg)` }
                        : undefined
                    }
                    className="max-h-[64vh] w-auto object-contain rounded"
                  />
                </div>
              ) : (
                <PdfFullViewer
                  url={certificate.fileUrl}
                  title={certificate.title}
                />
              )}
            </div>

            <div className="px-6 py-3 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#486581] shrink-0">
              <span>{certificate.credentialDetail}</span>
              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#2563EB] font-semibold hover:underline"
              >
                <span>Open Original File</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 3. Gallery Lightbox Modal with Prev / Next Navigation */
export const GalleryLightboxModal: React.FC<{
  items: GalleryItem[];
  activeIndex: number | null;
  onSelectIndex: (index: number | null) => void;
}> = ({ items, activeIndex, onSelectIndex }) => {
  const currentItem =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectIndex(null);
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onSelectIndex]);

  return (
    <AnimatePresence>
      {currentItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/85 backdrop-blur-xs p-4"
          onClick={() => onSelectIndex(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-white text-[#102A43] border border-[#D9E2EC] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-6 py-4 bg-[#102A43] text-white flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-blue-200 truncate">
                  {currentItem.category} · {activeIndex + 1} / {items.length}
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold truncate">
                  {currentItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous gallery item"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                  aria-label="Next gallery item"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectIndex(null)}
                  aria-label="Close gallery preview"
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-[#F4F7FA] overflow-y-auto flex-1">
              {currentItem.mediaType === 'image' ? (
                <div className="bg-white rounded-xl border border-[#D9E2EC] p-3 flex items-center justify-center overflow-hidden">
                  <img
                    src={currentItem.src}
                    alt={currentItem.title}
                    referrerPolicy="no-referrer"
                    style={
                      currentItem.rotateDeg
                        ? { transform: `rotate(${currentItem.rotateDeg}deg)` }
                        : undefined
                    }
                    className="max-h-[65vh] w-auto object-contain rounded"
                  />
                </div>
              ) : (
                <PdfFullViewer url={currentItem.src} title={currentItem.title} />
              )}
            </div>

            <div className="px-6 py-3.5 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#486581] shrink-0">
              <span>{currentItem.subtitle}</span>
              <div className="flex items-center gap-3">
                {currentItem.downloadName && (
                  <a
                    href={currentItem.src}
                    download={currentItem.downloadName}
                    className="inline-flex items-center gap-1.5 text-[#2563EB] font-semibold hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download File</span>
                  </a>
                )}
                {currentItem.externalUrl && (
                  <a
                    href={currentItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#2563EB] font-semibold hover:underline"
                  >
                    <span>Open Project</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 4. Resume Full Preview Modal */
export const ResumePreviewModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/80 backdrop-blur-xs p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-white text-[#102A43] border border-[#D9E2EC] shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="px-6 py-4 bg-[#102A43] text-white flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="text-[11px] font-mono text-blue-200">
                  Curriculum Vitae · {HARSH_PROFILE.resumeFilename}
                </p>
                <h3 id="resume-modal-title" className="font-display text-lg font-bold">
                  {HARSH_PROFILE.fullName} — Resume
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`${HARSH_PROFILE.resumeUrl}?download=1`}
                  download={HARSH_PROFILE.resumeFilename}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 bg-[#F4F7FA] overflow-y-auto flex-1">
              <PdfFullViewer
                url={HARSH_PROFILE.resumeUrl}
                title={`${HARSH_PROFILE.fullName} Resume`}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 5. Incubation Centre URL Notice Modal (Only shown while URL is pending) */
export const IncubationUrlNoticeModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/75 backdrop-blur-xs p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl bg-white text-[#102A43] border border-[#D9E2EC] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#102A43] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-blue-300" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="p-1.5 rounded-lg text-[#486581] hover:bg-[#F4F7FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-display text-lg font-bold">
              {INCUBATION_CENTRE_CONFIG.creditText}
            </h3>
            <p className="text-sm text-[#334E68] leading-relaxed">
              The official DYPCOEI Incubation Centre website URL has not been configured yet. Set{' '}
              <code className="font-mono text-xs bg-[#F4F7FA] px-1.5 py-0.5 rounded border border-[#D9E2EC]">
                officialWebsiteUrl
              </code>{' '}
              in{' '}
              <code className="font-mono text-xs bg-[#F4F7FA] px-1.5 py-0.5 rounded border border-[#D9E2EC]">
                src/config/siteConfig.ts
              </code>{' '}
              (or <code className="font-mono text-xs">VITE_DYPCOEI_IC_URL</code>) so this credit opens the verified website in a new browser tab.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-[#102A43] hover:bg-[#0B1F33] text-white text-xs font-semibold cursor-pointer"
              >
                Understood
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* 6. Mandatory Confirmation Dialog before saving contact to Google Contacts */
export const SaveContactConfirmModal: React.FC<{
  isOpen: boolean;
  isSaving: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({ isOpen, isSaving, onCancel, onConfirm }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/75 backdrop-blur-xs p-4"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="save-contact-title"
            className="w-full max-w-md rounded-2xl bg-white text-[#102A43] border border-[#D9E2EC] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#102A43] text-white flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label="Cancel saving contact"
                className="p-2 rounded-lg text-[#486581] hover:text-[#102A43] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3
              id="save-contact-title"
              className="font-display text-lg font-bold text-[#102A43] mt-4"
            >
              Add Harsh Patil to your Google Contacts?
            </h3>
            <p className="text-sm text-[#486581] mt-2 leading-relaxed">
              Confirm to create a new contact entry in your Google Contacts address book with these details:
            </p>

            <div className="mt-4 rounded-xl bg-[#F4F7FA] border border-[#D9E2EC] p-4 space-y-1 text-xs text-[#334E68]">
              <p className="font-bold text-sm text-[#102A43]">
                {HARSH_PROFILE.fullName}
              </p>
              <p>{HARSH_PROFILE.email}</p>
              <p>{HARSH_PROFILE.phone}</p>
              <p>Dr. D. Y. Patil College of Engineering &amp; Innovation, Pune</p>
              <p>Savitribai Phule Pune University</p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                disabled={isSaving}
                className="px-4 py-2.5 rounded-lg border border-[#CBD5E1] text-xs font-semibold text-[#334E68] hover:bg-[#F4F7FA] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={isSaving}
                className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{isSaving ? 'Saving Contact...' : 'Confirm & Save Contact'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
