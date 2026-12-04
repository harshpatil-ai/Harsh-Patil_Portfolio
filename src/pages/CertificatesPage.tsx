import React, { useMemo, useState } from 'react';
import { Award, Download, ExternalLink, Eye, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import { CertificatePreviewModal } from '../components/Modals';
import { PdfThumbnail } from '../components/PdfCanvasViewer';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATES_DATA,
  type CertificateItem,
} from '../data/portfolioData';

type CertCategoryFilter =
  | 'All'
  | 'AI & GenAI'
  | 'Engineering & Core'
  | 'Professional & IP';

const CERT_FILTERS: CertCategoryFilter[] = [
  'All',
  'AI & GenAI',
  'Engineering & Core',
  'Professional & IP',
];

const CertificateImageThumb: React.FC<{ cert: CertificateItem }> = ({
  cert,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#102A43] text-white p-4 text-center">
        <Award className="w-7 h-7 text-blue-300" />
        <span className="text-xs font-semibold line-clamp-2">{cert.title}</span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F4F7FA] flex items-center justify-center overflow-hidden p-2">
      <img
        src={cert.fileUrl}
        alt={`${cert.title} certificate preview`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={
          cert.rotateDeg
            ? { transform: `rotate(${cert.rotateDeg}deg)` }
            : undefined
        }
        className={
          cert.rotateDeg
            ? 'h-36 w-auto max-w-none object-contain rounded transition-transform duration-300 group-hover:scale-105'
            : 'w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]'
        }
      />
    </div>
  );
};

export const CertificatesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<CertCategoryFilter>('All');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const visibleCertificates = useMemo(() => {
    if (selectedCategory === 'All') return CERTIFICATES_DATA;
    return CERTIFICATES_DATA.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <PageHeaderBanner
        title="Certificates & Achievements"
        subtitle="Industry internships, NPTEL IIT Madras standing, Cisco AI, Adobe Coursera, and hands-on engineering certificates with full inline preview and download."
      >
        <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/15 px-4 py-2.5 text-xs font-mono text-blue-200 tabular-nums">
          <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0" />
          <span>{CERTIFICATES_DATA.length} Verified Documents</span>
        </div>
      </PageHeaderBanner>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter certificates by specialization"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-[#D9E2EC]"
            >
              {CERT_FILTERS.map((filter) => {
                const active = selectedCategory === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(filter)}
                    className={`relative px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-white' : 'text-[#486581] hover:text-[#102A43]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="certificatesFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#102A43]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-mono text-[#486581] tabular-nums">
              Showing {visibleCertificates.length} of {CERTIFICATES_DATA.length}{' '}
              certificates
            </p>
          </div>

          {/* Certificates Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
            {visibleCertificates.map((cert, idx) => (
              <motion.div
                layout
                key={cert.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.16) }}
                className="flex"
              >
              <CorporateCard
                index={idx}
                className="w-full group rounded-xl bg-white border border-[#D9E2EC] overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`Preview ${cert.title}`}
                    className="relative w-full h-48 bg-[#F4F7FA] border-b border-[#E2E8F0] overflow-hidden block cursor-pointer"
                  >
                    {cert.fileType === 'image' ? (
                      <CertificateImageThumb cert={cert} />
                    ) : (
                      <PdfThumbnail url={cert.fileUrl} title={cert.title} />
                    )}
                    <div className="absolute inset-0 bg-[#0B1F33]/0 group-hover:bg-[#0B1F33]/35 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#102A43] text-white text-xs font-semibold shadow-lg">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Document</span>
                      </span>
                    </div>
                  </button>

                  <div className="p-5 space-y-1.5">
                    <p className="font-mono text-[11px] font-medium text-[#2563EB]">
                      {cert.category}
                    </p>
                    <h2 className="font-display text-base font-bold text-[#102A43]">
                      {cert.title}
                    </h2>
                    <p className="text-xs font-semibold text-[#334E68]">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-[#486581] leading-relaxed">
                      {cert.credentialDetail}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#102A43] hover:bg-[#0B1F33] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.fileUrl}
                    download={cert.downloadName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>

                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${cert.title} in new tab`}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#486581] hover:text-[#2563EB] transition-colors"
                  >
                    <span>Raw File</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </CorporateCard>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>

          {/* Academic & Professional Achievements Grid */}
          <SectionReveal className="pt-8 border-t border-[#D9E2EC] space-y-6">
            <div className="space-y-1">
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                Key Highlights
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Academic Honors &amp; Distinctions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <CorporateCard
                  key={item.id}
                  index={idx}
                  className="rounded-xl bg-[#102A43] text-white p-5 space-y-2"
                >
                  <p className="font-mono text-xs text-blue-300 tabular-nums">
                    {item.metric}
                  </p>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                    {item.context}
                  </p>
                </CorporateCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <CertificatePreviewModal
        certificate={previewCert}
        onClose={() => setPreviewCert(null)}
      />
    </div>
  );
};
