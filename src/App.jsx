/**
 * App.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Root component. Holds all application state and coordinates:
 *   – Form inputs (question, level, draft)
 *   – Generate logic with simulated loading delay
 *   – Copy to clipboard + toast notification
 *   – Download as TXT
 *   – Clear / reset
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useCallback, useRef } from "react";

import Header      from "./components/Header";
import InputPanel  from "./components/InputPanel";
import OutputPanel from "./components/OutputPanel";
import Footer      from "./components/Footer";
import Loader      from "./components/Loader";
import Toast       from "./components/Toast";

import { formatToSTAR, buildFullAnswer } from "./utils/starFormatter";

// Simulated processing delay (ms) — feels intentional, not instant
const PROCESSING_DELAY = 1200;

export default function App() {
  /* ── Form state ─────────────────────────────────────────────────────────── */
  const [question, setQuestion] = useState("");
  const [level,    setLevel]    = useState("mid");
  const [draft,    setDraft]    = useState("");

  /* ── Output state ──────────────────────────────────────────────────────── */
  const [starAnswer, setStarAnswer] = useState(null); // null = not yet generated
  const [loading,    setLoading]    = useState(false);

  /* ── Toast state ───────────────────────────────────────────────────────── */
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef(null);

  /* ── Generate handler ──────────────────────────────────────────────────── */
  const handleGenerate = useCallback(() => {
    if (!question.trim() || !draft.trim()) return;

    setLoading(true);
    setStarAnswer(null);

    // Simulate processing time for a polished UX
    setTimeout(() => {
      const result = formatToSTAR(question, draft, level);
      setStarAnswer(result);
      setLoading(false);

      // Scroll output panel into view on mobile
      setTimeout(() => {
        document.getElementById("output-anchor")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }, PROCESSING_DELAY);
  }, [question, draft, level]);

  /* ── Copy handler ──────────────────────────────────────────────────────── */
  const handleCopy = useCallback(async () => {
    if (!starAnswer) return;

    const fullText = buildFullAnswer(starAnswer);

    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // Fallback for browsers that block clipboard API
      const ta = document.createElement("textarea");
      ta.value = fullText;
      ta.style.position = "fixed";
      ta.style.opacity  = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }

    // Show toast
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastVisible(true);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2500);
  }, [starAnswer]);

  /* ── Download handler ──────────────────────────────────────────────────── */
  const handleDownload = useCallback(() => {
    if (!starAnswer) return;

    const fullText = buildFullAnswer(starAnswer);
    const fileName = `InterviewAce-STAR-Answer-${Date.now()}.txt`;

    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url  = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href     = url;
    link.download = fileName;
    link.click();

    // Clean up object URL
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [starAnswer]);

  /* ── Clear handler ─────────────────────────────────────────────────────── */
  const handleClear = useCallback(() => {
    setQuestion("");
    setLevel("mid");
    setDraft("");
    setStarAnswer(null);
    setToastVisible(false);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  /* ── Render ────────────────────────────────────────────────────────────── */
  return (
    <div className="app-wrapper">
      {/* Loading overlay */}
      {loading && <Loader />}

      {/* Toast notification */}
      <Toast visible={toastVisible} message="✅ Answer copied to clipboard!" />

      {/* Page header */}
      <Header />

      {/* Main content */}
      <main id="main-content" aria-label="InterviewAce main content">
        {/* Input form */}
        <InputPanel
          question={question}
          level={level}
          draft={draft}
          loading={loading}
          onQuestionChange={setQuestion}
          onLevelChange={setLevel}
          onDraftChange={setDraft}
          onGenerate={handleGenerate}
          onClear={handleClear}
        />

        {/* Scroll anchor for mobile auto-scroll */}
        <div id="output-anchor" aria-hidden="true" />

        {/* Output panel */}
        <OutputPanel
          star={starAnswer}
          onCopy={handleCopy}
          onDownload={handleDownload}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
