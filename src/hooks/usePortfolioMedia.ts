import { useCallback, useEffect, useState } from 'react';
import {
  HARSH_PROFILE,
  INITIAL_CERTIFICATES,
  type CertificateItem,
} from '../data/portfolioData';

const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

export interface ProfilePhotoState {
  photoUrl: string | null;
  isDefaultPhoto: boolean;
  fileName: string | null;
  error: string | null;
  uploadPhoto: (file: File) => void;
  clearPhoto: () => void;
}

export function useProfilePhoto(): ProfilePhotoState {
  const [photoUrl, setPhotoUrl] = useState<string | null>(
    HARSH_PROFILE.defaultPhotoUrl
  );
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const uploadPhoto = useCallback((file: File) => {
    setError(null);
    const ext = file.name.toLowerCase().split('.').pop() || '';
    const isValidMime = ACCEPTED_IMAGE_TYPES.includes(file.type.toLowerCase());
    const isValidExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext);

    if (!isValidMime && !isValidExt) {
      setError('Please upload a JPG, JPEG, PNG, or WebP image file.');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError('Image size must be under 8 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
        setFileName(file.name);
      }
    };
    reader.onerror = () => {
      setError('Unable to read the selected image file.');
    };
    reader.readAsDataURL(file);
  }, []);

  const clearPhoto = useCallback(() => {
    setPhotoUrl(HARSH_PROFILE.defaultPhotoUrl);
    setFileName(null);
    setError(null);
  }, []);

  return {
    photoUrl,
    isDefaultPhoto: photoUrl === HARSH_PROFILE.defaultPhotoUrl,
    fileName,
    error,
    uploadPhoto,
    clearPhoto,
  };
}

export interface CertificatesManager {
  certificates: CertificateItem[];
  uploadError: string | null;
  addUploadedCertificate: (input: {
    file: File;
    title: string;
    issuer: string;
    credentialDetail: string;
    category: CertificateItem['category'];
  }) => boolean;
  removeUploadedCertificate: (id: string) => void;
}

export function useCertificatesManager(): CertificatesManager {
  const [certificates, setCertificates] =
    useState<CertificateItem[]>(INITIAL_CERTIFICATES);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      certificates.forEach((c) => {
        if (c.isUserUploaded && c.fileUrl?.startsWith('blob:')) {
          URL.revokeObjectURL(c.fileUrl);
        }
      });
    };
  }, [certificates]);

  const addUploadedCertificate = useCallback(
    ({
      file,
      title,
      issuer,
      credentialDetail,
      category,
    }: {
      file: File;
      title: string;
      issuer: string;
      credentialDetail: string;
      category: CertificateItem['category'];
    }): boolean => {
      setUploadError(null);
      const ext = file.name.toLowerCase().split('.').pop() || '';
      const isPdf = file.type === 'application/pdf' || ext === 'pdf';
      const isImage =
        ACCEPTED_IMAGE_TYPES.includes(file.type.toLowerCase()) ||
        ['jpg', 'jpeg', 'png', 'webp'].includes(ext);

      if (!isPdf && !isImage) {
        setUploadError('Please upload a PDF, JPG, JPEG, PNG, or WebP certificate.');
        return false;
      }

      const objectUrl = URL.createObjectURL(file);
      const newItem: CertificateItem = {
        id: `uploaded-${Date.now()}`,
        title: title.trim() || file.name.replace(/\.[^.]+$/, ''),
        issuer: issuer.trim() || 'Uploaded Credential',
        credentialDetail: credentialDetail.trim() || (isPdf ? 'PDF Document' : 'Certificate Image'),
        category,
        fileUrl: objectUrl,
        downloadName: file.name,
        fileType: isPdf ? 'pdf' : 'image',
        isUserUploaded: true,
      };

      setCertificates((prev) => [newItem, ...prev]);
      return true;
    },
    []
  );

  const removeUploadedCertificate = useCallback((id: string) => {
    setCertificates((prev) => {
      const target = prev.find((c) => c.id === id);
      if (target?.isUserUploaded && target.fileUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(target.fileUrl);
      }
      return prev.filter((c) => c.id !== id);
    });
  }, []);

  return {
    certificates,
    uploadError,
    addUploadedCertificate,
    removeUploadedCertificate,
  };
}
