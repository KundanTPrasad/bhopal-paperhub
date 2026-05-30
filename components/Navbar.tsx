"use client";

import { FaHome, FaUpload, FaInfoCircle } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import UploadPopup from "@/components/UploadPopup"; // adjust path as needed

const NAV_LINKS = [
  { href: "/",       icon: FaHome,        label: "Home"   },
  { href: "/upload", icon: FaUpload,      label: "Upload" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [showPopup, setShowPopup] = useState(false);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap');

        @keyframes navSlideDown {
          from { opacity:0; transform:translateY(-12px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes navBarIn {
          from { opacity:0; transform:translateY(16px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes glowPulse {
          0%,100% { box-shadow: 0 0 12px rgba(34,211,238,0.25); }
          50%      { box-shadow: 0 0 24px rgba(34,211,238,0.55); }
        }
        .nav-link-pill {
          position: relative;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 18px;
          border-radius: 999px;
          font-weight: 500;
          font-size: 0.95rem;
          letter-spacing: 0.02em;
          color: rgba(186,214,226,0.7);
          transition: color 200ms, background 200ms;
          text-decoration: none;
        }
        .nav-link-pill:hover {
          color: #fff;
          background: rgba(34,211,238,0.08);
        }
        .nav-link-pill.active {
          color: #22d3ee;
          background: rgba(34,211,238,0.12);
          border: 1px solid rgba(34,211,238,0.22);
        }
        .nav-link-pill.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 2px;
          border-radius: 2px;
          background: #22d3ee;
          box-shadow: 0 0 8px #22d3ee;
        }

        /* mobile tab */
        .mob-tab {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 0;
          flex: 1;
          color: rgba(186,214,226,0.45);
          text-decoration: none;
          transition: color 200ms;
          position: relative;
          font-size: 0.65rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-weight: 600;
        }
        .mob-tab.active {
          color: #22d3ee;
        }
        .mob-tab.active .mob-tab-icon-wrap {
          background: rgba(34,211,238,0.15);
          border-color: rgba(34,211,238,0.3);
        }
        .mob-tab-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid transparent;
          transition: background 200ms, border-color 200ms;
        }
        .mob-tab:active .mob-tab-icon-wrap {
          transform: scale(0.9);
        }

        /* upload CTA pill on desktop */
        .upload-cta {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 20px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.03em;
          color: #020d18;
          background: linear-gradient(135deg,#22d3ee,#0891b2);
          box-shadow: 0 0 20px rgba(34,211,238,0.3);
          border: none;
          cursor: pointer;
          transition: transform 180ms, box-shadow 180ms;
          text-decoration: none;
        }
        .upload-cta:hover {
          transform: translateY(-1px) scale(1.02);
          box-shadow: 0 0 32px rgba(34,211,238,0.5);
        }
        .upload-cta:active { transform: scale(0.97); }

        /* about button */
        .about-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 18px;
          border-radius: 999px;
          font-weight: 500;
          font-size: 0.95rem;
          color: rgba(186,214,226,0.7);
          background: none;
          border: none;
          cursor: pointer;
          transition: color 200ms, background 200ms;
          letter-spacing: 0.02em;
        }
        .about-btn:hover {
          color: #fff;
          background: rgba(34,211,238,0.08);
        }

        /* mobile about button */
        .mob-about-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 6px 0;
          flex: 1;
          color: rgba(186,214,226,0.45);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.65rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          font-weight: 600;
          transition: color 200ms;
        }
        .mob-about-btn:hover { color: #22d3ee; }
      `}</style>

      {/* ══════════════ TOP NAVBAR ══════════════ */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          width: "100%",
          borderBottom: "1px solid rgba(34,211,238,0.1)",
          background: "rgba(4,9,20,0.75)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          animation: "navSlideDown 400ms cubic-bezier(0.34,1.2,0.64,1) both",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 68,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* ── Logo ── */}
          <Link href="https://bhopal-paperhub.vercel.app/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <div
              style={{
                width: 46, height: 46,
                borderRadius: 14,
                background: "linear-gradient(135deg,rgba(34,211,238,0.18),rgba(8,145,178,0.1))",
                border: "1px solid rgba(34,211,238,0.28)",
                display: "flex", alignItems: "center", justifyContent: "center",
                animation: "glowPulse 3s ease-in-out infinite",
                flexShrink: 0,
              }}
            >
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "0.95rem",
                color: "#22d3ee",
                letterSpacing: "0.04em",
              }}>BPH</span>
            </div>

            <div style={{ lineHeight: 1 }}>
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.05rem,3vw,1.35rem)",
                color: "#fff",
                letterSpacing: "-0.01em",
              }}>
                Bhopal{" "}
                <span style={{
                  background: "linear-gradient(90deg,#22d3ee,#67e8f9)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>PaperHub</span>
              </span>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: 4 }}>

            <Link href="https://bhopal-paperhub.vercel.app/" className={`nav-link-pill ${isActive("/") ? "active" : ""}`}>
              <FaHome size={14} />
              Home
            </Link>

            {/* About — opens popup */}
            <button
              className="about-btn"
              onClick={() => setShowPopup(true)}
            >
              <FaInfoCircle size={14} />
              About
            </button>

            {/* Upload CTA */}
            <Link href="/upload" className="upload-cta" style={{ marginLeft: 8 }}>
              <FaUpload size={13} />
              Upload Paper
            </Link>
          </div>
        </div>
      </nav>

      {/* ══════════════ MOBILE BOTTOM NAV ══════════════ */}
      <div
        className="md:hidden"
        style={{
          position: "fixed",
          bottom: 0, left: 0, right: 0,
          zIndex: 50,
          background: "rgba(4,9,20,0.88)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(34,211,238,0.12)",
          paddingBottom: "env(safe-area-inset-bottom)",
          animation: "navBarIn 400ms 100ms cubic-bezier(0.34,1.2,0.64,1) both",
        }}
      >
        <div style={{ display: "flex", alignItems: "stretch", padding: "6px 8px" }}>

          {/* Home */}
          <Link href="/" className={`mob-tab ${isActive("/") ? "active" : ""}`}>
            <div className="mob-tab-icon-wrap">
              <FaHome size={17} />
            </div>
            Home
          </Link>

          {/* Upload — prominent center button */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Link
              href="/upload"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                textDecoration: "none",
              }}
            >
              <div style={{
                width: 52, height: 52,
                borderRadius: 18,
                background: "linear-gradient(135deg,#22d3ee,#0891b2)",
                boxShadow: "0 0 24px rgba(34,211,238,0.45)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#020d18",
                marginTop: -12,
                border: "2px solid rgba(255,255,255,0.15)",
              }}>
                <FaUpload size={18} />
              </div>
              <span style={{
                fontSize: "0.62rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                fontWeight: 700,
                color: "#22d3ee",
              }}>Upload</span>
            </Link>
          </div>

          {/* About — opens popup */}
          <button
            className="mob-about-btn"
            onClick={() => setShowPopup(true)}
          >
            <div className="mob-tab-icon-wrap">
              <FaInfoCircle size={17} />
            </div>
            About
          </button>

        </div>
      </div>

      {/* ══════════════ UPLOAD POPUP ══════════════ */}
      {showPopup && (
        <UploadPopup
          forceOpen
          onClose={() => setShowPopup(false)}
        />
      )}
    </>
  );
}
