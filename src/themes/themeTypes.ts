import type { CertificateItem, ProjectItem } from '../data/portfolioData';
import type { SpeechState } from '../hooks/useGeminiSpeech';
import type {
  CertificatesManager,
  ProfilePhotoState,
} from '../hooks/usePortfolioMedia';
import type { ResumeStatus } from '../hooks/useResumeStatus';

export interface ThemeProps {
  photoState: ProfilePhotoState;
  certManager: CertificatesManager;
  resumeStatus: ResumeStatus;
  speech: SpeechState;
  onResumeUnavailableClick: () => void;
  onViewResumeClick?: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onPreviewCertificate: (cert: CertificateItem) => void;
}
