/**
 * StarCard.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Renders a single STAR section card (Situation / Task / Action / Result).
 * Props:
 *   type   – 'situation' | 'task' | 'action' | 'result'
 *   text   – the formatted answer text for this section
 * ─────────────────────────────────────────────────────────────────────────────
 */

const META = {
  situation: { emoji: "🔷", label: "Situation", ariaLabel: "Situation section" },
  task:      { emoji: "📋", label: "Task",      ariaLabel: "Task section" },
  action:    { emoji: "⚡", label: "Action",    ariaLabel: "Action section" },
  result:    { emoji: "✅", label: "Result",    ariaLabel: "Result section" },
};

export default function StarCard({ type, text }) {
  const { emoji, label, ariaLabel } = META[type] || META.situation;

  return (
    <article
      className={`star-section ${type}`}
      aria-label={ariaLabel}
      role="region"
    >
      {/* Card header */}
      <div className="star-section-header">
        <span className="star-emoji" aria-hidden="true">{emoji}</span>
        <span className="star-label">{label}</span>
      </div>

      {/* Answer text */}
      <p className="star-text">{text}</p>
    </article>
  );
}
