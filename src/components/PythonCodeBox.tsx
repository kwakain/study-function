"use client";

import React from "react";

interface PythonCodeBoxProps {
  code: string;
  title?: string;
  activeLine?: number; // 1-based highlighted line for step animations
  compact?: boolean;
}

const KEYWORDS = new Set([
  "def",
  "return",
  "if",
  "else",
  "for",
  "in",
  "True",
  "False",
  "None",
]);

const BUILTINS = new Set(["print", "len", "int", "str"]);

function highlightLine(line: string): React.ReactNode[] {
  const commentIdx = line.indexOf("#");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokenRegex =
    /(f?"[^"]*"|f?'[^']*'|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRegex.exec(codePart)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(
        <React.Fragment key={k++}>
          {codePart.slice(lastIdx, match.index)}
        </React.Fragment>
      );
    }

    const tok = match[0];
    let cls = "text-sky-50";

    if (
      tok.startsWith('"') ||
      tok.startsWith("'") ||
      tok.startsWith('f"') ||
      tok.startsWith("f'")
    ) {
      cls = "text-emerald-300";
    } else if (/^\d+$/.test(tok)) {
      cls = "text-amber-300";
    } else if (KEYWORDS.has(tok)) {
      cls = "text-cyan-300 font-bold";
    } else if (BUILTINS.has(tok)) {
      cls = "text-sky-300 font-semibold";
    } else if (codePart[match.index + tok.length] === "(") {
      cls = "text-amber-200 font-semibold";
    }

    nodes.push(
      <span key={k++} className={cls}>
        {tok}
      </span>
    );
    lastIdx = match.index + tok.length;
  }

  if (lastIdx < codePart.length) {
    nodes.push(
      <React.Fragment key={k++}>{codePart.slice(lastIdx)}</React.Fragment>
    );
  }

  if (commentPart) {
    nodes.push(
      <span key={k++} className="italic text-slate-400">
        {commentPart}
      </span>
    );
  }

  return nodes.length > 0 ? nodes : [" "];
}

export function PythonCodeBox({
  code,
  title = "python",
  activeLine,
  compact = false,
}: PythonCodeBoxProps) {
  const lines = code.split("\n");

  return (
    <div className="overflow-hidden rounded-2xl border border-cyan-200/80 bg-[#0f2238] shadow-sm">
      <div className="flex items-center justify-between border-b border-cyan-900/60 bg-[#0b192b] px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-300/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal-300/90" />
          </div>
          <span className="text-xs font-semibold text-cyan-200/90">
            {title}
          </span>
        </div>
        <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
          Python 3
        </span>
      </div>

      <div className={`overflow-x-auto ${compact ? "p-3.5" : "p-4"}`}>
        <pre className="text-[13px] leading-6 sm:text-sm">
          <code>
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const isHighlighted = activeLine === lineNum;
              return (
                <div
                  key={idx}
                  className={`flex rounded-lg px-2 transition-colors duration-300 ${
                    isHighlighted
                      ? "bg-cyan-400/20 ring-1 ring-cyan-300/60"
                      : ""
                  }`}
                >
                  <span className="w-6 shrink-0 select-none pr-3 text-right text-xs text-slate-500">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{highlightLine(line)}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
