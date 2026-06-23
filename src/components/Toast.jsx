/**
 * Toast.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Animated toast notification displayed after copying the answer.
 * Renders only when `visible` prop is true; CSS handles fade-in / fade-out.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default function Toast({ visible, message = "✅ Copied to clipboard!" }) {
  if (!visible) return null;

  return (
    <div
      className="toast"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message}
    </div>
  );
}
