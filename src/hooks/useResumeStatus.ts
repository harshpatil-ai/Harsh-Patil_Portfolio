import { useCallback, useEffect, useRef, useState } from 'react';

const PRIMARY_RESUME_URL = '/Harsh_Patil_Resume.pdf';
const FALLBACK_RESUME_URL =
  '/assets/aistudio/Harsh_Patil_Internship_Resume_Updated__2___1__a4948391.pdf';

function isValidPdfBuffer(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 100) return false;
  const header = new Uint8Array(buffer.slice(0, 5));
  // %PDF-
  return (
    header[0] === 0x25 &&
    header[1] === 0x50 &&
    header[2] === 0x44 &&
    header[3] === 0x46 &&
    header[4] === 0x2d
  );
}

export interface ResumeStatus {
  available: boolean;
  checking: boolean;
  downloading: boolean;
  downloadError: string | null;
  resumeUrl: string;
  filename: string;
  isLocalPreview: boolean;
  uploadLocalResume: (file: File) => string | null;
  clearLocalResume: () => void;
  downloadResume: () => Promise<void>;
  getVerifiedPreviewUrl: () => Promise<string>;
  recheck: () => Promise<boolean>;
}

export function useResumeStatus(): ResumeStatus {
  const [serverAvailable, setServerAvailable] = useState(false);
  const [checking, setChecking] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [localName, setLocalName] = useState<string | null>(null);
  const verifiedPreviewUrlRef = useRef<string | null>(null);

  const checkAvailability = useCallback(async (): Promise<boolean> => {
    setChecking(true);
    try {
      const statusRes = await fetch('/api/resume/status', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      if (statusRes.ok) {
        const data = (await statusRes.json()) as { available?: boolean };
        if (typeof data.available === 'boolean') {
          setServerAvailable(data.available);
          return data.available;
        }
      }

      for (const url of [PRIMARY_RESUME_URL, FALLBACK_RESUME_URL]) {
        const headRes = await fetch(url, {
          method: 'HEAD',
          cache: 'no-store',
          credentials: 'same-origin',
        });
        const contentType = headRes.headers.get('content-type') || '';
        if (headRes.ok && contentType.toLowerCase().includes('application/pdf')) {
          setServerAvailable(true);
          return true;
        }
      }

      setServerAvailable(false);
      return false;
    } catch {
      setServerAvailable(false);
      return false;
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    void checkAvailability();
  }, [checkAvailability]);

  useEffect(() => {
    return () => {
      if (localUrl) {
        URL.revokeObjectURL(localUrl);
      }
    };
  }, [localUrl]);

  useEffect(() => {
    return () => {
      if (verifiedPreviewUrlRef.current) {
        URL.revokeObjectURL(verifiedPreviewUrlRef.current);
      }
    };
  }, []);

  const fetchVerifiedPdfBuffer = useCallback(async (): Promise<ArrayBuffer> => {
    const candidates = localUrl
      ? [localUrl]
      : [`${PRIMARY_RESUME_URL}?download=1`, FALLBACK_RESUME_URL];

    for (const url of candidates) {
      try {
        const res = await fetch(url, {
          cache: 'no-store',
          credentials: 'same-origin',
        });
        if (!res.ok) continue;
        const buffer = await res.arrayBuffer();
        if (isValidPdfBuffer(buffer)) {
          return buffer;
        }
      } catch {
        // Try next candidate
      }
    }

    throw new Error('Could not verify PDF bytes for download.');
  }, [localUrl]);

  const downloadResume = useCallback(async (): Promise<void> => {
    setDownloading(true);
    setDownloadError(null);
    try {
      const targetName = localName || 'Harsh_Patil_Resume.pdf';
      const buffer = await fetchVerifiedPdfBuffer();
      const blob = new Blob([buffer], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = targetName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 15000);
    } catch (err: unknown) {
      setDownloadError(
        err instanceof Error
          ? err.message
          : 'Unable to download the resume PDF right now.'
      );
    } finally {
      setDownloading(false);
    }
  }, [fetchVerifiedPdfBuffer, localName]);

  const getVerifiedPreviewUrl = useCallback(async (): Promise<string> => {
    if (localUrl) {
      return localUrl;
    }
    if (verifiedPreviewUrlRef.current) {
      return verifiedPreviewUrlRef.current;
    }
    const buffer = await fetchVerifiedPdfBuffer();
    const blob = new Blob([buffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);
    verifiedPreviewUrlRef.current = blobUrl;
    return blobUrl;
  }, [fetchVerifiedPdfBuffer, localUrl]);

  const uploadLocalResume = useCallback(
    (file: File): string | null => {
      const isPdf =
        file.type === 'application/pdf' ||
        file.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) {
        return 'Please select a valid PDF file for your resume.';
      }
      if (localUrl) {
        URL.revokeObjectURL(localUrl);
      }
      const url = URL.createObjectURL(file);
      setLocalUrl(url);
      setLocalName(file.name);
      setDownloadError(null);
      return null;
    },
    [localUrl]
  );

  const clearLocalResume = useCallback(() => {
    if (localUrl) {
      URL.revokeObjectURL(localUrl);
    }
    setLocalUrl(null);
    setLocalName(null);
  }, [localUrl]);

  const available = Boolean(localUrl) || serverAvailable;

  return {
    available,
    checking,
    downloading,
    downloadError,
    resumeUrl: localUrl || PRIMARY_RESUME_URL,
    filename: localName || 'Harsh_Patil_Resume.pdf',
    isLocalPreview: Boolean(localUrl) && !serverAvailable,
    uploadLocalResume,
    clearLocalResume,
    downloadResume,
    getVerifiedPreviewUrl,
    recheck: checkAvailability,
  };
}
