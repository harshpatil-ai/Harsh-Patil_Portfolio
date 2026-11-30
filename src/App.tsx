/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DesignSelectorHome } from './components/DesignSelectorHome';
import {
  CertificatePreviewModal,
  ProjectDetailModal,
  ResumeComingSoonModal,
  ResumePreviewModal,
} from './components/Modals';
import { ThemeSwitcherBar } from './components/ThemeSwitcherBar';
import {
  THEMES,
  type CertificateItem,
  type ProjectItem,
  type ThemeId,
} from './data/portfolioData';
import { useGeminiSpeech } from './hooks/useGeminiSpeech';
import {
  useCertificatesManager,
  useProfilePhoto,
} from './hooks/usePortfolioMedia';
import { useResumeStatus } from './hooks/useResumeStatus';
import { CorporateTheme } from './themes/CorporateTheme';
import { CreativeBentoTheme } from './themes/CreativeBentoTheme';
import { FuturisticAiTheme } from './themes/FuturisticAiTheme';
import { MinimalLuxuryTheme } from './themes/MinimalLuxuryTheme';
import { RoyalPurpleTheme } from './themes/RoyalPurpleTheme';
import type { ThemeProps } from './themes/themeTypes';

const VALID_THEME_IDS = new Set<ThemeId>(THEMES.map((t) => t.id));

function parseRouteFromLocation(): {
  viewMode: 'selector' | 'portfolio';
  activeTheme: ThemeId;
  isStandalone: boolean;
} {
  if (typeof window === 'undefined') {
    return { viewMode: 'selector', activeTheme: 'royal-purple', isStandalone: false };
  }

  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '') as ThemeId;
  const params = new URLSearchParams(window.location.search);
  const queryDesign = params.get('design') as ThemeId | null;
  const standaloneParam = params.get('standalone') === '1';

  // /designs opens the 5-design selector & ZIP export hub
  if (pathname === ('designs' as ThemeId)) {
    return { viewMode: 'selector', activeTheme: 'royal-purple', isStandalone: false };
  }

  // Direct route like /royal-purple or /futuristic-ai opens completely standalone
  if (VALID_THEME_IDS.has(pathname)) {
    return {
      viewMode: 'portfolio',
      activeTheme: pathname,
      isStandalone: true,
    };
  }

  // Query route like /?design=royal-purple
  if (queryDesign && VALID_THEME_IDS.has(queryDesign)) {
    return {
      viewMode: 'portfolio',
      activeTheme: queryDesign,
      isStandalone: standaloneParam,
    };
  }

  // Root / opens directly into the Ultimate Unified Royal Purple Portfolio
  return { viewMode: 'portfolio', activeTheme: 'royal-purple', isStandalone: true };
}

export default function App() {
  const initialRoute = parseRouteFromLocation();
  const [viewMode, setViewMode] = useState<'selector' | 'portfolio'>(
    initialRoute.viewMode
  );
  const [activeTheme, setActiveTheme] = useState<ThemeId>(
    initialRoute.activeTheme
  );
  const [isStandalone, setIsStandalone] = useState<boolean>(
    initialRoute.isStandalone
  );

  const photoState = useProfilePhoto();
  const certManager = useCertificatesManager();
  const resumeStatus = useResumeStatus();
  const speech = useGeminiSpeech();

  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [previewCertificate, setPreviewCertificate] =
    useState<CertificateItem | null>(null);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromLocation();
      setViewMode(next.viewMode);
      setActiveTheme(next.activeTheme);
      setIsStandalone(next.isStandalone);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openDesign = (themeId: ThemeId) => {
    setActiveTheme(themeId);
    setViewMode('portfolio');
    setIsStandalone(false);
    window.history.pushState({}, '', `/?design=${themeId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToSelector = () => {
    setViewMode('selector');
    setIsStandalone(false);
    window.history.pushState({}, '', '/designs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sharedThemeProps: ThemeProps = {
    photoState,
    certManager,
    resumeStatus,
    speech,
    onResumeUnavailableClick: () => setResumeNoticeOpen(true),
    onViewResumeClick: () => setResumePreviewOpen(true),
    onSelectProject: (project) => setSelectedProject(project),
    onPreviewCertificate: (cert) => setPreviewCertificate(cert),
  };

  const renderActiveTheme = () => {
    switch (activeTheme) {
      case 'royal-purple':
        return <RoyalPurpleTheme {...sharedThemeProps} />;
      case 'minimal-luxury':
        return <MinimalLuxuryTheme {...sharedThemeProps} />;
      case 'futuristic-ai':
        return <FuturisticAiTheme {...sharedThemeProps} />;
      case 'creative-bento':
        return <CreativeBentoTheme {...sharedThemeProps} />;
      case 'corporate':
        return <CorporateTheme {...sharedThemeProps} />;
    }
  };

  return (
    <div className="min-h-screen">
      {viewMode === 'selector' ? (
        <DesignSelectorHome
          activeTheme={activeTheme}
          onOpenDesign={openDesign}
          photoState={photoState}
          resumeStatus={resumeStatus}
          onResumeUnavailableClick={() => setResumeNoticeOpen(true)}
        />
      ) : (
        <>
          {renderActiveTheme()}
          {!isStandalone && (
            <ThemeSwitcherBar
              activeTheme={activeTheme}
              onSelectTheme={openDesign}
              onBackToSelector={backToSelector}
            />
          )}
        </>
      )}

      <ResumeComingSoonModal
        isOpen={resumeNoticeOpen}
        onClose={() => setResumeNoticeOpen(false)}
      />

      <ResumePreviewModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        filename={resumeStatus.filename}
        resumeUrl={resumeStatus.resumeUrl}
        downloading={resumeStatus.downloading}
        getVerifiedPreviewUrl={resumeStatus.getVerifiedPreviewUrl}
        onDownload={resumeStatus.downloadResume}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        speech={speech}
      />

      <CertificatePreviewModal
        certificate={previewCertificate}
        onClose={() => setPreviewCertificate(null)}
      />
    </div>
  );
}
