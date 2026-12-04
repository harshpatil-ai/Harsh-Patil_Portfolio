import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { FileText, Loader2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export const PdfThumbnail: React.FC<{
  url: string;
  title: string;
  className?: string;
}> = ({ url, title, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void } | null = null;

    const loadThumbnail = async () => {
      try {
        setStatus('loading');
        const loadingTask = pdfjsLib.getDocument({ url });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const page = await pdf.getPage(1);
        if (cancelled) return;

        const viewport = page.getViewport({ scale: 0.9 });
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const task = page.render({
          canvasContext: ctx,
          canvas,
          viewport,
        });
        renderTask = task;
        await task.promise;
        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    void loadThumbnail();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [url]);

  return (
    <div
      className={`relative w-full h-full bg-slate-100 dark:bg-[#03121A] flex items-center justify-center overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-label={`${title} document preview`}
        className={`w-full h-full object-cover object-top bg-white transition-opacity duration-300 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
          <Loader2 className="w-5 h-5 animate-spin text-teal-600 dark:text-teal-300" />
          <span className="text-[11px] font-medium">Rendering preview</span>
        </div>
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-slate-900 dark:text-white">
          <FileText className="w-7 h-7 text-teal-600 dark:text-teal-300" />
          <span className="text-xs font-semibold line-clamp-2">{title}</span>
        </div>
      )}
    </div>
  );
};

export const PdfFullViewer: React.FC<{
  url: string;
  title: string;
}> = ({ url, title }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    let cancelled = false;

    const renderAllPages = async () => {
      try {
        setStatus('loading');
        const loadingTask = pdfjsLib.getDocument({ url });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        setPageCount(pdf.numPages);
        const container = containerRef.current;
        if (!container) return;
        container.innerHTML = '';

        const pagesToRender = Math.min(pdf.numPages, 4);
        for (let pageNum = 1; pageNum <= pagesToRender; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const viewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.className =
            'w-full h-auto rounded-lg border border-slate-200 dark:border-teal-400/20 bg-white shadow-sm';
          canvas.setAttribute('aria-label', `${title} page ${pageNum}`);

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          await page.render({ canvasContext: ctx, canvas, viewport }).promise;
          if (cancelled) return;
          container.appendChild(canvas);
        }

        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    void renderAllPages();
    return () => {
      cancelled = true;
    };
  }, [url, title]);

  return (
    <div className="relative w-full space-y-4">
      {status === 'loading' && (
        <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-500 dark:text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin text-teal-600 dark:text-teal-300" />
          <p className="text-xs font-medium">Loading document pages...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="py-12 px-6 rounded-xl border border-slate-200 dark:border-teal-400/20 bg-slate-100 dark:bg-[#03121A] text-center space-y-2">
          <FileText className="w-8 h-8 text-teal-600 dark:text-teal-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Inline preview is unavailable in this view. Use the download button above to open the PDF file directly.
          </p>
        </div>
      )}

      <div
        ref={containerRef}
        className={`space-y-4 ${status === 'ready' ? 'block' : 'hidden'}`}
      />

      {status === 'ready' && pageCount > 1 && (
        <p className="text-[11px] font-mono text-center text-slate-500 dark:text-slate-400">
          Showing {Math.min(pageCount, 4)} of {pageCount} pages
        </p>
      )}
    </div>
  );
};
