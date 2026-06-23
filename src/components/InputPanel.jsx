/**
 * InputPanel.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Left/top panel containing:
 *   – Interview question input
 *   – Experience level dropdown
 *   – Draft answer textarea (with character counter)
 *   – "Generate" and "Clear" action buttons
 * ─────────────────────────────────────────────────────────────────────────────
 */

const EXPERIENCE_LEVELS = [
  { value: "junior", label: "🌱 Junior (0–2 years)" },
  { value: "mid",    label: "💼 Mid-level (3–5 years)" },
  { value: "senior", label: "🚀 Senior (6–10 years)" },
  { value: "lead",   label: "👑 Lead / Principal (10+ years)" },
];

const MAX_CHARS = 3000;

export default function InputPanel({
  question,
  level,
  draft,
  loading,
  onQuestionChange,
  onLevelChange,
  onDraftChange,
  onGenerate,
  onClear,
}) {
  const charCount = draft.length;
  const charPct   = Math.min((charCount / MAX_CHARS) * 100, 100);
  const isOverMax = charCount > MAX_CHARS;
  const canGenerate = question.trim().length > 0 && draft.trim().length > 0 && !loading;

  return (
    <section
      className="glass-card input-panel"
      aria-label="Answer input form"
    >
      {/* Panel heading */}
      <div className="panel-title">
        <span className="panel-title-icon" aria-hidden="true">✍️</span>
        Your Draft Answer
      </div>

      <div className="form-grid">
        {/* ── Interview Question ── */}
        <div className="form-group full-width">
          <label className="form-label" htmlFor="interview-question">
            Interview Question
          </label>
          <input
            id="interview-question"
            type="text"
            className="form-input"
            placeholder='e.g. "Tell me about a time you resolved a conflict at work"'
            value={question}
            onChange={(e) => onQuestionChange(e.target.value)}
            maxLength={300}
            aria-required="true"
            aria-describedby="question-hint"
            disabled={loading}
            autoComplete="off"
          />
          <span id="question-hint" className="char-count" aria-live="polite">
            {question.length} / 300
          </span>
        </div>

        {/* ── Experience Level ── */}
        <div className="form-group full-width">
          <label className="form-label" htmlFor="experience-level">
            Experience Level
          </label>
          <select
            id="experience-level"
            className="form-select"
            value={level}
            onChange={(e) => onLevelChange(e.target.value)}
            disabled={loading}
            aria-required="true"
          >
            {EXPERIENCE_LEVELS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {/* ── Draft Answer Textarea ── */}
        <div className="form-group full-width">
          <label className="form-label" htmlFor="draft-answer">
            Your Draft Answer
            <span className="label-sub"> — write naturally, we'll structure it</span>
          </label>
          <textarea
            id="draft-answer"
            className="form-textarea"
            placeholder={`Paste your rough answer here...\n\nExample:\n"When I was at my last company, we had a major bug that crashed production. I was the on-call engineer, so I jumped in immediately, analysed the logs, rolled back the deployment, and communicated with stakeholders throughout. We restored service in 45 minutes and I wrote a postmortem that prevented similar incidents."`}
            value={draft}
            onChange={(e) => onDraftChange(e.target.value)}
            disabled={loading}
            aria-required="true"
            aria-describedby="char-counter"
            aria-invalid={isOverMax}
            spellCheck="true"
          />

          {/* Character progress bar */}
          <div className="char-progress-wrap">
            <div
              className="char-progress-bar"
              style={{
                width: `${charPct}%`,
                background: isOverMax
                  ? "var(--star-result)"
                  : charPct > 80
                  ? "var(--star-task)"
                  : "var(--accent-gradient)",
              }}
              aria-hidden="true"
            />
          </div>

          <span
            id="char-counter"
            className={`char-count ${isOverMax ? "char-over" : ""}`}
            aria-live="polite"
          >
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
          </span>
        </div>
      </div>

      {/* ── Action Row ── */}
      <div className="action-row">
        <button
          id="generate-btn"
          type="button"
          className="btn btn-primary"
          onClick={onGenerate}
          disabled={!canGenerate || isOverMax}
          aria-busy={loading}
          aria-label="Generate professional STAR format answer"
        >
          {loading ? (
            <>
              <span className="btn-spinner" aria-hidden="true" />
              Generating…
            </>
          ) : (
            <>
              <span aria-hidden="true">✨</span>
              Generate Professional Answer
            </>
          )}
        </button>

        <button
          id="clear-btn"
          type="button"
          className="btn btn-secondary"
          onClick={onClear}
          disabled={loading}
          aria-label="Clear all fields and reset the form"
        >
          <span aria-hidden="true">🗑️</span>
          Clear
        </button>
      </div>

      {/* Tips row */}
      {!draft.trim() && (
        <div className="tips-row" aria-hidden="true">
          <span className="tip-chip">💡 Be specific</span>
          <span className="tip-chip">📊 Include numbers</span>
          <span className="tip-chip">🎯 Focus on your role</span>
          <span className="tip-chip">⏱️ Add a timeframe</span>
        </div>
      )}
    </section>
  );
}
