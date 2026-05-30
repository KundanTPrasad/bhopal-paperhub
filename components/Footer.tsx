const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  .ft {
    border-top: 1px solid rgba(0,220,255,0.1);
    padding: 32px 40px 28px;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 16px;
    font-family: 'JetBrains Mono', monospace;
    position: relative;
    overflow: hidden;
  }

  @keyframes ftScan {
    0%   { left: -50%; }
    100% { left: 110%; }
  }
  .ft-scan {
    position: absolute;
    top: 0; left: -50%;
    width: 50%; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,220,255,0.4), transparent);
    animation: ftScan 5s ease-in-out infinite;
    pointer-events: none;
  }

  .ft-left {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .ft-brand {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.01em;
  }
  .ft-brand span { color: #00dcff; }
  .ft-copy {
    font-size: 10px;
    color: rgba(255,255,255,0.2);
    letter-spacing: 0.04em;
  }

  .ft-cta {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 9px 20px;
    border-radius: 8px;
    background: rgba(0,220,255,0.08);
    border: 1px solid rgba(0,220,255,0.2);
    color: #00dcff;
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-decoration: none;
    transition: background 0.2s, border-color 0.2s, transform 0.15s;
    white-space: nowrap;
  }
  .ft-cta:hover {
    background: rgba(0,220,255,0.15);
    border-color: rgba(0,220,255,0.45);
    transform: translateY(-1px);
  }
  .ft-cta svg {
    width: 13px; height: 13px;
    stroke: #00dcff; fill: none;
    stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
    flex-shrink: 0;
  }

  .ft-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3px;
  }
  .ft-email {
    font-size: 10px;
    color: rgba(0,220,255,0.45);
    letter-spacing: 0.04em;
    text-decoration: none;
    transition: color 0.2s;
  }
  .ft-email:hover { color: #00dcff; }
  .ft-tagline {
    font-size: 10px;
    color: rgba(255,255,255,0.15);
    letter-spacing: 0.04em;
  }

  @media (max-width: 640px) {
    .ft {
      grid-template-columns: 1fr;
      justify-items: center;
      text-align: center;
      padding: 24px 20px 20px;
      gap: 14px;
    }
    .ft-left { align-items: center; }
    .ft-right { align-items: center; }
  }
`;

export default function Footer() {
  return (
    <>
      <style>{css}</style>
      <footer className="ft" spellCheck={false}>
        <div className="ft-scan" />

        <div className="ft-left">
          <span className="ft-brand">Bhopal <span>PaperHub</span></span>
          <span className="ft-copy">© 2026 All rights reserved.</span>
        </div>

        <a href="/upload" className="ft-cta">
          <svg viewBox="0 0 24 24">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Upload a Paper
        </a>

        <div className="ft-right">
          <a href="mailto:contact@bhopalpaperhub.in" className="ft-email">
            contact@bhopalpaperhub.in
          </a>
          <span className="ft-tagline">Helping students since 2026</span>
        </div>
      </footer>
    </>
  );
}
