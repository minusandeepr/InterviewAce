/**
 * starFormatter.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Deterministic STAR-format answer generator.
 * Converts a free-form draft answer into Situation / Task / Action / Result
 * sections using keyword heuristics and positional sentence weighting.
 * No external APIs — 100% offline, pure JavaScript.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Keyword maps for each STAR bucket ─────────────────────────────────────────
const KEYWORDS = {
  situation: [
    "when", "while", "during", "at the time", "previously", "in my", "was working",
    "i was", "our team", "the company", "the project", "the situation", "noticed",
    "we faced", "the problem", "background", "context", "environment", "found",
    "discovered", "realized", "scenario", "circumstances", "before", "prior",
  ],
  task: [
    "responsible for", "tasked with", "my role", "i had to", "needed to",
    "required to", "assigned", "my job", "objective", "goal", "aim",
    "expected to", "my responsibility", "challenge was", "needed", "had to ensure",
    "deliverable", "scope", "target", "mandate", "job was", "mission",
  ],
  action: [
    "i implemented", "i developed", "i built", "i designed", "i created",
    "i collaborated", "i worked with", "i led", "i coordinated", "i analysed",
    "i analyzed", "i resolved", "i fixed", "i wrote", "i refactored",
    "i introduced", "i proposed", "i presented", "i managed", "i organized",
    "i established", "i set up", "i deployed", "i communicated", "first",
    "then", "next", "subsequently", "additionally", "furthermore", "i also",
    "i began", "i started", "i decided", "i reached out", "i identified",
  ],
  result: [
    "as a result", "consequently", "ultimately", "in the end", "the outcome",
    "this led to", "this resulted in", "we achieved", "i achieved", "improved",
    "increased", "reduced", "saved", "boosted", "delivered", "completed",
    "successfully", "received", "earned", "won", "recognised", "recognized",
    "promoted", "feedback", "exceeded", "met", "surpassed", "performance",
    "impact", "% ", "percent", "times faster", "x faster", "cut down",
  ],
};

// ── Experience-level prefix library ──────────────────────────────────────────
const PREFIXES = {
  junior: {
    situation: "Early in my career, I encountered a situation where",
    task: "I was given the responsibility to",
    action: "To address this, I took the following steps:",
    result: "As a result of my efforts,",
  },
  mid: {
    situation: "In my role, I encountered a challenging scenario where",
    task: "I was tasked with the responsibility of",
    action: "To tackle this effectively, I:",
    result: "The outcome of these actions was significant:",
  },
  senior: {
    situation: "Drawing on my experience, I identified a critical situation where",
    task: "I took ownership and was accountable for",
    action: "I executed a strategic, multi-step approach:",
    result: "The measurable impact of this initiative was:",
  },
  lead: {
    situation: "As a leader, I recognised a key opportunity/challenge where",
    task: "I assumed full ownership and chartered a course to",
    action: "I orchestrated a comprehensive solution by:",
    result: "This initiative delivered transformational results:",
  },
};

// ── Sentence tokeniser ────────────────────────────────────────────────────────
function tokeniseSentences(text) {
  return text
    .replace(/\r\n/g, "\n")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

// ── Score a sentence against a keyword list ───────────────────────────────────
function scoreAgainst(sentence, keywords) {
  const lower = sentence.toLowerCase();
  return keywords.reduce((acc, kw) => acc + (lower.includes(kw) ? 1 : 0), 0);
}

// ── Assign each sentence to its best STAR bucket ─────────────────────────────
function classifySentences(sentences) {
  const buckets = { situation: [], task: [], action: [], result: [] };

  sentences.forEach((sentence, idx) => {
    const scores = {};
    Object.entries(KEYWORDS).forEach(([bucket, kws]) => {
      scores[bucket] = scoreAgainst(sentence, kws);
    });

    const maxScore = Math.max(...Object.values(scores));

    if (maxScore > 0) {
      // Pick the bucket with the highest score
      const best = Object.entries(scores).reduce((a, b) =>
        a[1] >= b[1] ? a : b
      )[0];
      buckets[best].push(sentence);
    } else {
      // Fall back to positional heuristic
      const total = sentences.length;
      const pos = idx / total;
      if (pos < 0.25) buckets.situation.push(sentence);
      else if (pos < 0.45) buckets.task.push(sentence);
      else if (pos < 0.75) buckets.action.push(sentence);
      else buckets.result.push(sentence);
    }
  });

  return buckets;
}

// ── Ensure every bucket has at least one sentence ────────────────────────────
function redistributeEmpty(buckets, sentences) {
  const keys = ["situation", "task", "action", "result"];
  const total = sentences.length;

  if (total === 0) return buckets;

  const quarter = Math.ceil(total / 4);

  keys.forEach((key, i) => {
    if (buckets[key].length === 0) {
      const start = i * quarter;
      const slice = sentences.slice(start, start + quarter);
      if (slice.length > 0) {
        buckets[key] = slice;
      } else {
        buckets[key] = [sentences[sentences.length - 1]];
      }
    }
  });

  return buckets;
}

// ── Apply experience-level prefixes ──────────────────────────────────────────
function applyPrefixes(buckets, level) {
  const prefix = PREFIXES[level] || PREFIXES.mid;
  return {
    situation: `${prefix.situation} ${buckets.situation.join(" ")}`,
    task: `${prefix.task} ${buckets.task.join(" ")}`,
    action: `${prefix.action}\n${buckets.action.join(" ")}`,
    result: `${prefix.result} ${buckets.result.join(" ")}`,
  };
}

// ── Enhance for experience level ─────────────────────────────────────────────
function enhanceForLevel(text, level) {
  if (level === "junior") return text;

  const enhancements = {
    mid: [
      [/\bi fixed\b/gi, "I proactively resolved"],
      [/\bi made\b/gi, "I engineered"],
      [/\bgood\b/gi, "effective"],
    ],
    senior: [
      [/\bi fixed\b/gi, "I strategically resolved"],
      [/\bi made\b/gi, "I architected"],
      [/\bgood\b/gi, "high-impact"],
      [/\bi worked\b/gi, "I spearheaded"],
    ],
    lead: [
      [/\bi fixed\b/gi, "I orchestrated the resolution of"],
      [/\bi made\b/gi, "I architected and delivered"],
      [/\bgood\b/gi, "transformative"],
      [/\bi worked\b/gi, "I championed"],
      [/\bmy team\b/gi, "my cross-functional team"],
    ],
  };

  const rules = enhancements[level] || [];
  return rules.reduce((t, [pattern, replacement]) => t.replace(pattern, replacement), text);
}

// ── Count words in a string ───────────────────────────────────────────────────
export function countWords(text) {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

// ── Build full plain-text answer from STAR sections ──────────────────────────
export function buildFullAnswer(star) {
  return [
    `🔷 SITUATION\n${star.situation}`,
    `📋 TASK\n${star.task}`,
    `⚡ ACTION\n${star.action}`,
    `✅ RESULT\n${star.result}`,
  ].join("\n\n");
}

// ── Main export ───────────────────────────────────────────────────────────────
/**
 * formatToSTAR
 * @param {string} question     - The interview question (used for context)
 * @param {string} draft        - The user's rough answer
 * @param {string} level        - 'junior' | 'mid' | 'senior' | 'lead'
 * @returns {{ situation, task, action, result }}
 */
export function formatToSTAR(question, draft, level = "mid") {
  const sentences = tokeniseSentences(draft);

  if (sentences.length === 0) {
    return {
      situation: "Please provide more context about the situation you faced.",
      task: "Describe what you were required to achieve.",
      action: "Explain the specific steps you took to address the challenge.",
      result: "Share the measurable outcomes or impact of your actions.",
    };
  }

  let buckets = classifySentences(sentences);
  buckets = redistributeEmpty(buckets, sentences);

  const prefixed = applyPrefixes(buckets, level);

  // Apply level-specific language enhancement
  const enhanced = {};
  Object.entries(prefixed).forEach(([key, val]) => {
    enhanced[key] = enhanceForLevel(val, level);
  });

  return enhanced;
}
