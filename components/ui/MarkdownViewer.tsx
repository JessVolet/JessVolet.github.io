"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface MarkdownViewerProps {
  content: string;
  className?: string;
}

export function MarkdownViewer({ content, className }: MarkdownViewerProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const renderFormattedText = (text: string) => {
    // Format bold, inline code, and links
    const parts: React.ReactNode[] = [];
    let current = text;
    let key = 0;

    // Pattern to match links [text](url), inline code `code`, bold **text**
    const regex = /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(current.substring(lastIndex, match.index));
      }

      if (match[2] && match[3]) {
        // Link
        parts.push(
          <a
            key={`link-${key++}`}
            href={match[3]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 hover:text-amber-700 underline font-bold inline-flex items-center gap-0.5"
          >
            {match[2]}
            <i className="ph ph-arrow-square-out text-xs"></i>
          </a>
        );
      } else if (match[4]) {
        // Inline code
        parts.push(
          <code
            key={`code-${key++}`}
            className="bg-amber-100 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 px-1.5 py-0.5 rounded-xs font-mono text-xs border border-amber-300 dark:border-amber-800"
          >
            {match[4]}
          </code>
        );
      } else if (match[5]) {
        // Bold
        parts.push(
          <strong key={`bold-${key++}`} className="font-bold text-slate-950">
            {match[5]}
          </strong>
        );
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  // Parse lines into structured blocks
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBlockLanguage = "";
  let codeBlockContent: string[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let isTableHeader = true;
  let codeBlockIdx = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check for code blocks
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        // End of code block
        const fullCode = codeBlockContent.join("\n");
        const curIdx = codeBlockIdx++;
        elements.push(
          <div key={`code-block-${i}`} className="my-4 border-2 border-brutal-black bg-neutral-950 text-white rounded-none overflow-hidden shadow-brutal-sm">
            <div className="bg-neutral-900 border-b border-neutral-800 px-3 py-1.5 flex justify-between items-center text-xs font-mono select-none">
              <span className="text-neutral-400 font-bold uppercase text-[11px] tracking-wider">
                {codeBlockLanguage || "SHELL / CONFIG"}
              </span>
              <button
                onClick={() => handleCopy(fullCode, curIdx)}
                className="text-[10px] font-mono px-2 py-0.5 bg-neutral-800 hover:bg-amber-600 text-neutral-300 hover:text-white border border-neutral-700 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <i className={cn("ph", copiedIndex === curIdx ? "ph-check" : "ph-copy")}></i>
                {copiedIndex === curIdx ? "COPIED" : "COPY"}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-xs font-mono text-emerald-300 leading-relaxed max-h-96 scrollbar-thin">
              <code>{fullCode}</code>
            </pre>
          </div>
        );
        inCodeBlock = false;
        codeBlockContent = [];
        codeBlockLanguage = "";
      } else {
        // Start of code block
        inCodeBlock = true;
        codeBlockLanguage = line.trim().replace(/^```/, "").trim();
        codeBlockContent = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Check for tables
    if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
        isTableHeader = true;
      }

      // Check if separator line (| :--- | :--- |)
      if (/^\|[\s-:]+\|/.test(line.trim())) {
        isTableHeader = false;
        continue;
      }

      const cells = line
        .trim()
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());
      tableRows.push(cells);
      continue;
    } else if (inTable) {
      // Table ended
      elements.push(
        <div key={`table-${i}`} className="my-4 overflow-x-auto border-2 border-brutal-black bg-white shadow-brutal-sm">
          <table className="w-full text-left text-xs font-mono">
            {tableRows.length > 0 && (
              <thead>
                <tr className="bg-slate-100 border-b-2 border-brutal-black">
                  {tableRows[0].map((h, hIdx) => (
                    <th key={hIdx} className="p-2.5 font-bold uppercase border-r border-slate-300 last:border-r-0">
                      {renderFormattedText(h)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {tableRows.slice(1).map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-200 last:border-b-0 hover:bg-amber-50/50">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="p-2.5 border-r border-slate-200 last:border-r-0">
                      {renderFormattedText(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      inTable = false;
      tableRows = [];
    }

    // Horizontal Rule
    if (line.trim() === "---" || line.trim() === "***") {
      elements.push(<hr key={`hr-${i}`} className="my-6 border-t-2 border-slate-300" />);
      continue;
    }

    // Headings
    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={`h1-${i}`} className="text-xl sm:text-2xl font-mono font-black uppercase text-slate-900 tracking-tight mt-6 mb-3 border-b-2 border-brutal-black pb-2">
          {renderFormattedText(line.replace(/^#\s+/, ""))}
        </h1>
      );
      continue;
    }
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={`h2-${i}`} className="text-lg sm:text-xl font-mono font-black uppercase text-slate-900 tracking-tight mt-5 mb-2 flex items-center gap-2">
          <span className="w-2 h-4 bg-amber-600 inline-block"></span>
          {renderFormattedText(line.replace(/^##\s+/, ""))}
        </h2>
      );
      continue;
    }
    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={`h3-${i}`} className="text-sm sm:text-base font-mono font-bold uppercase text-amber-700 tracking-wide mt-4 mb-2">
          {renderFormattedText(line.replace(/^###\s+/, ""))}
        </h3>
      );
      continue;
    }
    if (line.startsWith("#### ")) {
      elements.push(
        <h4 key={`h4-${i}`} className="text-xs sm:text-sm font-mono font-bold uppercase text-slate-700 mt-3 mb-1.5">
          {renderFormattedText(line.replace(/^####\s+/, ""))}
        </h4>
      );
      continue;
    }

    // Blockquotes & Alerts
    if (line.startsWith("> ")) {
      elements.push(
        <div key={`quote-${i}`} className="my-3 p-3 bg-amber-50 border-l-4 border-amber-600 text-slate-800 text-xs sm:text-sm font-sans italic leading-relaxed">
          {renderFormattedText(line.replace(/^>\s+/, ""))}
        </div>
      );
      continue;
    }

    // Bullet Lists
    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      elements.push(
        <li key={`li-${i}`} className="ml-4 list-disc text-xs sm:text-sm text-slate-800 my-1 leading-relaxed pl-1 font-sans">
          {renderFormattedText(line.trim().replace(/^[-*]\s+/, ""))}
        </li>
      );
      continue;
    }

    // Numbered Lists (1. item)
    if (/^\d+\.\s+/.test(line.trim())) {
      elements.push(
        <li key={`nli-${i}`} className="ml-4 list-decimal text-xs sm:text-sm text-slate-800 my-1 leading-relaxed pl-1 font-sans font-medium">
          {renderFormattedText(line.trim().replace(/^\d+\.\s+/, ""))}
        </li>
      );
      continue;
    }

    // Empty Lines
    if (!line.trim()) {
      continue;
    }

    // Regular Paragraph
    elements.push(
      <p key={`p-${i}`} className="text-xs sm:text-sm text-slate-800 leading-relaxed my-2 font-sans font-normal">
        {renderFormattedText(line)}
      </p>
    );
  }

  return (
    <div className={cn("markdown-viewer space-y-1 text-left", className)}>
      {elements}
    </div>
  );
}
