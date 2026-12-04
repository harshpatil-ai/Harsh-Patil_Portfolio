import React from 'react';
import { ArrowRight, Code2, Cpu, Layers, Terminal, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import { SkillIcon } from '../components/TechIcons';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function CategoryGlyph({ id }: { id: SkillCategory['id'] }) {
  switch (id) {
    case 'programming':
      return <Terminal className="w-5 h-5 text-[#2563EB]" />;
    case 'frontend':
      return <Layers className="w-5 h-5 text-[#2563EB]" />;
    case 'backend':
      return <Cpu className="w-5 h-5 text-[#2563EB]" />;
    case 'tools':
      return <Wrench className="w-5 h-5 text-[#2563EB]" />;
    case 'core':
      return <Code2 className="w-5 h-5 text-[#2563EB]" />;
  }
}

export const SkillsPage: React.FC = () => {
  return (
    <div>
      <PageHeaderBanner
        title="Technical Skills & Core Foundations"
        subtitle="Structured breakdown across programming languages, frontend frameworks, Python backend services, developer tooling, and core computer science fundamentals."
      >
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <span>See Applied Projects</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </PageHeaderBanner>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => (
              <CorporateCard
                key={category.id}
                index={idx}
                className={`rounded-xl bg-white border border-[#D9E2EC] p-6 sm:p-7 space-y-5 shadow-2xs ${
                  category.id === 'core' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#102A43]">
                      {category.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#486581] mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-[#F4F7FA] border border-[#D9E2EC] flex items-center justify-center shrink-0">
                    <CategoryGlyph id={category.id} />
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 gap-3 ${
                    category.id === 'core'
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : 'sm:grid-cols-2'
                  }`}
                >
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-lg bg-[#F4F7FA] border border-[#E2E8F0] p-4 space-y-1.5 hover:border-[#2563EB]/50 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-md bg-white border border-[#D9E2EC] flex items-center justify-center text-[#102A43] shrink-0">
                          <SkillIcon iconKey={skill.name} className="w-4 h-4" />
                        </span>
                        <h3 className="font-display text-sm font-bold text-[#102A43]">
                          {skill.name}
                        </h3>
                      </div>
                      <p className="text-xs text-[#486581] leading-relaxed">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </CorporateCard>
            ))}
          </div>

          {/* Engineering Stack Summary Strip */}
          <SectionReveal className="rounded-xl bg-[#102A43] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono text-xs text-blue-300">
                Verified Practical Application
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                From C++ Fundamentals to Full-Stack Production Apps
              </h2>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                Every core technology listed above is backed by public GitHub repositories, live deployed applications, or verified academic and internship assessments.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/certificates"
                className="px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                Verify Certificates
              </Link>
              <Link
                to="/experience"
                className="px-4 py-2.5 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                View Internships
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};
