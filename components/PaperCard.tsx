"use client";

import { useState } from "react";
import Image from "next/image";
import { Paper } from "@/types/Paper";
import ImageViewer from "./ImageViewer";

const styles = {
  card: {
    position: "relative" as const,
    borderRadius: "20px",
    overflow: "hidden",
    cursor: "pointer",
    background: "#0a0f1e",
    border: "1px solid rgba(0,220,255,0.15)",
    transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1), border-color 0.3s ease, box-shadow 0.4s ease",
    fontFamily: "'Syne', sans-serif",
  },
  cardHovered: {
    transform: "translateY(-6px) scale(1.015)",
    borderColor: "rgba(0,220,255,0.5)",
    boxShadow: "0 0 40px rgba(0,220,255,0.12)",
  },
  glowBorder: {
    position: "absolute" as const,
    inset: "-1px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, rgba(0,220,255,0.4), rgba(139,92,246,0.3), transparent 70%)",
    transition: "opacity 0.4s ease",
    pointerEvents: "none" as const,
    zIndex: 0,
  },
  cornerTR: {
    position: "absolute" as const,
    top: "12px",
    right: "12px",
    width: "20px",
    height: "20px",
    borderTop: "2px solid #00dcff",
    borderRight: "2px solid #00dcff",
    borderRadius: "0 4px 0 0",
    zIndex: 10,
    transition: "opacity 0.3s ease",
  },
  cornerBL: {
    position: "absolute" as const,
    bottom: "12px",
    left: "12px",
    width: "20px",
    height: "20px",
    borderBottom: "2px solid #00dcff",
    borderLeft: "2px solid #00dcff",
    borderRadius: "0 0 0 4px",
    zIndex: 10,
    transition: "opacity 0.3s ease",
  },
  thumbWrap: {
    position: "relative" as const,
    height: "210px",
    overflow: "hidden",
    background: "#0d1526",
  },
  scanLine: {
    position: "absolute" as const,
    left: 0,
    right: 0,
    height: "2px",
    background: "linear-gradient(90deg, transparent, #00dcff, transparent)",
    zIndex: 10,
    animation: "paperScan 2s linear infinite",
  },
  thumbOverlay: {
    position: "absolute" as const,
    inset: 0,
    background: "linear-gradient(to bottom, transparent 35%, #0a0f1e 100%)",
    zIndex: 2,
  },
  fileTypeBadge: {
    position: "absolute" as const,
    top: "12px",
    left: "12px",
    zIndex: 6,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "10px",
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    color: "#00dcff",
    background: "rgba(0,220,255,0.1)",
    border: "1px solid rgba(0,220,255,0.3)",
    borderRadius: "6px",
    padding: "3px 9px",
    transition: "background 0.3s",
  },
  fileTypeBadgeHovered: {
    background: "rgba(0,220,255,0.22)",
  },
  subjectLabel: {
    position: "absolute" as const,
    bottom: "12px",
    left: "12px",
    right: "12px",
    zIndex: 6,
    fontSize: "17px",
    fontWeight: 700,
    color: "#fff",
    lineHeight: 1.25,
    textShadow: "0 2px 14px rgba(0,0,0,0.7)",
  },
  cardBody: {
    position: "relative" as const,
    zIndex: 2,
    padding: "14px 16px 16px",
  },
  chips: {
    display: "flex" as const,
    flexWrap: "wrap" as const,
    gap: "6px",
    marginBottom: "12px",
  },
  chip: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "10px",
    letterSpacing: "0.04em",
    color: "rgba(125,216,238,0.85)",
    background: "rgba(0,180,220,0.1)",
    border: "1px solid rgba(0,180,220,0.2)",
    borderRadius: "999px",
    padding: "3px 10px",
    transition: "background 0.2s, border-color 0.2s",
  },
  chipAccent: {
    color: "#c4b5fd",
    background: "rgba(139,92,246,0.12)",
    border: "1px solid rgba(139,92,246,0.3)",
  },
  footer: {
    display: "flex" as const,
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
    paddingTop: "10px",
    borderTop: "1px solid rgba(255,255,255,0.06)",
  },
  yearTag: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "11px",
    letterSpacing: "0.05em",
    color: "rgba(255,255,255,0.3)",
  },
  viewBtn: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.05em",
    textTransform: "uppercase" as const,
    color: "#0a0f1e",
    background: "#00dcff",
    border: "none",
    borderRadius: "8px",
    padding: "6px 14px",
    cursor: "pointer",
    transition: "background 0.2s, transform 0.15s",
  },
} as const;

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  @keyframes paperScan {
    0%   { top: 0;     opacity: 0; }
    8%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { top: 210px; opacity: 0; }
  }
`;

interface Props {
  paper: Paper;
}

export default function PaperCard({ paper }: Props) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <>
      {/* Inject keyframes once */}
      <style>{globalCss}</style>

      <div
        onClick={() => setOpen(true)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          ...styles.card,
          ...(hovered ? styles.cardHovered : {}),
        }}
      >
        {/* Glow border */}
        <div style={{ ...styles.glowBorder, opacity: hovered ? 1 : 0 }} />

        {/* Corner accents */}
        <div style={{ ...styles.cornerTR, opacity: hovered ? 1 : 0 }} />
        <div style={{ ...styles.cornerBL, opacity: hovered ? 1 : 0 }} />

        {/* Thumbnail */}
        <div style={styles.thumbWrap}>
          {hovered && <div style={styles.scanLine} />}

          <Image
            src={paper.thumbnail}
            alt={paper.subject}
            fill
            style={{
              objectFit: "cover",
              filter: "brightness(0.75) saturate(0.9)",
              transform: hovered ? "scale(1.08)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.23,1,0.32,1)",
            }}
          />

          <div style={styles.thumbOverlay} />

          <span
            style={{
              ...styles.fileTypeBadge,
              ...(hovered ? styles.fileTypeBadgeHovered : {}),
            }}
          >
            {paper.fileType.toUpperCase()}
          </span>

          <div style={styles.subjectLabel}>{paper.subject}</div>
        </div>

        {/* Body */}
        <div style={styles.cardBody}>
          <div style={styles.chips}>
            {[paper.college, paper.branch, paper.examType].map((tag) => (
              <span key={tag} style={styles.chip}>{tag}</span>
            ))}
            <span style={{ ...styles.chip, ...styles.chipAccent }}>
              Sem {paper.semester}
            </span>
          </div>

          <div style={styles.footer}>
            <span style={styles.yearTag}>{paper.year}</span>
            <button
              onClick={(e) => { e.stopPropagation(); setOpen(true); }}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                ...styles.viewBtn,
                background: btnHovered ? "#33e7ff" : "#00dcff",
                transform: btnHovered ? "scale(1.05)" : "scale(1)",
              }}
            >
              View Paper
            </button>
          </div>
        </div>
      </div>

      {open && (
        <ImageViewer
          fileUrl={paper.fileUrl}
          fileType={paper.fileType}
          title={paper.subject}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
