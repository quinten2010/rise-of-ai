import ArticleShell from "@/components/article-shell";

export default function AboutPage() {
  return (
    <ArticleShell kicker="About" title="About this project" intro="A modern, editorial-tech educational portal about AI.">
      <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 text-zinc-200 shadow-glow backdrop-blur-xl">
        <h2 className="mb-3 text-2xl font-semibold text-white">Release notes</h2>
        <p>
          v1: static educational site. v2: modern redesign. v3: Next.js portal foundation with floating nav,
          bento layout, TL;DR blocks, timeline interactions, and settings integration.
        </p>
      </section>
    </ArticleShell>
  );
}
