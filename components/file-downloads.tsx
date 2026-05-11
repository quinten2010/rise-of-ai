"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface SourceFile {
  name: string;
  category: "app" | "components" | "config" | "legacy";
}

const sourceFiles: SourceFile[] = [
  { name: "package.json", category: "config" },
  { name: "next.config.ts", category: "config" },
  { name: "tailwind.config.ts", category: "config" },
  { name: "tsconfig.json", category: "config" },
  { name: "postcss.config.js", category: "config" },
  { name: "glossary.json", category: "config" },
  { name: "stats.json", category: "config" },
  { name: ".gitignore", category: "config" },
  { name: "app/layout.tsx", category: "app" },
  { name: "app/page.tsx", category: "app" },
  { name: "app/globals.css", category: "app" },
  { name: "app/history/page.tsx", category: "app" },
  { name: "app/applications/page.tsx", category: "app" },
  { name: "app/future/page.tsx", category: "app" },
  { name: "app/ethics/page.tsx", category: "app" },
  { name: "app/glossary/page.tsx", category: "app" },
  { name: "app/sources/page.tsx", category: "app" },
  { name: "app/about/page.tsx", category: "app" },
  { name: "components/floating-nav.tsx", category: "components" },
  { name: "components/bento-grid.tsx", category: "components" },
  { name: "components/hero-section.tsx", category: "components" },
  { name: "components/reading-progress.tsx", category: "components" },
  { name: "components/settings-panel.tsx", category: "components" },
  { name: "components/tldr-toggle.tsx", category: "components" },
  { name: "components/article-shell.tsx", category: "components" },
  { name: "components/custom-cursor.tsx", category: "components" },
  { name: "components/chatbot.tsx", category: "components" },
  { name: "components/audio-widget.tsx", category: "components" },
  { name: "components/vertical-timeline.tsx", category: "components" },
  { name: "components/gsap-timeline.tsx", category: "components" },
  { name: "components/magnetic-button.tsx", category: "components" },
  { name: "components/glossary-tooltip.tsx", category: "components" },
  { name: "components/interactive-timeline.tsx", category: "components" },
  { name: "components/command-palette.tsx", category: "components" },
  { name: "components/keyboard-shortcuts.tsx", category: "components" },
  { name: "components/theme-selector.tsx", category: "components" },
  { name: "components/page-progress.tsx", category: "components" },
  { name: "components/site-downloads.tsx", category: "components" },
];

export default function FileDownloads() {
  const [filter, setFilter] = useState<"all" | "app" | "components" | "config">("all");

  const filteredFiles = sourceFiles.filter((file) => {
    if (filter === "all") return true;
    return file.category === filter;
  });

  const handleDownload = async (filename: string) => {
    try {
      const response = await fetch(`/api/download-file?file=${encodeURIComponent(filename)}`);
      if (!response.ok) throw new Error("Download failed");
      
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename.split("/").pop() || filename;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const downloadAll = async () => {
    for (const file of filteredFiles) {
      await handleDownload(file.name);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  };

  const downloadZip = async () => {
    try {
      const response = await fetch("/api/download-zip");
      if (!response.ok) throw new Error("Download failed");
      
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rise-of-ai-source.zip";
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-violet-400/30 bg-[rgba(20,20,34,.55)] p-6 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Source Files</h2>
            <p className="mt-2 text-zinc-400">
              Download individual source files or get everything at once.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={downloadZip}
              className="rounded-full bg-violet-600 px-6 py-2 font-medium text-white hover:bg-violet-500"
            >
              ⬇ Download ZIP
            </button>
            <button
              onClick={downloadAll}
              className="rounded-full bg-emerald-600 px-6 py-2 font-medium text-white hover:bg-emerald-500"
            >
              Download All ({filteredFiles.length})
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(["all", "app", "components", "config"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-violet-600 text-white"
                  : "border border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-600"
              }`}
            >
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)} ({f === "all" ? sourceFiles.length : sourceFiles.filter(sf => sf.category === f).length})
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filteredFiles.map((file, idx) => (
          <motion.div
            key={file.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.02 }}
            className="group flex items-center justify-between rounded-xl border border-violet-400/20 bg-[rgba(20,20,40,.55)] p-4 backdrop-blur-xl transition-all hover:border-violet-400/50"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="shrink-0 text-lg">
                {file.name.endsWith(".tsx") ? "⚛️" : file.name.endsWith(".ts") ? "📘" : file.name.endsWith(".css") ? "🎨" : file.name.endsWith(".json") ? "📋" : "📄"}
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium text-white">{file.name}</p>
                <p className="text-xs text-zinc-500 capitalize">{file.category}</p>
              </div>
            </div>
            <button
              onClick={() => handleDownload(file.name)}
              className="shrink-0 rounded-lg bg-violet-600/20 px-3 py-1.5 text-sm text-cyan-300 transition-colors hover:bg-violet-600 hover:text-white"
            >
              ⬇
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}