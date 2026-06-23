/**
 * Loader.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Full-screen glassmorphism overlay shown during answer generation.
 * The "processing time" is a simulated 1.2-second delay for UX feedback.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default function Loader() {
  return (
    <div
      className="loader-overlay"
      role="status"
      aria-label="Generating your professional answer, please wait"
      aria-live="assertive"
    >
      {/* Spinning gradient ring */}
      <div className="loader-ring" aria-hidden="true" />

      {/* Text + animated dots */}
      <p className="loader-text">
        Formatting your answer
        <span className="loader-dots" aria-hidden="true">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
    </div>
  );
}
