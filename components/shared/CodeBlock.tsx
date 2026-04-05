"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import type { CodeExample } from "@/types";
import { cn } from "@/lib/utils";

// Custom dark theme matching the editorial brutalism aesthetic
const editorTheme: Record<string, React.CSSProperties> = {
  'code[class*="language-"]': {
    color: "#f0ede8",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "12.5px",
    lineHeight: "1.8",
    background: "none",
  },
  'pre[class*="language-"]': {
    background: "none",
    margin: 0,
    padding: 0,
    overflow: "auto",
  },
  comment: { color: "#555", fontStyle: "italic" },
  prolog: { color: "#555" },
  doctype: { color: "#555" },
  cdata: { color: "#555" },
  punctuation: { color: "#888" },
  property: { color: "#6ab0e8" },
  tag: { color: "#E8271A" },
  constant: { color: "#b5a4f5" },
  symbol: { color: "#b5a4f5" },
  deleted: { color: "#E8271A" },
  boolean: { color: "#b5a4f5" },
  number: { color: "#b5a4f5" },
  selector: { color: "#7ec8a0" },
  "attr-name": { color: "#e8b96a" },
  string: { color: "#7ec8a0" },
  char: { color: "#7ec8a0" },
  builtin: { color: "#e8b96a" },
  inserted: { color: "#7ec8a0" },
  operator: { color: "#aaa" },
  entity: { color: "#f0ede8" },
  url: { color: "#7ec8a0" },
  variable: { color: "#f0ede8" },
  atrule: { color: "#e8b96a" },
  "attr-value": { color: "#7ec8a0" },
  function: { color: "#e8b96a" },
  "class-name": { color: "#6ab0e8" },
  keyword: { color: "#E8271A" },
  regex: { color: "#7ec8a0" },
  important: { color: "#E8271A", fontWeight: "500" },
  bold: { fontWeight: "500" },
  italic: { fontStyle: "italic" },
};

interface CodeBlockProps {
  example: CodeExample;
  className?: string;
}

export function CodeBlock({ example, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(example.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn("rounded overflow-hidden border", className)}
      style={{
        backgroundColor: "var(--code-bg)",
        borderColor: "var(--border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-2 border-b"
        style={{
          backgroundColor: "var(--bg-tertiary)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-3">
          <span
            className="text-[10px] uppercase tracking-widest font-medium font-mono"
            style={{ color: "var(--text-dim)" }}
          >
            {example.language ?? "typescript"}
          </span>
          {example.label && (
            <>
              <span style={{ color: "var(--border-strong)" }}>·</span>
              <span
                className="text-[11px] font-mono"
                style={{ color: "var(--text-muted)" }}
              >
                {example.label}
              </span>
            </>
          )}
        </div>
        <button
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-1.5 text-[11px] px-2 py-1 rounded transition-all",
            copied ? "text-emerald-400" : "text-muted hover:text-secondary"
          )}
          style={{
            color: copied ? "#7ec8a0" : "var(--text-muted)",
          }}
          aria-label="Copy code"
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <div className="overflow-x-auto p-4">
        <SyntaxHighlighter
          language={example.language ?? "typescript"}
          style={editorTheme}
          customStyle={{ margin: 0, padding: 0, background: "transparent" }}
          showLineNumbers={false}
          wrapLongLines={false}
        >
          {example.code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
