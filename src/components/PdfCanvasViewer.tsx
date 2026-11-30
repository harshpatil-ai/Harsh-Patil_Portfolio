import React, { useEffect, useState } from 'react';
import { Loader2, Maximize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

function isPdfMagicBytes(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 5) return false;
  const bytes = new Uint8Array(buffer.slice(0, 5));
  return (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

interface RenderedPage {
  pageNumber: number;
  width: number;
  height: number;
  dataUrl: string;
}

async function fetchPdfBuffer(url: string): Promise<ArrayBuffer> {
  const res = url.startsWith('blob:')
    ? await fetch(url)
    : await fetch(url, {
        cache: 'no-store',
        credentials: 'same-origin',
      });
  if (!res.ok) {
    throw new Error(`Could not fetch PDF (${res.status}).`);
  }
  const buffer = await res.arrayBuffer();
  if (!isPdfMagicBytes(buffer)) {
    throw new Error('The loaded file is not a valid PDF document.');
  }
  return buffer;
}

export const PdfCanvasViewer: React.FC<{
  url: string;
  title: string;
}> = ({ url, title }) => {
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [numPages, setNumPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPages([]);
    setNumPages(0);
    setZoom(1);

    async function loadAndRender() {
      let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
      let pdfDoc: pdfjsLib.PDFDocumentProxy | null = null;
      try {
        const buffer = await fetchPdfBuffer(url);
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
        });
        pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setNumPages(pdfDoc.numPages);
        const rendered: RenderedPage[] = [];
        // Render at ultra-crisp HiDPI resolution (minimum 2.8x base scale)
        const dpr = Math.max(2.8, Math.min(3.6, (window.devicePixelRatio || 1) * 2.4));

        for (let pageNo = 1; pageNo <= pdfDoc.numPages; pageNo++) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNo);
          const baseViewport = page.getViewport({ scale: 1 });
          const targetCssWidth = Math.min(920, Math.max(760, baseViewport.width * 1.35));
          const cssScale = targetCssWidth / baseViewport.width;
          const renderViewport = page.getViewport({ scale: cssScale * (dpr / 1.35) });

          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(renderViewport.width);
          canvas.height = Math.ceil(renderViewport.height);
          const ctx = canvas.getContext('2d', { alpha: false });
          if (!ctx) continue;

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          await page.render({
            canvasContext: ctx,
            viewport: renderViewport,
            canvas,
          }).promise;

          rendered.push({
            pageNumber: pageNo,
            width: Math.round(baseViewport.width * cssScale),
            height: Math.round(baseViewport.height * cssScale),
            dataUrl: canvas.toDataURL('image/png'),
          });

          if (!cancelled) {
            setPages([...rendered]);
          }
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Unable to render PDF preview.'
          );
        }
      } finally {
        if (pdfDoc) {
          void pdfDoc.cleanup();
        }
        if (loadingTask) {
          void loadingTask.destroy();
        }
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadAndRender();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div className="w-full flex flex-col items-center gap-4">
      {/* Toolbar */}
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 w-full max-w-4xl px-4 py-2.5 rounded-xl bg-[#1F0B3F]/95 border border-white/15 backdrop-blur-md text-xs text-purple-100 shadow-lg">
        <span className="font-mono tracking-wide">
          {loading && pages.length === 0
            ? 'Rendering Ultra-HD PDF...'
            : `${numPages} ${numPages === 1 ? 'Page' : 'Pages'} · High Clarity`}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out"
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono min-w-[50px] text-center font-semibold">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in"
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            title="Reset zoom to 100%"
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Pages */}
      {error ? (
        <div className="py-12 px-4 text-center text-sm text-red-200 max-w-md">
          {error}
        </div>
      ) : loading && pages.length === 0 ? (
        <div className="py-16 flex flex-col items-center gap-3 text-purple-200 text-sm">
          <Loader2 className="w-6 h-6 animate-spin text-amber-300" />
          <span>Rendering {title}...</span>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center gap-5 pb-3">
          {pages.map((page) => (
            <div
              key={page.pageNumber}
              style={{
                width: `${Math.round(zoom * 100)}%`,
                maxWidth: `${Math.round(page.width * zoom)}px`,
              }}
              className="w-full rounded-xl overflow-hidden bg-white shadow-[0_24px_70px_-15px_rgba(0,0,0,0.75)] ring-1 ring-white/20"
            >
              <img
                src={page.dataUrl}
                alt={`${title} — Page ${page.pageNumber}`}
                className="w-full h-auto block select-none"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* Crisp single-page preview card thumbnail for the Resume section */
export const PdfFirstPageCard: React.FC<{
  url: string;
  title: string;
  onExpandClick?: () => void;
  dark?: boolean;
}> = ({ url, title, onExpandClick, dark = false }) => {
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setPreviewSrc(null);

    async function renderFirstPage() {
      let loadingTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
      let pdfDoc: pdfjsLib.PDFDocumentProxy | null = null;
      try {
        const buffer = await fetchPdfBuffer(url);
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
        });
        pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        const page = await pdfDoc.getPage(1);
        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 960;
        const viewport = page.getViewport({
          scale: targetWidth / baseViewport.width,
        });

        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        }).promise;

        if (!cancelled) {
          setPreviewSrc(canvas.toDataURL('image/png'));
        }
      } catch {
        // Silent fallback handled by caller/placeholder
      } finally {
        if (pdfDoc) {
          void pdfDoc.cleanup();
        }
        if (loadingTask) {
          void loadingTask.destroy();
        }
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void renderFirstPage();
    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <button
      type="button"
      onClick={onExpandClick}
      className={`group relative w-full text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
        dark
          ? 'bg-white/5 border-white/15 hover:border-amber-300/60 shadow-2xl'
          : 'bg-white border-slate-200 hover:border-slate-400 shadow-lg hover:shadow-xl'
      }`}
    >
      <div className="relative aspect-[1/1.26] max-h-[380px] w-full overflow-hidden bg-white">
        {loading ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-500 bg-slate-50 text-xs">
            <Loader2 className="w-5 h-5 animate-spin text-[#EA580C]" />
            <span>Loading clear resume preview...</span>
          </div>
        ) : previewSrc ? (
          <img
            src={previewSrc}
            alt={title}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-slate-500 bg-slate-50 p-6 text-center">
            Click to view full resume PDF
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent px-4 py-3 flex items-center justify-between text-white">
          <span className="text-xs font-semibold">
            Live Resume Preview
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#EA580C] px-2.5 py-1 rounded-lg">
            <Maximize2 className="w-3 h-3" />
            <span>Expand Clear View</span>
          </span>
        </div>
      </div>
    </button>
  );
};
