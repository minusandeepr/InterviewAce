/**
 * OutputPanel.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Displays the formatted STAR answer:
 *   – Output header with word + character count badges
 *   – Copy and Download buttons
 *   – 2×2 grid of StarCard components
 *   – Empty state when no answer has been generated yet
 * ─────────────────────────────────────────────────────────────────────────────
 */

import StarCard from "./StarCard";
import { buildFullAnswer, countWords } from "../utils/starFormatter";

export default function OutputPanel({ star, onCopy, onDownload }) {
  const hasAnswer = star !== null;

  // Aggregate full answer text for metrics
  const fullText = hasAnswer ? buildFullAnswer(star) : "";
  const wordCount = hasAnswer ? countWords(fullText) : 0;
  const charCount = hasAnswer ? fullText.length : 0;

  return (
    <section
      className="glass-card output-panel"
      aria-label="Generated STAR format answer"
      aria-live="polite"
    >
      {/* ── Header row ── */}
      <div className="output-header">
        <div className="output-title">
          <span aria-hidden="true">🎯</span>
          STAR Answer
        </div>

        {hasAnswer && (
          <div className="count-badges">
            {/* Word count */}
            <span className="word-count-badge" aria-label={`${wordCount} words`}>
              <span aria-hidden="true">📝</span>
              {wordCount} words
            </span>

            {/* Character count */}
            <span className="char-count-badge" aria-label={`${charCount} characters`}>
              <span aria-hidden="true">🔤</span>
              {charCount.toLocaleString()} chars
            </span>
          </div>
        )}
      </div>

      {/* ── Action buttons (only when answer exists) ── */}
      {hasAnswer && (
        <div className="output-actions">
          <button
            id="copy-btn"
            type="button"
            className="btn btn-secondary"
            onClick={onCopy}
            aria-label="Copy full STAR answer to clipboard"
          >
            <span aria-hidden="true">📋</span>
            Copy Answer
          </button>

          <button
            id="download-btn"
            type="button"
            className="btn btn-secondary"
            onClick={onDownload}
            aria-label="Download STAR answer as a text file"
          >
            <span aria-hidden="true">⬇️</span>
            Download .TXT
          </button>
        </div>
      )}

      {/* ── STAR cards grid ── */}
      {hasAnswer ? (
        <div className="star-grid" role="list">
          {["situation", "task", "action", "result"].map((type) => (
            <div key={type} role="listitem">
              <StarCard type={type} text={star[type]} />
            </div>
          ))}
        </div>
      ) : (
        /* ── Empty state ── */
        <div className="empty-state" role="img" aria-label="No answer generated yet">
          <div className="empty-icon">🎤</div>
          <p className="empty-title">Your STAR Answer Will Appear Here</p>
          <p className="empty-sub">
            Fill in the form on the left and click&nbsp;
            <strong>Generate Professional Answer</strong> to get started.
          </p>

          {/* STAR legend chips */}
          <div className="star-legend">
            {[
              { type: "situation", icon: "🔷", desc: "Set the scene" },
              { type: "task",      icon: "📋", desc: "Your responsibility" },
              { type: "action",    icon: "⚡", desc: "What you did" },
              { type: "result",    icon: "✅", desc: "The outcome" },
            ].map(({ type, icon, desc }) => (
              <div key={type} className={`legend-chip ${type}`}>
                <span aria-hidden="true">{icon}</span>
                <span className="legend-label">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                <span className="legend-desc">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
