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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Inspect Full Resume</span>
        </button>
      </PageHeaderBanner>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Internships & Industry Training Cards */}
          <div className="space-y-6">
            <SectionReveal className="space-y-1.5">
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                Verified Programs
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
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
                    className="rounded-xl bg-white border border-[#D9E2EC] p-6 flex flex-col justify-between gap-5 shadow-2xs hover:shadow-md"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="font-mono text-xs text-[#2563EB] font-medium inline-flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 shrink-0" />
                            <span>{exp.organization}</span>
                          </p>
                          <h3 className="font-display text-xl font-bold text-[#102A43]">
                            {exp.role}
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#486581] bg-[#F4F7FA] border border-[#D9E2EC] rounded-lg px-3 py-1.5 tabular-nums shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>{exp.period}</span>
                        </span>
                      </div>

                      <p className="text-xs font-mono text-[#486581]">
                        {exp.mode}
                      </p>

                      <ul className="space-y-2.5 pt-2 border-t border-[#F1F5F9]">
                        {exp.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-[#334E68] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {linkedCert && (
                      <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setPreviewCert(linkedCert)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#102A43] hover:bg-[#0B1F33] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview Certificate</span>
                        </button>
                        <a
                          href={linkedCert.fileUrl}
                          download={linkedCert.downloadName}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] hover:bg-[#F4F7FA] text-[#102A43] text-xs font-semibold transition-colors"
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
              <p className="font-mono text-xs font-medium text-[#2563EB] inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Chronological Progression</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                Training &amp; Engineering Timeline
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {CODING_JOURNEY_DATA.timeline.map((step, idx) => (
                <CorporateCard
                  key={step.phase}
                  index={idx}
                  className="rounded-xl bg-[#102A43] text-white p-5 space-y-2.5"
                >
                  <p className="font-mono text-xs text-blue-300 tabular-nums">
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
