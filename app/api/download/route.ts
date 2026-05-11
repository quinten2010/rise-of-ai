import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const PROJECT_FILES = [
  { src: "package.json", dest: "package.json" },
  { src: "next.config.ts", dest: "next.config.ts" },
  { src: "tailwind.config.ts", dest: "tailwind.config.ts" },
  { src: "tsconfig.json", dest: "tsconfig.json" },
  { src: "postcss.config.js", dest: "postcss.config.js" },
  { src: "glossary.json", dest: "glossary.json" },
  { src: "stats.json", dest: "stats.json" },
  { src: "app/layout.tsx", dest: "app/layout.tsx" },
  { src: "app/page.tsx", dest: "app/page.tsx" },
  { src: "app/globals.css", dest: "app/globals.css" },
  { src: "app/history/page.tsx", dest: "app/history/page.tsx" },
  { src: "app/applications/page.tsx", dest: "app/applications/page.tsx" },
  { src: "app/future/page.tsx", dest: "app/future/page.tsx" },
  { src: "app/ethics/page.tsx", dest: "app/ethics/page.tsx" },
  { src: "app/glossary/page.tsx", dest: "app/glossary/page.tsx" },
  { src: "app/sources/page.tsx", dest: "app/sources/page.tsx" },
  { src: "app/about/page.tsx", dest: "app/about/page.tsx" },
  { src: "components/floating-nav.tsx", dest: "components/floating-nav.tsx" },
  { src: "components/bento-grid.tsx", dest: "components/bento-grid.tsx" },
  { src: "components/hero-section.tsx", dest: "components/hero-section.tsx" },
  { src: "components/reading-progress.tsx", dest: "components/reading-progress.tsx" },
  { src: "components/settings-panel.tsx", dest: "components/settings-panel.tsx" },
  { src: "components/tldr-toggle.tsx", dest: "components/tldr-toggle.tsx" },
  { src: "components/article-shell.tsx", dest: "components/article-shell.tsx" },
  { src: "components/custom-cursor.tsx", dest: "components/custom-cursor.tsx" },
  { src: "components/chatbot.tsx", dest: "components/chatbot.tsx" },
  { src: "components/audio-widget.tsx", dest: "components/audio-widget.tsx" },
  { src: "components/vertical-timeline.tsx", dest: "components/vertical-timeline.tsx" },
  { src: "components/gsap-timeline.tsx", dest: "components/gsap-timeline.tsx" },
  { src: "components/magnetic-button.tsx", dest: "components/magnetic-button.tsx" },
  { src: "components/glossary-tooltip.tsx", dest: "components/glossary-tooltip.tsx" },
  { src: "components/interactive-timeline.tsx", dest: "components/interactive-timeline.tsx" },
  { src: "components/command-palette.tsx", dest: "components/command-palette.tsx" },
  { src: "components/keyboard-shortcuts.tsx", dest: "components/keyboard-shortcuts.tsx" },
  { src: "components/theme-selector.tsx", dest: "components/theme-selector.tsx" },
  { src: "components/page-progress.tsx", dest: "components/page-progress.tsx" },
  { src: "components/site-downloads.tsx", dest: "components/site-downloads.tsx" },
];

function createZipContent(): string {
  const files: Record<string, string> = {};
  
  PROJECT_FILES.forEach(({ src, dest }) => {
    const filePath = path.join(process.cwd(), src);
    try {
      if (fs.existsSync(filePath)) {
        files[dest] = fs.readFileSync(filePath, "utf-8");
      }
    } catch (e) {
      console.log(`Could not read ${src}`);
    }
  });

  let zipContent = "# The Rise of AI - Complete Project\n\n";
  zipContent += "## Project Structure\n\n";
  zipContent += "```\nrise-of-ai/\n";
  zipContent += "├── app/\n";
  zipContent += "│   ├── layout.tsx\n";
  zipContent += "│   ├── page.tsx\n";
  zipContent += "│   ├── globals.css\n";
  zipContent += "│   ├── history/page.tsx\n";
  zipContent += "│   ├── applications/page.tsx\n";
  zipContent += "│   ├── future/page.tsx\n";
  zipContent += "│   ├── ethics/page.tsx\n";
  zipContent += "│   ├── glossary/page.tsx\n";
  zipContent += "│   ├── sources/page.tsx\n";
  zipContent += "│   └── about/page.tsx\n";
  zipContent += "├── components/\n";
  zipContent += "│   ├── floating-nav.tsx\n";
  zipContent += "│   ├── bento-grid.tsx\n";
  zipContent += "│   ├── vertical-timeline.tsx\n";
  zipContent += "│   └── ... (17 more components)\n";
  zipContent += "├── package.json\n";
  zipContent += "├── next.config.ts\n";
  zipContent += "├── tailwind.config.ts\n";
  zipContent += "├── tsconfig.json\n";
  zipContent += "└── glossary.json\n";
  zipContent += "```\n\n";
  zipContent += "## Installation\n\n";
  zipContent += "```bash\nnpm install\nnpm run dev\n```\n\n";
  zipContent += "## File Contents\n\n";

  Object.entries(files).forEach(([filename, content]) => {
    zipContent += `\n### ${filename}\n\n\`\`\`\n${content}\n\`\`\`\n\n`;
  });

  return zipContent;
}

export async function GET() {
  const content = createZipContent();
  
  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": "attachment; filename=rise-of-ai-project.txt",
    },
  });
}