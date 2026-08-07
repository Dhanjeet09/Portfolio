"use client";

import { useEffect, useMemo, useState } from "react";

interface Token {
  text: string;
  color: string;
}

/**
 * The code shown inside the hero editor window, tokenized with
 * Catppuccin syntax colors.
 */
const LINES: Token[][] = [
  [
    { text: "import ", color: "#cdd6f4" },
    { text: "{ ", color: "#89b4fa" },
    { text: "NextResponse", color: "#cdd6f4" },
    { text: " }", color: "#89b4fa" },
    { text: " from ", color: "#cdd6f4" },
    { text: "'next/server'", color: "#a6e3a1" },
  ],
  [
    { text: "import ", color: "#cdd6f4" },
    { text: "{ ", color: "#89b4fa" },
    { text: "React", color: "#cdd6f4" },
    { text: " }", color: "#89b4fa" },
    { text: " from ", color: "#cdd6f4" },
    { text: "'react'", color: "#a6e3a1" },
  ],
  [
    { text: "export default ", color: "#cba6f7" },
    { text: "function ", color: "#cba6f7" },
    { text: "Home", color: "#f9e2af" },
    { text: "() {", color: "#cdd6f4" },
  ],
  [
    { text: "  return ", color: "#cba6f7" },
    { text: "(", color: "#cdd6f4" },
  ],
  [{ text: "    <main>", color: "#89b4fa" }],
  [
    { text: "      <h1>", color: "#89b4fa" },
    { text: "Hello World", color: "#f38ba8" },
    { text: "</h1>", color: "#89b4fa" },
  ],
  [{ text: "    </main>", color: "#89b4fa" }],
  [{ text: "  )", color: "#cdd6f4" }],
  [{ text: "}", color: "#cdd6f4" }],
];

interface Char {
  ch: string;
  color: string;
  line: number;
}

const TYPING_DELAY = 38;
const LINE_END_PAUSE = 340;
const RESTART_PAUSE = 4200;

/**
 * Animated code-editor window. Types the code character-by-character
 * in a loop with a blinking caret.
 *
 * - SSR / no-JS: renders the fully typed code (no flash of empty editor)
 * - prefers-reduced-motion: static, fully typed, no caret
 */
export default function CodeEditor() {
  const model = useMemo(() => {
    const chars: Char[] = [];
    const lineStart: number[] = [];
    LINES.forEach((tokens, lineIdx) => {
      lineStart.push(chars.length);
      for (const token of tokens) {
        for (const ch of token.text) {
          chars.push({ ch, color: token.color, line: lineIdx });
        }
      }
    });
    return { chars, lineStart, total: chars.length };
  }, []);

  // Initial render matches SSR (fully typed code) — typing starts after
  // mount, so hydration is clean and there's no flash of an empty editor.
  const [typed, setTyped] = useState(() => model.total);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setTyped(model.total);
      return;
    }

    let cancelled = false;
    let timer = 0;
    let cursor = 0;

    const step = () => {
      if (cancelled) return;
      cursor += 1;
      setTyped(cursor);

      if (cursor >= model.total) {
        timer = window.setTimeout(() => {
          if (!cancelled) {
            cursor = 0;
            setTyped(0);
            step();
          }
        }, RESTART_PAUSE);
        return;
      }

      const previous = model.chars[cursor - 1];
      const next = model.chars[cursor];
      const atLineEnd = previous.line !== next.line;
      timer = window.setTimeout(step, atLineEnd ? LINE_END_PAUSE : TYPING_DELAY);
    };

    // Brief pause before the first keystroke.
    timer = window.setTimeout(() => {
      if (cancelled) return;
      setTyped(0);
      step();
    }, 700);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [model, prefersReduced]);

  const activeLine = typed > 0 ? model.chars[typed - 1].line : 0;
  const showCaret = !prefersReduced;

  const renderLine = (lineIdx: number) => {
    const start = model.lineStart[lineIdx];
    const end =
      lineIdx + 1 < model.lineStart.length ? model.lineStart[lineIdx + 1] : model.total;
    const count = Math.max(0, Math.min(typed, end) - start);

    const segments: { color: string; text: string }[] = [];
    for (let i = 0; i < count; i += 1) {
      const c = model.chars[start + i];
      const last = segments[segments.length - 1];
      if (last && last.color === c.color) {
        last.text += c.ch;
      } else {
        segments.push({ color: c.color, text: c.ch });
      }
    }

    return (
      <div key={lineIdx}>
        {segments.map((segment, i) => (
          <span key={i} style={{ color: segment.color }}>
            {segment.text}
          </span>
        ))}
        {lineIdx === activeLine && showCaret && (
          <span className="typing-caret text-[#cdd6f4]" aria-hidden="true" />
        )}
      </div>
    );
  };

  return (
    <div
      className="relative z-10 overflow-hidden rounded-2xl border border-outline-variant/40 shadow-elevation-3"
      role="img"
      aria-label="Code editor preview"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 bg-[#1e1e2e] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#f38ba8]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#f9e2af]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#a6e3a1]" aria-hidden="true" />
        <span className="ml-4 font-mono text-xs text-[#6c7086]">page.tsx</span>
      </div>

      {/* Code content */}
      <div className="bg-[#11111b] p-5 font-mono text-sm leading-7" aria-hidden="true">
        {model.lineStart.map((_, i) => renderLine(i))}
      </div>
    </div>
  );
}
