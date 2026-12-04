import React from 'react';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Languages,
  MapPin,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import { CorporatePortraitFrame } from '../components/SharedWidgets';
import { GitHubLogo } from '../components/TechIcons';
import {
  CODING_JOURNEY_DATA,
  EDUCATION_DATA,
  HARSH_PROFILE,
} from '../data/portfolioData';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHeaderBanner
        title={HARSH_PROFILE.fullName}
        subtitle="Personal engineering background, academic record under Savitribai Phule Pune University, technical progression, and long-term career focus."
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] text-xs font-bold transition-colors whitespace-nowrap"
        >
          <span>Connect with Harsh</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </PageHeaderBanner>

      {/* Personal Introduction Split */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <SectionReveal className="lg:col-span-4 flex justify-center lg:justify-start">
            <CorporatePortraitFrame size="md" />
          </SectionReveal>

          <SectionReveal delay={0.06} className="lg:col-span-8 space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
                Personal Introduction
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {HARSH_PROFILE.headline} &amp; {HARSH_PROFILE.role}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {HARSH_PROFILE.aboutSummary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-4 space-y-1">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>Location</span>
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {HARSH_PROFILE.location}
                </p>
              </div>

              <div className="rounded-xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-4 space-y-1">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>Languages</span>
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {HARSH_PROFILE.languages.join(' · ')}
                </p>
              </div>

              <div className="rounded-xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-4 space-y-1">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-teal-600 dark:text-teal-300" />
                  <span>Degree &amp; University</span>
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {EDUCATION_DATA.degree}
                </p>
                <p className="text-[11px] font-medium text-teal-600 dark:text-teal-300">
                  {EDUCATION_DATA.university}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-12 sm:py-14 bg-white/55 dark:bg-[#04141D]/70 border-y border-slate-200 dark:border-teal-400/15 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionReveal>
            <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300">
              Academic Record
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              Education &amp; Academic Standing
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 rounded-2xl bg-white/90 dark:bg-[#061C26]/78 border border-slate-200 dark:border-teal-400/20 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-teal-600 dark:text-teal-300">
                <span>{EDUCATION_DATA.period}</span>
                <span>{EDUCATION_DATA.location}</span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
                  {EDUCATION_DATA.college}
                </p>
                <p className="text-xs text-slate-500 dark:text-teal-200/80 mt-0.5">
                  {EDUCATION_DATA.university}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {EDUCATION_DATA.milestones.map((m) => (
                  <div
                    key={m.period}
                    className="rounded-xl bg-slate-50/90 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/15 p-4 space-y-1.5"
                  >
                    <p className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-300">
                      {m.period}
                    </p>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {m.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 gap-4">
              <CorporateCard
                index={0}
                className="rounded-2xl bg-gradient-to-br from-[#061C26] to-[#0B2D3D] text-white border border-teal-400/25 p-6 flex flex-col justify-center"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-teal-300">
                  Cumulative CGPA
                </p>
                <p className="font-display text-4xl font-extrabold mt-2 tabular-nums">
                  {EDUCATION_DATA.cgpa}
                </p>
                <p className="text-xs text-slate-200/85 mt-2 leading-relaxed">
                  Second-Year (SY) B.Tech Computer Engineering standing under Savitribai Phule Pune University.
                </p>
              </CorporateCard>

              <CorporateCard
                index={1}
                className="rounded-2xl bg-white/90 dark:bg-[#061C26]/78 border border-slate-200 dark:border-teal-400/20 p-6 flex flex-col justify-center"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Second-Year (SY) SGPA
                </p>
                <p className="font-display text-4xl font-extrabold text-teal-600 dark:text-teal-300 mt-2 tabular-nums">
                  {EDUCATION_DATA.sgpa}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  Achieved in latest Second-Year semester examinations under Savitribai Phule Pune University.
                </p>
              </CorporateCard>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Journey & Career Interests */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <SectionReveal className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300 inline-flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>Chronological Progression</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                  Professional Journey
                </h2>
              </div>
              <a
                href={CODING_JOURNEY_DATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-teal-400/25 bg-white/90 dark:bg-[#061C26]/80 hover:bg-slate-50 dark:hover:bg-teal-400/10 text-xs font-semibold text-slate-900 dark:text-white transition-colors"
              >
                <GitHubLogo className="w-3.5 h-3.5" />
                <span>@{CODING_JOURNEY_DATA.githubHandle}</span>
                <ExternalLink className="w-3 h-3 text-slate-500 dark:text-teal-300" />
              </a>
            </SectionReveal>

            <div className="space-y-4">
              {CODING_JOURNEY_DATA.timeline.map((step, idx) => (
                <CorporateCard
                  key={step.phase}
                  index={idx}
                  className="rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-5 space-y-1.5"
                >
                  <p className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-300">
                    {step.phase}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.detail}
                  </p>
                </CorporateCard>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <SectionReveal>
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300 inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Strategic Focus</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Career Interests
              </h2>
            </SectionReveal>

            <div className="space-y-4">
              {HARSH_PROFILE.careerInterests.map((interest, idx) => (
                <CorporateCard
                  key={interest.title}
                  index={idx}
                  className="rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-5 space-y-1.5"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {interest.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {interest.detail}
                  </p>
                </CorporateCard>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
