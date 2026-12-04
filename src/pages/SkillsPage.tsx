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
  const cls = 'w-5 h-5 text-teal-600 dark:text-teal-300';
  switch (id) {
    case 'programming':
      return <Terminal className={cls} />;
    case 'frontend':
      return <Layers className={cls} />;
    case 'backend':
      return <Cpu className={cls} />;
    case 'tools':
      return <Wrench className={cls} />;
    case 'core':
      return <Code2 className={cls} />;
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 dark:bg-[#14B8A6] dark:hover:bg-[#0D9488] text-white dark:text-[#02121A] text-xs font-bold transition-colors whitespace-nowrap"
        >
          <span>See Applied Projects</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </PageHeaderBanner>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => (
              <CorporateCard
                key={category.id}
                index={idx}
                className={`rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-6 sm:p-7 space-y-5 shadow-sm ${
                  category.id === 'core' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-teal-400/15 pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-[#03121A] border border-slate-200 dark:border-teal-400/20 flex items-center justify-center shrink-0">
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
                      className="rounded-xl bg-slate-50/90 dark:bg-[#03121A]/85 border border-slate-200 dark:border-teal-400/15 p-4 space-y-1.5 hover:border-teal-500/50 dark:hover:border-teal-300/45 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-white dark:bg-[#061C26] border border-slate-200 dark:border-teal-400/20 flex items-center justify-center text-teal-600 dark:text-teal-300 shrink-0">
                          <SkillIcon iconKey={skill.name} className="w-4 h-4" />
                        </span>
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {skill.name}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {skill.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </CorporateCard>
            ))}
          </div>

          {/* Engineering Stack Summary Strip */}
          <SectionReveal className="rounded-2xl bg-gradient-to-r from-[#061C26] via-[#092A38] to-[#0B3648] text-white border border-teal-400/25 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono text-xs text-teal-300">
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
                className="px-4 py-2.5 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-[#02121A] text-xs font-bold transition-colors whitespace-nowrap"
              >
                Verify Certificates
              </Link>
              <Link
                to="/experience"
                className="px-4 py-2.5 rounded-xl border border-teal-400/30 hover:bg-white/10 text-white text-xs font-semibold transition-colors whitespace-nowrap"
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
