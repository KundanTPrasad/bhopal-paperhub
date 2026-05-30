"use client";

import { useState } from "react";
import Image from "next/image";
import { Paper } from "@/types/Paper";
import ImageViewer from "./ImageViewer";

interface Props {
  paper: Paper;
}

export default function PaperCard({ paper }: Props) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          cursor: "pointer",
          background: "rgba(15,10,35,0.85)",
          border: `1px solid ${hovered ? "rgba(192,132,252,0.45)" : "rgba(192,132,252,0.12)"}`,
          transition: "transform 0.45s cubic-bezier(0.23,1,0.32,1), border-color 0.3s, box-shadow 0.4s",
          transform: hovered ? "translateY(-6px) scale(1.015)" : "none",
          boxShadow: hovered
            ? "0 0 40px rgba(192,132,252,0.12), 0 20px 60px rgba(0,0,0,0.4)"
            : "0 4px 24px rgba(0,0,0,0.3)",
          fontFamily: "'Syne', sans-serif",
        }}
      >
        {/* Glow border on hover */}
        <div style={{
          position: "absolute", inset: "-1px", borderRadius: "20px",
          background: "linear-gradient(135deg, rgba(192,132,252,0.35), rgba(129,140,248,0.25), transparent 65%)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s",
          pointerEvents: "none", zIndex: 0,
        }} />

        {/* Corner accents */}
        <div style={{
          position: "absolute", top: 12, right: 12,
          width: 18, height: 18,
          borderTop: "2px solid #c084fc", borderRight: "2px solid #c084fc",
          borderRadius: "0 4px 0 0", zIndex: 10,
          opacity: hovered ? 1 : 0, transition: "opacity 0.3s",
        }} />
        <div style={{
          position: "absolute", bottom: 12, left: 12,
          width: 18, height: 18,
          borderBottom: "2px solid #c084fc", borderLeft: "2px solid #c084fc",
          borderRadius: "0 0 0 4px", zIndex: 10,
          opacity: hovered ? 1 : 0, transition: "opacity 0.3s",
        }} />

        {/* Thumbnail */}
        <div style={{ position: "relative", height: 210, overflow: "hidden", background: "#100d28" }}>
          <Image
            src={paper.thumbnail}
            alt={paper.subject}
            fill
            style={{
              objectFit: "cover",
              filter: "brightness(0.75) saturate(0.85)",
              transform: hovered ? "scale(1.07)" : "scale(1)",
              transition: "transform 0.7s cubic-bezier(0.23,1,0.32,1)",
            }}
          />

          {/* Gradient fade to card body */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to bottom, transparent 35%, rgba(15,10,35,0.95) 100%)",
            zIndex: 2,
          }} />

          {/* File type badge */}
          <span style={{
            position: "absolute", top: 12, left: 12, zIndex: 6,
            fontFamily: "'DM Mono', monospace",
            fontSize: 10, fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#c084fc",
            background: hovered ? "rgba(192,132,252,0.18)" : "rgba(192,132,252,0.08)",
            border: "1px solid rgba(192,132,252,0.3)",
            borderRadius: 6, padding: "3px 9px",
            transition: "background 0.3s",
          }}>
            {paper.fileType.toUpperCase()}
          </span>

          {/* Subject label */}
          <div style={{
            position: "absolute", bottom: 12, left: 12, right: 12,
            zIndex: 6, fontSize: 17, fontWeight: 700,
            color: "#fff", lineHeight: 1.25,
            textShadow: "0 2px 14px rgba(0,0,0,0.7)",
          }}>
            {paper.subject}
          </div>
        </div>

        {/* Card body */}
        <div style={{ position: "relative", zIndex: 2, padding: "14px 16px 16px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
            {[paper.college, paper.branch, paper.examType].map((tag) => (
              <span key={tag} style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 10, letterSpacing: "0.04em",
                color: "rgba(192,132,252,0.8)",
                background: "rgba(192,132,252,0.08)",
                border: "1px solid rgba(192,132,252,0.18)",
                borderRadius: 999, padding: "3px 10px",
              }}>
                {tag}
              </span>
            ))}
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 10, letterSpacing: "0.04em",
              color: "#a5b4fc",
              background: "rgba(129,140,248,0.1)",
              border: "1px solid rgba(129,140,248,0.25)",
              borderRadius: 999, padding: "3px 10px",
            }}>
              Sem {paper.semester}
            </span>
          </div>

          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)",
          }}>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11, letterSpacing: "0.05em",
              color: "rgba(255,255,255,0.28)",
            }}>
              {paper.year}
            </span>

            <button
              onClick={(e) => { e.stopPropagation(); setOpen(true); }}
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 11, fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "#0d0a1a",
                background: btnHovered
                  ? "linear-gradient(135deg, #d8a0ff, #a5b4fc)"
                  : "linear-gradient(135deg, #c084fc, #818cf8)",
                border: "none", borderRadius: 8,
                padding: "6px 14px",
                cursor: "pointer",
                transition: "background 0.2s, transform 0.15s",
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
