/**
 * Footer.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Displays the creator's full name, email, branding line,
 * and the required "Built for Digital Heroes" link button.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-divider" aria-hidden="true" />

      {/* Creator details */}
      <p className="footer-name">Minu R</p>
      <a
        href="mailto:minusandeepr@gmail.com"
        className="footer-email"
        aria-label="Email Minu R"
      >
        minusandeepr@gmail.com
      </a>

      {/* Digital Heroes CTA */}
      <div className="footer-hero-wrap">
        <a
          id="footer-digital-heroes-btn"
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-btn footer-hero-btn"
          aria-label="Built for Digital Heroes"
        >
          <span aria-hidden="true">🦸</span>
          Built for Digital Heroes
        </a>
      </div>

      {/* Copyright */}
      <p className="footer-copy">
        © {currentYear} InterviewAce · Built with React + Vite · Ready for Vercel
      </p>
    </footer>
  );
}
