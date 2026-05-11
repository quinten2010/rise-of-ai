import ArticleShell from "@/components/article-shell";
import TldrToggle from "@/components/tldr-toggle";

export default function FuturePage() {
  return (
    <ArticleShell
      kicker="Next"
      title="The Future of AI"
      intro="The next decade promises rapid advances in capability, deployment, and social impact."
      readTime={7}
    >
      <TldrToggle
        items={[
          "Near-term progress will center on better AI assistants.",
          "Mid-term progress will focus on autonomous multi-step workflows.",
          "Long-term impact depends on governance and responsible deployment.",
        ]}
      />
      <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 text-zinc-200 shadow-glow backdrop-blur-xl">
        <h2 className="mb-3 text-2xl font-semibold text-white">Emerging trends and predictions</h2>
        <p>
          AI in scientific discovery, personalized assistants, and adaptive education systems are expected to accelerate.
          The largest questions remain social: who benefits, who is displaced, and how we govern risk.
        </p>
      </section>
    </ArticleShell>
  );
}
