import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Award, Box, FolderGit2, Search, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { SITE_NAVIGATION } from '../config/siteConfig';
import {
  CERTIFICATES_DATA,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface SearchResultItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  path: string;
  icon: React.ReactNode;
}

export const SearchCommandModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const allItems = useMemo<SearchResultItem[]>(() => {
    const pages: SearchResultItem[] = SITE_NAVIGATION.map((nav) => ({
      id: `page-${nav.path}`,
      group: 'Page',
      title: nav.label,
      subtitle: `Navigate to ${nav.label} page`,
      path: nav.path,
      icon:
        nav.path === '/studio-3d' ? (
          <Box className="w-4 h-4 text-teal-500 dark:text-teal-300" />
        ) : (
          <ArrowRight className="w-4 h-4 text-teal-500 dark:text-teal-300" />
        ),
    }));

    const projects: SearchResultItem[] = PROJECTS_DATA.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Project',
      title: p.title,
      subtitle: p.technologies.join(' · '),
      path: '/projects',
      icon: <FolderGit2 className="w-4 h-4 text-teal-500 dark:text-teal-300" />,
    }));

    const skills: SearchResultItem[] = SKILL_CATEGORIES.map((s) => ({
      id: `skill-${s.id}`,
      group: 'Skills',
      title: s.title,
      subtitle: s.skills.map((x) => x.name).join(' · '),
      path: '/skills',
      icon: <Terminal className="w-4 h-4 text-teal-500 dark:text-teal-300" />,
    }));

    const certs: SearchResultItem[] = CERTIFICATES_DATA.map((c) => ({
      id: `cert-${c.id}`,
      group: 'Certificate',
      title: c.title,
      subtitle: `${c.issuer} · ${c.category}`,
      path: '/certificates',
      icon: <Award className="w-4 h-4 text-teal-500 dark:text-teal-300" />,
    }));

    return [...pages, ...projects, ...skills, ...certs];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, allItems]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 backdrop-blur-xs p-4 pt-20"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search portfolio"
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#061C26] text-slate-900 dark:text-white border border-slate-200 dark:border-teal-400/20 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-slate-200 dark:border-teal-400/15 flex items-center gap-3">
              <Search className="w-4 h-4 text-teal-600 dark:text-teal-300 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, projects, C++, Python, SPPU, certificates..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  No matching portfolio entries found.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      navigate(item.path);
                      onClose();
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-teal-400/10 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/25 flex items-center justify-center shrink-0">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-teal-600 dark:text-teal-300 shrink-0">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
