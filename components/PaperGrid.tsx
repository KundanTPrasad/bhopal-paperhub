"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import ImageViewer from "./ImageViewer";

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  @keyframes paperScan {
    0%   { top: 0;     opacity: 0; }
    8%   { opacity: 1; }
    92%  { opacity: 1; }
    100% { top: 180px; opacity: 0; }
  }

  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .paper-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 14px;
  }

  @media (max-width: 1280px) {
    .paper-grid { grid-template-columns: repeat(4, 1fr); }
  }
  @media (max-width: 1024px) {
    .paper-grid { grid-template-columns: repeat(3, 1fr); }
  }
  @media (max-width: 640px) {
    .paper-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  }
  @media (max-width: 380px) {
    .paper-grid { grid-template-columns: 1fr; }
  }

  .paper-card {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    background: #0a0f1e;
    border: 1px solid rgba(0,220,255,0.12);
    transition: transform 0.45s cubic-bezier(0.23,1,0.32,1),
                border-color 0.3s ease,
                box-shadow 0.4s ease;
    animation: fadeInUp 0.4s ease both;
    font-family: 'Syne', sans-serif;
  }
  .paper-card:hover {
    transform: translateY(-5px) scale(1.02);
    border-color: rgba(0,220,255,0.45);
    box-shadow: 0 0 32px rgba(0,220,255,0.1);
  }
  .paper-card:hover .glow-border  { opacity: 1; }
  .paper-card:hover .corner-tr    { opacity: 1; }
  .paper-card:hover .corner-bl    { opacity: 1; }
  .paper-card:hover .scan-line    { opacity: 1; }
  .paper-card:hover .thumb-img    { transform: scale(1.08); filter: brightness(0.8) saturate(0.95); }
  .paper-card:hover .badge        { background: rgba(0,220,255,0.22); }
  .paper-card:hover .view-btn     { opacity: 1; transform: translateY(0); }

  .glow-border {
    position: absolute;
    inset: -1px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(0,220,255,0.35), rgba(139,92,246,0.25), transparent 65%);
    opacity: 0;
    transition: opacity 0.4s ease;
    pointer-events: none;
    z-index: 0;
  }

  .corner-tr {
    position: absolute;
    top: 8px; right: 8px;
    width: 14px; height: 14px;
    border-top: 1.5px solid #00dcff;
    border-right: 1.5px solid #00dcff;
    border-radius: 0 3px 0 0;
    z-index: 10;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  .corner-bl {
    position: absolute;
    bottom: 8px; left: 8px;
    width: 14px; height: 14px;
    border-bottom: 1.5px solid #00dcff;
    border-left: 1.5px solid #00dcff;
    border-radius: 0 0 0 3px;
    z-index: 10;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .thumb-wrap {
    position: relative;
    height: 150px;
    overflow: hidden;
    background: #0d1526;
  }
  .thumb-img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    filter: brightness(0.72) saturate(0.85);
    transition: transform 0.65s cubic-bezier(0.23,1,0.32,1),
                filter 0.4s ease;
  }
  .thumb-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 30%, #0a0f1e 100%);
    z-index: 2;
  }
  .scan-line {
    position: absolute;
    left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00dcff, transparent);
    z-index: 10;
    opacity: 0;
    animation: paperScan 2.2s linear infinite;
  }

  .badge {
    position: absolute;
    top: 8px; left: 8px;
    z-index: 6;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #00dcff;
    background: rgba(0,220,255,0.1);
    border: 1px solid rgba(0,220,255,0.28);
    border-radius: 5px;
    padding: 2px 7px;
    transition: background 0.3s;
  }

  .subject-label {
    position: absolute;
    bottom: 10px; left: 10px; right: 10px;
    z-index: 6;
    font-size: 13px;
    font-weight: 700;
    color: #fff;
    line-height: 1.3;
    text-shadow: 0 2px 12px rgba(0,0,0,0.8);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .view-btn {
    position: absolute;
    inset: 0;
    z-index: 7;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(10,15,30,0.55);
    opacity: 0;
    transform: translateY(6px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  .view-btn span {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #0a0f1e;
    background: #00dcff;
    border-radius: 7px;
    padding: 6px 14px;
  }

  .card-body {
    position: relative;
    z-index: 2;
    padding: 10px 12px 12px;
  }

  .meta-row {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 8px;
  }

  .chip {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    letter-spacing: 0.04em;
    color: rgba(125,216,238,0.85);
    background: rgba(0,180,220,0.09);
    border: 1px solid rgba(0,180,220,0.18);
    border-radius: 999px;
    padding: 2px 8px;
  }
  .chip-accent {
    color: #c4b5fd;
    background: rgba(139,92,246,0.1);
    border-color: rgba(139,92,246,0.28);
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 8px;
    border-top: 1px solid rgba(255,255,255,0.055);
  }
  .year-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.05em;
    color: rgba(255,255,255,0.28);
  }
  .exam-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 9px;
    color: rgba(0,220,255,0.6);
    letter-spacing: 0.04em;
  }

  .skeleton {
    background: linear-gradient(90deg, #0d1526 25%, #121d34 50%, #0d1526 75%);
    background-size: 400px 100%;
    animation: shimmer 1.4s infinite;
    border-radius: 16px;
    height: 220px;
    border: 1px solid rgba(0,220,255,0.07);
  }

  .empty-state {
    grid-column: 1 / -1;
    text-align: center;
    padding: 60px 20px;
    font-family: 'Syne', sans-serif;
    color: rgba(255,255,255,0.2);
  }
  .empty-state svg {
    margin: 0 auto 16px;
    display: block;
    opacity: 0.2;
  }
  .empty-state p { font-size: 14px; margin: 0; }
`;

export default function PaperGrid({ filters }: { filters: any }) {
  const [papers, setPapers]           = useState<any[]>([]);
  const [loading, setLoading]         = useState(true);
  const [selectedPaper, setSelectedPaper] = useState<any>(null);

  useEffect(() => { fetchPapers(); }, [filters]);

  const fetchPapers = async () => {
    setLoading(true);
    let query = supabase.from("papers").select("*").eq("status", "approved");

    if (filters.college)  query = query.eq("college",    filters.college);
    if (filters.branch)   query = query.eq("branch",     filters.branch);
    if (filters.semester) query = query.eq("semester",   Number(filters.semester));
    if (filters.subject)  query = query.eq("subject",    filters.subject);
    if (filters.year)     query = query.eq("year",       Number(filters.year));
    if (filters.examType) query = query.eq("exam_type",  filters.examType);

    const { data, error } = await query.order("year", { ascending: false });
    if (error) console.error(error);
    setPapers(data || []);
    setLoading(false);
  };

  return (
    <>
      <style>{globalCss}</style>

      <div className="paper-grid">
        {loading
          ? Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ animationDelay: `${i * 0.06}s` }} />
            ))
          : papers.length === 0
          ? (
            <div className="empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M9 12h6m-3-3v6M3 12a9 9 0 1 0 18 0A9 9 0 0 0 3 12z" strokeLinecap="round"/>
              </svg>
              <p>No papers found for selected filters</p>
            </div>
          )
          : papers.map((paper, i) => (
            <div
              key={paper.id}
              className="paper-card"
              style={{ animationDelay: `${i * 0.04}s` }}
              onClick={() => setSelectedPaper(paper)}
            >
              <div className="glow-border" />
              <div className="corner-tr" />
              <div className="corner-bl" />

              <div className="thumb-wrap">
                <div className="scan-line" />
                <img src={paper.thumbnail_url} alt={paper.subject} className="thumb-img" />
                <div className="thumb-overlay" />
                <span className="badge">{paper.file_type}</span>
                <div className="subject-label">{paper.subject}</div>
                <div className="view-btn"><span>View Paper</span></div>
              </div>

              <div className="card-body">
                <div className="meta-row">
                  <span className="chip">{paper.college}</span>
                  <span className="chip">{paper.branch}</span>
                  <span className={`chip chip-accent`}>Sem {paper.semester}</span>
                </div>
                <div className="card-footer">
                  <span className="year-tag">{paper.year}</span>
                  <span className="exam-tag">{paper.exam_type}</span>
                </div>
              </div>
            </div>
          ))
        }
      </div>

      {selectedPaper && (
        <ImageViewer
          fileUrl={selectedPaper.file_url}
          fileType={selectedPaper.file_type}
          title={selectedPaper.subject}
          onClose={() => setSelectedPaper(null)}
        />
      )}
    </>
  );
}
