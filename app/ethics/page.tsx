import ArticleShell from "@/components/article-shell";
import TldrToggle from "@/components/tldr-toggle";

export default function EthicsPage() {
  return (
    <ArticleShell
      kicker="Guardrails"
      title="Ethics in AI"
      intro="As AI becomes more powerful and pervasive, fairness, transparency, and accountability become central design concerns."
      readTime={6}
    >
      <TldrToggle
        items={[
          "Bias, privacy, and explainability are core ethical risks.",
          "AI governance must be proactive, not reactive.",
          "Responsible deployment requires technical and policy safeguards.",
        ]}
      />
      <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 text-zinc-200 shadow-glow backdrop-blur-xl">
        <h2 className="mb-3 text-2xl font-semibold text-white">Key ethical challenges</h2>
        <p>
          Bias and fairness failures can amplify inequality. Privacy concerns emerge from large-scale data collection.
          Black-box systems reduce explainability and accountability. Misinformation and labor disruption increase urgency
          for robust standards.
        </p>
      </section>
    </ArticleShell>
  );
}
