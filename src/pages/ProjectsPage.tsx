import React, { useState } from 'react';
import { ExternalLink, Eye, FolderGit2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import { ProjectDetailModal } from '../components/Modals';
import { ProjectMediaFrame } from '../components/SharedWidgets';
import { GitHubLogo } from '../components/TechIcons';
import {
  CODING_JOURNEY_DATA,
  PROJECTS_DATA,
  type ProjectItem,
} from '../data/portfolioData';

type StatusFilter = 'All' | 'Live Application' | 'Concept / Planned Prototype';

const FILTERS: StatusFilter[] = [
  'All',
  'Live Application',
  'Concept / Planned Prototype',
];

export const ProjectsPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    statusFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.status === statusFilter);

  return (
    <div>
      <PageHeaderBanner
        title="Projects & Applications"
        subtitle="Full-stack web applications, applied AI tools, and planned concept prototypes with live demos and source repositories."
      >
        <a
          href={CODING_JOURNEY_DATA.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <GitHubLogo className="w-4 h-4" />
          <span>GitHub Profile</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </PageHeaderBanner>

      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Interactive Status Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter projects by deployment status"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-[#D9E2EC]"
            >
              {FILTERS.map((filter) => {
                const active = statusFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(filter)}
                    className={`relative px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-white' : 'text-[#486581] hover:text-[#102A43]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectsFilterPill"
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
              Showing {visibleProjects.length} of {PROJECTS_DATA.length} projects
            </p>
          </div>

          <motion.div layout className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.16) }}
                className="flex"
              >
              <CorporateCard
                index={idx}
                className="w-full group rounded-xl bg-white border border-[#D9E2EC] p-5 flex flex-col justify-between shadow-2xs hover:shadow-md"
              >
                <div className="space-y-4">
                  <ProjectMediaFrame project={project} className="h-48" />

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] text-[#486581]">
                      {project.type} <span aria-hidden="true">·</span>{' '}
                      <span className="font-semibold text-[#2563EB]">
                        {project.status}
                      </span>
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#102A43]">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#334E68] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#F1F5F9]">
                    <p className="font-mono text-xs text-[#486581]">
                      Stack:{' '}
                      <span className="text-[#102A43] font-medium">
                        {project.technologies.join(' · ')}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#102A43] hover:bg-[#0B1F33] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <GitHubLogo className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBD5E1] hover:bg-[#F4F7FA] text-[#102A43] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Architecture</span>
                  </button>
                </div>
              </CorporateCard>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>

          {/* Public GitHub Repositories Strip */}
          <SectionReveal className="pt-6 space-y-5">
            <div>
              <p className="font-mono text-xs font-medium text-[#2563EB]">
                Source Code Index
              </p>
              <h2 className="font-display text-2xl font-bold text-[#102A43] mt-1">
                Public GitHub Repositories
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CODING_JOURNEY_DATA.repositories.map((repo, idx) => (
                <CorporateCard
                  key={repo.name}
                  index={idx}
                  className="rounded-xl bg-[#102A43] text-white p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-sm font-bold text-white">
                      <FolderGit2 className="w-4 h-4 text-blue-300" />
                      <span>{repo.name}</span>
                    </span>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-200 hover:text-white"
                    >
                      <span>Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {repo.summary}
                  </p>
                  <p className="font-mono text-[11px] text-blue-200">
                    {repo.stack}
                  </p>
                </CorporateCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
