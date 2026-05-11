import glossary from "@/glossary.json";
import ArticleShell from "@/components/article-shell";

export default function GlossaryPage() {
  return (
    <ArticleShell kicker="Reference" title="AI Glossary" intro="Core concepts used across this site." readTime={4}>
      <section className="grid gap-3 md:grid-cols-2">
        {glossary.map((item) => (
          <article key={item.term} className="rounded-[20px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-5 shadow-glow backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-white">{item.term}</h3>
            <p className="mt-2 text-zinc-200">{item.definition}</p>
          </article>
        ))}
      </section>
    </ArticleShell>
  );
}
