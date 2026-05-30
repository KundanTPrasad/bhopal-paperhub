"use client";

import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ZoomIn, ZoomOut, RotateCcw, RotateCw, Download, X } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";

/* ─── helpers ──────────────────────────────────────────────────────── */
const isTouchDevice = () =>
  typeof window !== "undefined" &&
  ("ontouchstart" in window || navigator.maxTouchPoints > 0);

/**
 * Fetches the file as a blob and triggers a real browser download.
 * Works for cross-origin URLs, Supabase storage, S3, CDN, etc.
 * Falls back to window.open if fetch fails (e.g. on iOS with restrictive CSP).
 */
async function triggerDownload(url: string, filename: string) {
  try {
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename || "download";
    document.body.appendChild(a);
    a.click();
    // Small delay before revoking so the browser has time to start the download
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
      document.body.removeChild(a);
    }, 200);
  } catch {
    // Fallback: open in new tab (user can long-press → Save on mobile)
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

/* ─── types ─────────────────────────────────────────────────────────  */
interface Props {
  fileUrl: string;
  fileType: string;
  title: string;
  onClose: () => void;
}

/* ═══════════════════════════════════════════════════════════════════ */
export default function ImageViewer({ fileUrl, fileType, title, onClose }: Props) {
  const [visible, setVisible] = useState(false);
  const touch = useRef(isTouchDevice());

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(onClose, 220);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleClose]);

  const isPdf = fileType === "pdf";

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col"
      style={{
        background: "rgba(0,0,0,0.93)",
        opacity: visible ? 1 : 0,
        transition: "opacity 220ms ease",
      }}
      onClick={handleClose}
    >
      {/* ── Top title bar ── */}
      <div
        className="shrink-0 flex items-center justify-center px-4 py-2"
        style={{
          background: "rgba(0,0,0,0.6)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          minHeight: 44,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span
          className="text-sm font-semibold tracking-wide truncate max-w-[80vw]"
          style={{ color: "rgba(255,255,255,0.9)" }}
        >
          {title}
        </span>
      </div>

      {/* ── Content ── */}
      <div
        className="flex-1 overflow-hidden relative min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {isPdf ? (
          <PDFViewer fileUrl={fileUrl} title={title} touch={touch.current} onClose={handleClose} />
        ) : (
          <ImageViewerContent
            fileUrl={fileUrl}
            title={title}
            touch={touch.current}
            onClose={handleClose}
          />
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/*  PDF Viewer                                                         */
/* ═══════════════════════════════════════════════════════════════════ */
function PDFViewer({
  fileUrl, title, touch, onClose,
}: { fileUrl: string; title: string; touch: boolean; onClose: () => void }) {
  const [zoom, setZoom] = useState(100);
  const zoomIn  = () => setZoom((z) => Math.min(z + 25, 300));
  const zoomOut = () => setZoom((z) => Math.max(z - 25, 50));
  const resetZoom = () => setZoom(100);

  const src = touch ? fileUrl : `${fileUrl}#zoom=${zoom}&toolbar=0&navpanes=0&scrollbar=1`;

  return (
    <div className="flex flex-col h-full">
      {/* iframe fills space */}
      <iframe
        src={src}
        title={title}
        className="flex-1 w-full bg-white"
        style={{ border: "none" }}
        // @ts-ignore
        scrolling="yes"
      />

      {/* ── Floating bottom toolbar ── */}
      <BottomBar>
        {!touch && (
          <>
            <BarBtn onClick={zoomIn}  label="Zoom in">  <ZoomIn  size={20} /></BarBtn>
            <BarBtn onClick={zoomOut} label="Zoom out"> <ZoomOut size={20} /></BarBtn>
          </>
        )}
        <BarBtn onClick={resetZoom} label="Reset" text="Reset" />
        <BarSep />
        <BarBtn onClick={() => triggerDownload(fileUrl, title)} label="Download">
          <Download size={20} />
        </BarBtn>
        <BarBtn onClick={onClose} label="Close" danger>
          <X size={20} />
        </BarBtn>
      </BottomBar>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/*  Image Viewer                                                       */
/* ═══════════════════════════════════════════════════════════════════ */
function ImageViewerContent({
  fileUrl, title, touch, onClose,
}: { fileUrl: string; title: string; touch: boolean; onClose: () => void }) {
  const [rotation, setRotation] = useState(0);

  return (
    <TransformWrapper
      initialScale={1}
      minScale={0.1}
      maxScale={12}
      centerOnInit
      doubleClick={{ disabled: false, mode: "zoomIn" }}
      wheel={{ step: 0.08 }}
      pinch={{ step: 5 }}
    >
      {({ zoomIn, zoomOut, resetTransform }) => (
        <div className="flex flex-col w-full h-full">

          {/* ── Image canvas — takes all remaining space ── */}
          <TransformComponent
            wrapperClass="!w-full !flex-1"
            wrapperStyle={{ minHeight: 0 }}
            contentClass="!flex !items-center !justify-center !w-full !h-full"
          >
            <img
              src={fileUrl}
              alt={title}
              draggable={false}
              style={{
                transform: `rotate(${rotation}deg)`,
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
                userSelect: "none",
                WebkitUserSelect: "none",
                transition: "transform 300ms cubic-bezier(0.34,1.2,0.64,1)",
                WebkitTouchCallout: "none",
              } as React.CSSProperties}
            />
          </TransformComponent>

          {/* ── Floating bottom toolbar ── */}
          <BottomBar>
            <BarBtn onClick={() => zoomIn()}  label="Zoom in">  <ZoomIn  size={20} /></BarBtn>
            <BarBtn onClick={() => zoomOut()} label="Zoom out"> <ZoomOut size={20} /></BarBtn>
            <BarBtn onClick={() => setRotation((r) => r - 90)} label="Rotate left">
              <RotateCcw size={20} />
            </BarBtn>
            <BarBtn onClick={() => setRotation((r) => r + 90)} label="Rotate right">
              <RotateCw size={20} />
            </BarBtn>
            <BarBtn
              onClick={() => { resetTransform(); setRotation(0); }}
              label="Reset"
              text="Reset"
            />
            <BarSep />
            <BarBtn onClick={() => triggerDownload(fileUrl, title)} label="Download">
              <Download size={20} />
            </BarBtn>
            <BarBtn onClick={onClose} label="Close" danger>
              <X size={20} />
            </BarBtn>
          </BottomBar>
        </div>
      )}
    </TransformWrapper>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/*  Bottom toolbar shell                                               */
/* ═══════════════════════════════════════════════════════════════════ */
function BottomBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="shrink-0 flex items-center justify-center pb-safe">
      <div
        className="flex items-center gap-1 px-3 py-2 mx-4 my-4"
        style={{
          background: "rgba(30,30,35,0.82)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.55)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* thin separator */
function BarSep() {
  return (
    <div
      style={{
        width: 1, height: 24, margin: "0 4px",
        background: "rgba(255,255,255,0.15)",
        borderRadius: 1, flexShrink: 0,
      }}
    />
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/*  Individual toolbar button — 44×44 min touch target                */
/* ═══════════════════════════════════════════════════════════════════ */
function BarBtn({
  children,
  onClick,
  label,
  text,
  danger = false,
}: {
  children?: React.ReactNode;
  onClick?: () => void;
  label: string;
  text?: string;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex items-center justify-center rounded-full active:scale-90 transition-transform select-none"
      style={{
        minWidth: 44,
        minHeight: 44,
        paddingLeft: text ? 16 : 0,
        paddingRight: text ? 16 : 0,
        background: danger ? "#e53e3e" : "transparent",
        color: danger ? "#fff" : "rgba(255,255,255,0.85)",
        border: "none",
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 500,
        gap: 6,
      }}
    >
      {children}
      {text && <span style={{ whiteSpace: "nowrap" }}>{text}</span>}
    </button>
  );
}
