import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import JSZip from "jszip";

const PROJECT_FILES = [
  "package.json",
  "next.config.ts",
  "tailwind.config.ts",
  "tsconfig.json",
  "postcss.config.js",
  "glossary.json",
  "stats.json",
  ".gitignore",
  "app/layout.tsx",
  "app/page.tsx",
  "app/globals.css",
  "app/history/page.tsx",
  "app/applications/page.tsx",
  "app/future/page.tsx",
  "app/ethics/page.tsx",
  "app/glossary/page.tsx",
  "app/sources/page.tsx",
  "app/about/page.tsx",
  "components/floating-nav.tsx",
  "components/bento-grid.tsx",
  "components/hero-section.tsx",
  "components/reading-progress.tsx",
  "components/settings-panel.tsx",
  "components/tldr-toggle.tsx",
  "components/article-shell.tsx",
  "components/custom-cursor.tsx",
  "components/chatbot.tsx",
  "components/audio-widget.tsx",
  "components/vertical-timeline.tsx",
  "components/gsap-timeline.tsx",
  "components/magnetic-button.tsx",
  "components/glossary-tooltip.tsx",
  "components/interactive-timeline.tsx",
  "components/command-palette.tsx",
  "components/keyboard-shortcuts.tsx",
  "components/theme-selector.tsx",
  "components/page-progress.tsx",
  "components/site-downloads.tsx",
  "components/file-downloads.tsx",
];

export async function GET() {
  const zip = new JSZip();
  const root = zip.folder("rise-of-ai");

  if (!root) {
    return new NextResponse("Failed to create zip", { status: 500 });
  }

  PROJECT_FILES.forEach((src) => {
    const filePath = path.join(process.cwd(), src);
    try {
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf-8");
        root.file(src, content);
      }
    } catch (e) {
      console.log(`Could not read ${src}`);
    }
  });

  const blob = await zip.generateAsync({ type: "blob" });
  const arrayBuffer = await blob.arrayBuffer();

  return new NextResponse(arrayBuffer, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": "attachment; filename=rise-of-ai-source.zip",
    },
  });
}