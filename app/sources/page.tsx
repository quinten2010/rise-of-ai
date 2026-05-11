import ArticleShell from "@/components/article-shell";
import FileDownloads from "@/components/file-downloads";

export default function SourcesPage() {
  return (
    <ArticleShell kicker="Credibility" title="Sources" intro="Key references behind the educational narrative." readTime={3}>
      <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 shadow-glow backdrop-blur-xl">
        <h2 className="mb-4 text-xl font-semibold text-white">External References</h2>
        <ul className="list-disc space-y-2 pl-6 text-zinc-200">
          <li>
            <a className="text-cyan-300 hover:text-cyan-200" href="https://aiindex.stanford.edu/" target="_blank" rel="noreferrer">
              Stanford AI Index
            </a>
          </li>
          <li>
            <a className="text-cyan-300 hover:text-cyan-200" href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" target="_blank" rel="noreferrer">
              McKinsey - The State of AI
            </a>
          </li>
          <li>
            <a className="text-cyan-300 hover:text-cyan-200" href="https://www.oecd.org/going-digital/ai/" target="_blank" rel="noreferrer">
              OECD AI policy resources
            </a>
          </li>
        </ul>
      </section>

      <FileDownloads />
    </ArticleShell>
  );
}
