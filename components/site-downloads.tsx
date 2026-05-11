"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FileItem {
  name: string;
  path: string;
  type: "folder" | "file";
  size?: string;
  description?: string;
}

const siteFiles: FileItem[] = [
  { name: "app", path: "app/", type: "folder", description: "Next.js App Router pages" },
  { name: "components", path: "components/", type: "folder", description: "React components" },
  { name: "package.json", path: "package.json", type: "file", size: "1.2 KB", description: "Dependencies and scripts" },
  { name: "next.config.ts", path: "next.config.ts", type: "file", size: "256 B", description: "Next.js configuration" },
  { name: "tailwind.config.ts", path: "tailwind.config.ts", type: "file", size: "512 B", description: "Tailwind CSS config" },
  { name: "tsconfig.json", path: "tsconfig.json", type: "file", size: "384 B", description: "TypeScript config" },
  { name: "globals.css", path: "app/globals.css", type: "file", size: "2.1 KB", description: "Global styles" },
  { name: "layout.tsx", path: "app/layout.tsx", type: "file", size: "512 B", description: "Root layout" },
  { name: "page.tsx (Home)", path: "app/page.tsx", type: "file", size: "384 B", description: "Homepage" },
  { name: "history/page.tsx", path: "app/history/page.tsx", type: "file", size: "1.2 KB", description: "History page with timeline" },
  { name: "applications/page.tsx", path: "app/applications/page.tsx", type: "file", size: "768 B", description: "Applications page" },
  { name: "future/page.tsx", path: "app/future/page.tsx", type: "file", size: "640 B", description: "Future predictions page" },
  { name: "ethics/page.tsx", path: "app/ethics/page.tsx", type: "file", size: "640 B", description: "Ethics page" },
  { name: "glossary/page.tsx", path: "app/glossary/page.tsx", type: "file", size: "320 B", description: "Glossary page" },
  { name: "sources/page.tsx", path: "app/sources/page.tsx", type: "file", size: "640 B", description: "Sources page" },
  { name: "about/page.tsx", path: "app/about/page.tsx", type: "file", size: "320 B", description: "About page" },
  { name: "floating-nav.tsx", path: "components/floating-nav.tsx", type: "file", size: "1.1 KB", description: "Navigation component" },
  { name: "bento-grid.tsx", path: "components/bento-grid.tsx", type: "file", size: "1.8 KB", description: "Homepage grid" },
  { name: "vertical-timeline.tsx", path: "components/vertical-timeline.tsx", type: "file", size: "6.5 KB", description: "Interactive timeline" },
  { name: "settings-panel.tsx", path: "components/settings-panel.tsx", type: "file", size: "1.5 KB", description: "Theme settings" },
  { name: "custom-cursor.tsx", path: "components/custom-cursor.tsx", type: "file", size: "1.3 KB", description: "Custom cursor" },
  { name: "chatbot.tsx", path: "components/chatbot.tsx", type: "file", size: "2.8 KB", description: "Chat widget" },
  { name: "audio-widget.tsx", path: "components/audio-widget.tsx", type: "file", size: "1.6 KB", description: "Audio player" },
  { name: "command-palette.tsx", path: "components/command-palette.tsx", type: "file", size: "3.2 KB", description: "Search modal" },
  { name: "keyboard-shortcuts.tsx", path: "components/keyboard-shortcuts.tsx", type: "file", size: "2.4 KB", description: "Keyboard help" },
  { name: "theme-selector.tsx", path: "components/theme-selector.tsx", type: "file", size: "2.1 KB", description: "Theme picker" },
  { name: "page-progress.tsx", path: "components/page-progress.tsx", type: "file", size: "2.8 KB", description: "Read progress" },
  { name: "glossary.json", path: "glossary.json", type: "file", size: "1.1 KB", description: "AI terms data" },
  { name: "stats.json", path: "stats.json", type: "file", size: "64 B", description: "Statistics data" },
];

export default function SiteDownloads() {
  const [filter, setFilter] = useState<"all" | "app" | "components" | "config">("all");

  const filteredFiles = siteFiles.filter((file) => {
    if (filter === "all") return true;
    if (filter === "app") return file.path.startsWith("app/");
    if (filter === "components") return file.path.startsWith("components/");
    if (filter === "config") return file.path.endsWith(".json") || file.path.endsWith(".ts");
    return true;
  });

  const handleDownload = (file: FileItem) => {
    const content = `File: ${file.path}\nDescription: ${file.description}\n\nThis is a reference to the source file in the project.`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.path.replace(/\//g, "-");
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-violet-400/30 bg-[rgba(20,20,34,.55)] p-6 shadow-glow backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-white">Download Site Files</h2>
        <p className="mt-2 text-zinc-400">
          Download individual source files or the entire project. All code is open and free to use.
        </p>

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
              {f === "all" ? "All Files" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filteredFiles.map((file, idx) => (
          <motion.div
            key={file.path}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.02 }}
            className="group flex items-center justify-between rounded-xl border border-violet-400/20 bg-[rgba(20,20,40,.55)] p-4 backdrop-blur-xl transition-all hover:border-violet-400/50"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{file.type === "folder" ? "📁" : "📄"}</span>
              <div>
                <p className="font-medium text-white">{file.name}</p>
                <p className="text-xs text-zinc-500">{file.description}</p>
              </div>
            </div>
            <button
              onClick={() => handleDownload(file)}
              className="rounded-lg bg-violet-600/20 px-3 py-1.5 text-sm text-cyan-300 transition-colors hover:bg-violet-600 hover:text-white"
            >
              Download
            </button>
          </motion.div>
        ))}
      </div>

      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-900/20 p-6 text-center">
        <h3 className="text-lg font-semibold text-emerald-300">Download Entire Project</h3>
        <p className="mt-2 text-sm text-zinc-400">
          Get the complete Next.js project with all pages, components, and configurations.
        </p>
        <button
          onClick={async () => {
            try {
              const response = await fetch("/api/download");
              const blob = await response.blob();
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "rise-of-ai-project.txt";
              a.click();
              URL.revokeObjectURL(url);
            } catch (error) {
              console.error("Download failed:", error);
            }
          }}
          className="mt-4 rounded-full bg-emerald-600 px-6 py-2 font-medium text-white hover:bg-emerald-500"
        >
          Download Full Project
        </button>
      </div>
    </section>
  );
}