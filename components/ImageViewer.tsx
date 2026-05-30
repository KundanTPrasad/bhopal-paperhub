"use client";

import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ZoomIn, ZoomOut, RotateCcw, RotateCw, Download, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";

/* ─── helpers ──────────────────────────────────────────────────────── */
const isTouchDevice = () =>
  typeof window !== "undefined" &&
  ("ontouchstart" in window || navigator.maxTouchPoints > 0);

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
    setTimeout(() => { URL.revokeObjectURL(blobUrl); document.body.removeChild(a); }, 200);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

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

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        display: "flex", flexDirection: "column",
        background: "rgba(6,9,20,0.97)",
        opacity: visible ? 1 : 0,
        transition: "opacity 220ms ease",
      }}
      onClick={handleClose}
    >
      {/* Title bar */}
      <div
        style={{
          flexShrink: 0, display: "flex", alignItems: "center",
          justifyContent: "center", padding: "0 16px", minHeight: 48,
          background: "rgba(0,0,0,0.5)",
          borderBottom: "1px solid rgba(0,220,255,0.1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <span style={{
          fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700,
          letterSpacing: "0.06em", color: "rgba(255,255,255,0.85)",
          overflow: "hidden", textOverflow: "ellipsis",
          whiteSpace: "nowrap", maxWidth: "80vw",
        }}>
          {title}
        </span>
      </div>

      <div
        style={{ flex: 1, overflow: "hidden", position: "relative", minHeight: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {fileType === "pdf"
          ? <PDFViewer fileUrl={fileUrl} title={title} onClose={handleClose} />
          : <ImageViewerContent fileUrl={fileUrl} title={title} touch={touch.current} onClose={handleClose} />
        }
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/*  Stable PDF Viewer using PDF.js                                     */
/*  Key fix: render is driven by a single ref-based queue,            */
/*  never by status state — status is display-only                    */
/* ═══════════════════════════════════════════════════════════════════ */
function PDFViewer({ fileUrl, title, onClose }: {
  fileUrl: string; title: string; onClose: () => void;
}) {
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pdfRef       = useRef<any>(null);

  // These refs hold the "desired" state — changed immediately, no re-render
  const pageRef  = useRef(1);
  const scaleRef = useRef(0.5);

  // A single render lock — true while a render is in-flight
  const renderingRef = useRef(false);
  // If a render was requested while one was in-flight, queue it
  const pendingRef   = useRef(false);

  // Display state — updated only AFTER a successful render
  const [displayPage,  setDisplayPage]  = useState(1);
  const [displayScale, setDisplayScale] = useState(0.5);
  const [totalPages,   setTotalPages]   = useState(0);
  const [phase, setPhase] = useState<"loading" | "ready" | "error">("loading");
  const [errorMsg,     setErrorMsg]     = useState("");
  const [rendering,    setRendering]    = useState(false);

  /* ── render one page at the current scale ── */
  const renderPage = useCallback(async () => {
    if (!pdfRef.current || !canvasRef.current) return;

    // If already rendering, mark pending and bail — the in-flight render
    // will kick off another pass when it finishes
    if (renderingRef.current) {
      pendingRef.current = true;
      return;
    }

    renderingRef.current = true;
    setRendering(true);

    try {
      const page     = await pdfRef.current.getPage(pageRef.current);
      const viewport = page.getViewport({ scale: scaleRef.current });
      const canvas   = canvasRef.current;
      const ctx      = canvas.getContext("2d")!;
      const dpr      = window.devicePixelRatio || 1;

      canvas.width       = viewport.width  * dpr;
      canvas.height      = viewport.height * dpr;
      canvas.style.width  = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      await page.render({ canvasContext: ctx, viewport }).promise;

      // Update display state to match what was just rendered
      setDisplayPage(pageRef.current);
      setDisplayScale(scaleRef.current);
      setPhase("ready");
      containerRef.current?.scrollTo({ top: 0 });
    } catch (e: any) {
      if (e?.name !== "RenderingCancelledException") {
        setPhase("error");
        setErrorMsg(e?.message || "Render failed");
      }
    } finally {
      renderingRef.current = false;
      setRendering(false);

      // If a render was requested while we were busy, run it now
      if (pendingRef.current) {
        pendingRef.current = false;
        renderPage();
      }
    }
  }, []);

  /* ── Load PDF.js once, then render page 1 ── */
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        if (!(window as any).pdfjsLib) {
          await new Promise<void>((res, rej) => {
            const s = document.createElement("script");
            s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            s.onload  = () => res();
            s.onerror = () => rej(new Error("Failed to load PDF.js"));
            document.head.appendChild(s);
          });
          (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        }

        if (cancelled) return;

        const pdf = await (window as any).pdfjsLib
          .getDocument({ url: fileUrl, withCredentials: false })
          .promise;

        if (cancelled) return;
        pdfRef.current = pdf;
        setTotalPages(pdf.numPages);
        renderPage();           // ← single call, no state-driven loop
      } catch (e: any) {
        if (!cancelled) { setPhase("error"); setErrorMsg(e?.message || "Failed to load PDF"); }
      }
    })();

    return () => { cancelled = true; };
  }, [fileUrl, renderPage]);

  /* ── Navigation & zoom — update refs, then trigger one render ── */
  const goTo = (p: number) => {
    if (!pdfRef.current || p < 1 || p > totalPages) return;
    pageRef.current = p;
    renderPage();
  };

  const zoom = (delta: number) => {
    const next = Math.min(4, Math.max(0.5, +(scaleRef.current + delta).toFixed(2)));
    scaleRef.current = next;
    renderPage();
  };

  const resetZoom = () => { scaleRef.current = 0.5; renderPage(); };

  /* ── Keyboard shortcuts ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown")  goTo(pageRef.current + 1);
      if (e.key === "ArrowLeft"  || e.key === "ArrowUp")    goTo(pageRef.current - 1);
      if (e.key === "+" || e.key === "=") zoom(+0.25);
      if (e.key === "-")                  zoom(-0.25);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [totalPages]);

  const pct = Math.round(displayScale * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      `}</style>

      {/* Scrollable canvas area */}
      <div
        ref={containerRef}
        style={{
          flex: 1, overflowY: "auto", overflowX: "auto",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "flex-start",
          padding: "28px 20px", background: "#080b14", minHeight: 0,
        }}
      >
        {/* Loading PDF.js */}
        {phase === "loading" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, color: "rgba(255,255,255,0.4)", marginTop: 100 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid rgba(0,220,255,0.12)", borderTopColor: "#00dcff", animation: "spin 0.85s linear infinite" }} />
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, letterSpacing: "0.08em" }}>Loading PDF…</span>
          </div>
        )}

        {/* Error */}
        {phase === "error" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginTop: 100, textAlign: "center" }}>
            <span style={{ fontSize: 40 }}>⚠️</span>
            <span style={{ fontFamily: "Syne, sans-serif", fontSize: 15, fontWeight: 700, color: "rgba(255,100,100,0.9)" }}>Could not load PDF</span>
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", maxWidth: 300 }}>{errorMsg}</span>
            <button
              onClick={() => window.open(fileUrl, "_blank")}
              style={{ marginTop: 8, padding: "8px 20px", borderRadius: 8, background: "#00dcff", color: "#080b14", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12, border: "none", cursor: "pointer" }}
            >
              Open in Browser
            </button>
          </div>
        )}

        {/* Canvas — always mounted once phase !== loading so refs are stable */}
        <div style={{
          position: "relative",
          display: phase === "loading" ? "none" : "block",
          animation: "fadeIn 0.2s ease",
        }}>
          {/* Rendering shimmer — sits ON TOP of the existing canvas pixels, no blank flash */}
          {rendering && (
            <div style={{
              position: "absolute", inset: 0, zIndex: 5,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(8,11,20,0.45)",
              borderRadius: 6,
              pointerEvents: "none",
            }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", border: "2.5px solid rgba(0,220,255,0.12)", borderTopColor: "#00dcff", animation: "spin 0.85s linear infinite" }} />
            </div>
          )}
          <canvas
            ref={canvasRef}
            style={{
              display: "block",
              borderRadius: 6,
              background: "#fff",
              boxShadow: "0 12px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(0,220,255,0.07)",
              maxWidth: "100%",
            }}
          />
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ flexShrink: 0, display: "flex", justifyContent: "center", padding: "12px 16px 16px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 2, padding: "5px 10px",
          background: "rgba(18,22,38,0.95)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          borderRadius: 999, border: "1px solid rgba(0,220,255,0.14)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.7)",
          flexWrap: "wrap", justifyContent: "center",
        }}>
          {/* Page nav */}
          <TBtn onClick={() => goTo(pageRef.current - 1)} label="Prev page" disabled={displayPage <= 1 || phase !== "ready"}>
            <ChevronLeft size={17} />
          </TBtn>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "rgba(255,255,255,0.55)", minWidth: 60, textAlign: "center", letterSpacing: "0.04em", padding: "0 2px", userSelect: "none" }}>
            {totalPages > 0 ? `${displayPage} / ${totalPages}` : "—"}
          </span>
          <TBtn onClick={() => goTo(pageRef.current + 1)} label="Next page" disabled={displayPage >= totalPages || phase !== "ready"}>
            <ChevronRight size={17} />
          </TBtn>

          <Sep />

          {/* Zoom */}
          <TBtn onClick={() => zoom(-0.25)} label="Zoom out" disabled={displayScale <= 0.5 || phase !== "ready"}>
            <ZoomOut size={17} />
          </TBtn>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#00dcff", minWidth: 40, textAlign: "center", letterSpacing: "0.04em", userSelect: "none" }}>
            {pct}%
          </span>
          <TBtn onClick={() => zoom(+0.25)} label="Zoom in" disabled={displayScale >= 4 || phase !== "ready"}>
            <ZoomIn size={17} />
          </TBtn>
          <TBtn onClick={resetZoom} label="Reset zoom" text="Reset" disabled={phase !== "ready"} />

          <Sep />

          <TBtn onClick={() => triggerDownload(fileUrl, title)} label="Download">
            <Download size={17} />
          </TBtn>
          <TBtn onClick={onClose} label="Close" danger>
            <X size={17} />
          </TBtn>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/*  Image Viewer — unchanged                                           */
/* ═══════════════════════════════════════════════════════════════════ */
function ImageViewerContent({ fileUrl, title, touch, onClose }: {
  fileUrl: string; title: string; touch: boolean; onClose: () => void;
}) {
  const [rotation, setRotation] = useState(0);

  return (
    <TransformWrapper
      initialScale={1} minScale={0.1} maxScale={12} centerOnInit
      doubleClick={{ disabled: false, mode: "zoomIn" }}
      wheel={{ step: 0.08 }} pinch={{ step: 5 }}
    >
      {({ zoomIn, zoomOut, resetTransform }) => (
        <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%" }}>
          <TransformComponent
            wrapperStyle={{ width: "100%", flex: 1, minHeight: 0 }}
            contentStyle={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}
          >
            <img
              src={fileUrl} alt={title} draggable={false}
              style={{
                transform: `rotate(${rotation}deg)`,
                maxWidth: "100%", maxHeight: "100%", objectFit: "contain",
                userSelect: "none", WebkitUserSelect: "none",
                transition: "transform 300ms cubic-bezier(0.34,1.2,0.64,1)",
                WebkitTouchCallout: "none",
              } as React.CSSProperties}
            />
          </TransformComponent>

          <div style={{ flexShrink: 0, display: "flex", justifyContent: "center", padding: "12px 16px 16px" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 2, padding: "5px 10px",
              background: "rgba(18,22,38,0.95)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
              borderRadius: 999, border: "1px solid rgba(0,220,255,0.14)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.7)",
            }}>
              <TBtn onClick={() => zoomIn()}  label="Zoom in">  <ZoomIn  size={17} /></TBtn>
              <TBtn onClick={() => zoomOut()} label="Zoom out"> <ZoomOut size={17} /></TBtn>
              <TBtn onClick={() => setRotation(r => r - 90)} label="Rotate left">  <RotateCcw size={17} /></TBtn>
              <TBtn onClick={() => setRotation(r => r + 90)} label="Rotate right"> <RotateCw  size={17} /></TBtn>
              <TBtn onClick={() => { resetTransform(); setRotation(0); }} label="Reset" text="Reset" />
              <Sep />
              <TBtn onClick={() => triggerDownload(fileUrl, title)} label="Download"><Download size={17} /></TBtn>
              <TBtn onClick={onClose} label="Close" danger><X size={17} /></TBtn>
            </div>
          </div>
        </div>
      )}
    </TransformWrapper>
  );
}

/* ─── Toolbar atoms ─────────────────────────────────────────────────── */
function Sep() {
  return <div style={{ width: 1, height: 20, margin: "0 4px", background: "rgba(255,255,255,0.1)", borderRadius: 1, flexShrink: 0 }} />;
}

function TBtn({ children, onClick, label, text, danger = false, disabled = false }: {
  children?: React.ReactNode; onClick?: () => void; label: string;
  text?: string; danger?: boolean; disabled?: boolean;
}) {
  const [hov, setHov] = useState(false);

  return (
    <button
      onClick={onClick} aria-label={label} disabled={disabled}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        minWidth: 38, minHeight: 38,
        paddingLeft: text ? 12 : 0, paddingRight: text ? 12 : 0,
        background: danger
          ? (hov ? "rgba(220,60,60,1)" : "rgba(200,50,50,0.85)")
          : (hov && !disabled ? "rgba(0,220,255,0.1)" : "transparent"),
        color: disabled ? "rgba(255,255,255,0.18)" : danger ? "#fff" : "rgba(255,255,255,0.8)",
        border: "none", borderRadius: 999,
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: 12, fontWeight: 600, gap: 4,
        transition: "background 0.15s, color 0.15s",
        fontFamily: "JetBrains Mono, monospace",
        letterSpacing: "0.04em",
        flexShrink: 0,
      }}
    >
      {children}
      {text && <span style={{ whiteSpace: "nowrap", fontSize: 11 }}>{text}</span>}
    </button>
  );
}
