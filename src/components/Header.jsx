/**
 * Header.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * App title, tagline, animated badge, and the "Built for Digital Heroes" CTA.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default function Header() {
  return (
    <header className="header" role="banner">
      {/* Live badge */}
      <div className="header-badge" aria-hidden="true">
        <span className="header-badge-dot" />
        AI-Powered Formatting · No Account Needed
      </div>

      {/* App title */}
      <h1 className="header-title">
        Interview<span className="title-accent">Ace</span>
      </h1>

      {/* Subtitle */}
      <p className="header-subtitle">
        Transform your rough interview thoughts into polished&nbsp;
        <strong>STAR-format</strong> answers in seconds — no AI APIs, 100% offline.
      </p>

      {/* CTA button */}
      <a
        id="digital-heroes-btn"
        href="https://digitalheroesco.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hero-btn"
        aria-label="Visit Digital Heroes Co website"
      >
        <span aria-hidden="true">🦸</span>
        Built for Digital Heroes
      </a>
    </header>
  );
}
