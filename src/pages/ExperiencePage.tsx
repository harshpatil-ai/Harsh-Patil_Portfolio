import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  Eye,
  GraduationCap,
} from 'lucide-react';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import {
  CertificatePreviewModal,
  ResumePreviewModal,
} from '../components/Modals';
import { ResumeDownloadBanner } from '../components/SharedWidgets';
import {
  CERTIFICATES_DATA,
  CODING_JOURNEY_DATA,
  INTERNSHIPS_EXPERIENCE_DATA,
  type CertificateItem,
} from '../data/portfolioData';

export const ExperiencePage: React.FC = () => {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const certMap = useMemo(() => {
    const map = new Map<string, CertificateItem>();
    for (const c of CERTIFICATES_DATA) {
      map.set(c.id, c);
    }
    return map;
  }, []);

  return (
    <div>
      <PageHeaderBanner
        title="Experience & Curriculum Vitae"
        subtitle="Verified virtual internships, hands-on industrial automation training, engineering progression timeline, and downloadable PDF resume."
      >
        <button
          type="button"
          onClick={() => setResumeOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Inspect Full Resume</span>
        </button>
      </PageHeaderBanner>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Internships & Industry Training Cards */}
          <div className="space-y-6">
            <SectionReveal className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
                Verified Programs
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Internships &amp; Hands-On Engineering Training
              </h2>
            </SectionReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {INTERNSHIPS_EXPERIENCE_DATA.map((exp, idx) => {
                const linkedCert = certMap.get(exp.certificateId) || null;
                return (
                  <CorporateCard
                    key={exp.id}
                    index={idx}
                    className="rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-6 flex flex-col justify-between gap-5 shadow-sm"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="font-mono text-xs text-teal-600 dark:text-teal-300 font-medium inline-flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 shrink-0" />
                            <span>{exp.organization}</span>
                          </p>
                          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                            {exp.role}
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-teal-200 bg-slate-50 dark:bg-[#03121A] border border-slate-200 dark:border-teal-400/20 rounded-xl px-3 py-1.5 tabular-nums shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                          <span>{exp.period}</span>
                        </span>
                      </div>

                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {exp.mode}
                      </p>

                      <ul className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-teal-400/15">
                        {exp.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {linkedCert && (
                      <div className="pt-4 border-t border-slate-200 dark:border-teal-400/15 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setPreviewCert(linkedCert)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-[#03121A] dark:hover:bg-[#0B2A38] text-white border border-slate-800 dark:border-teal-400/20 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-teal-400" />
                          <span>Preview Certificate</span>
                        </button>
                        <a
                          href={linkedCert.fileUrl}
                          download={linkedCert.downloadName}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-teal-400/25 hover:bg-slate-100 dark:hover:bg-teal-400/10 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download PDF/Image</span>
                        </a>
                      </div>
                    )}
                  </CorporateCard>
                );
              })}
            </div>
          </div>

          {/* Engineering Milestones Timeline */}
          <SectionReveal className="space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300 inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Chronological Progression</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Training &amp; Engineering Timeline
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CODING_JOURNEY_DATA.timeline.map((step, idx) => (
                <CorporateCard
                  key={step.phase}
                  index={idx}
                  className="rounded-2xl bg-gradient-to-br from-[#061C26] to-[#0B2D3D] text-white border border-teal-400/25 p-5 space-y-2.5"
                >
                  <p className="font-mono text-xs text-teal-300 tabular-nums">
                    {step.phase}
                  </p>
                  <h3 className="font-display text-base font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-200/90 leading-relaxed">
                    {step.detail}
                  </p>
                </CorporateCard>
              ))}
            </div>
          </SectionReveal>

          {/* Resume Download & Preview Section */}
          <SectionReveal>
            <ResumeDownloadBanner onOpenPreview={() => setResumeOpen(true)} />
          </SectionReveal>
        </div>
      </section>

      <CertificatePreviewModal
        certificate={previewCert}
        onClose={() => setPreviewCert(null)}
      />

      <ResumePreviewModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
};
