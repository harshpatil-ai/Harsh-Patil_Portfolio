import React, { useMemo, useState } from 'react';
import { Award, Download, ExternalLink, Eye, Images } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CorporateCard,
  PageHeaderBanner,
  SectionReveal,
} from '../components/CorporateMotion';
import { GalleryLightboxModal } from '../components/Modals';
import { PdfThumbnail } from '../components/PdfCanvasViewer';
import {
  ACHIEVEMENTS_DATA,
  GALLERY_ITEMS,
  type GalleryItem,
} from '../data/portfolioData';

type GalleryCategory =
  | 'All'
  | 'Project Screenshots'
  | 'Certificates'
  | 'Portfolio Visuals';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Project Screenshots',
  'Certificates',
  'Portfolio Visuals',
];

const GalleryImageThumb: React.FC<{ item: GalleryItem }> = ({ item }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#061C26] text-white p-4 text-center">
        <Images className="w-6 h-6 text-teal-300" />
        <span className="text-xs font-semibold line-clamp-2">{item.title}</span>
      </div>
    );
  }

  if (item.rotateDeg) {
    return (
      <div className="w-full h-full bg-slate-100 dark:bg-[#03121A] flex items-center justify-center overflow-hidden p-2">
        <img
          src={item.src}
          alt={item.title}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={{ transform: `rotate(${item.rotateDeg}deg)` }}
          className="h-36 w-auto max-w-none object-contain rounded transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  if (item.id === 'gallery-portrait') {
    return (
      <div className="w-full h-full bg-slate-100 dark:bg-[#03121A] flex items-center justify-center p-3">
        <div className="w-40 h-40 rounded-full p-1 bg-gradient-to-br from-[#2DD4BF] via-[#06B6D4] to-[#0E7490] shadow-sm">
          <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-[#041620] ring-2 ring-white/80 dark:ring-teal-400/30">
            <img
              src={item.src}
              alt={item.title}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="w-full h-full object-cover object-center scale-[1.24] transition-transform duration-300 group-hover:scale-[1.28]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={item.src}
      alt={item.title}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
};

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <PageHeaderBanner
        title="Gallery & Portfolio Visuals"
        subtitle="Project interface screenshots, verified certificate previews, executive visuals, and academic milestones in one curated gallery."
      >
        <p className="font-mono text-xs text-teal-700 dark:text-teal-200 bg-teal-500/10 dark:bg-white/10 border border-teal-500/25 dark:border-teal-400/20 rounded-xl px-4 py-2.5 tabular-nums">
          {GALLERY_ITEMS.length} Curated Media Items
        </p>
      </PageHeaderBanner>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter gallery items by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/90 dark:bg-[#061C26]/85 border border-slate-200 dark:border-teal-400/20"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-white dark:text-[#02121A]'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-teal-600 dark:bg-[#14B8A6]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              Showing {visibleItems.length} of {GALLERY_ITEMS.length} items
            </p>
          </div>

          {/* Interactive Gallery Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, idx) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.16) }}
                  className="flex"
                >
                  <CorporateCard
                    index={idx}
                    className="w-full group rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 overflow-hidden flex flex-col justify-between shadow-sm hover:border-teal-500/50 dark:hover:border-teal-300/50 transition-all"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Inspect ${item.title}`}
                        className="relative w-full h-52 bg-slate-100 dark:bg-[#03121A] border-b border-slate-200 dark:border-teal-400/15 overflow-hidden block cursor-pointer text-left"
                      >
                        {item.mediaType === 'pdf' ? (
                          <PdfThumbnail url={item.src} title={item.title} />
                        ) : (
                          <GalleryImageThumb item={item} />
                        )}

                        <div className="absolute inset-0 bg-[#020B12]/0 group-hover:bg-[#020B12]/40 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#061C26] text-white border border-teal-400/30 text-xs font-semibold shadow-lg">
                            <Eye className="w-3.5 h-3.5 text-teal-300" />
                            <span>Inspect Preview</span>
                          </span>
                        </div>
                      </button>

                      <div className="p-5 space-y-1.5">
                        <p className="font-mono text-[11px] font-medium text-teal-600 dark:text-teal-300">
                          {item.category}
                        </p>
                        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-teal-400/15 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-[#03121A] dark:hover:bg-[#0B2A38] text-white border border-slate-800 dark:border-teal-400/20 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-teal-400" />
                        <span>Open Lightbox</span>
                      </button>

                      {item.downloadName && (
                        <a
                          href={item.src}
                          download={item.downloadName}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-teal-400/25 hover:bg-slate-100 dark:hover:bg-teal-400/10 text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>
                      )}

                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-teal-400/25 hover:bg-slate-100 dark:hover:bg-teal-400/10 text-teal-600 dark:text-teal-300 text-xs font-semibold transition-colors"
                        >
                          <span>Open Link</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </CorporateCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Professional Achievements Section */}
          <SectionReveal className="pt-8 border-t border-slate-200 dark:border-teal-400/15 space-y-6">
            <div className="space-y-1">
              <p className="font-mono text-xs font-medium text-teal-600 dark:text-teal-300 inline-flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Verified Milestones</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Professional &amp; Academic Achievements
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ACHIEVEMENTS_DATA.map((ach, idx) => (
                <CorporateCard
                  key={ach.id}
                  index={idx}
                  className="rounded-2xl bg-white/90 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 p-5 space-y-2 shadow-2xs"
                >
                  <p className="font-mono text-xs font-semibold text-teal-600 dark:text-teal-300 tabular-nums">
                    {ach.metric}
                  </p>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {ach.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ach.context}
                  </p>
                </CorporateCard>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <GalleryLightboxModal
        items={visibleItems}
        activeIndex={lightboxIndex}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
};
