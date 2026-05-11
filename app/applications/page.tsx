import ArticleShell from "@/components/article-shell";
import TldrToggle from "@/components/tldr-toggle";

export default function ApplicationsPage() {
  return (
    <ArticleShell
      kicker="Now"
      title="AI Applications Today"
      intro="Artificial Intelligence is transforming every industry, from healthcare to entertainment."
      readTime={6}
    >
      <TldrToggle
        items={[
          "AI creates value in prediction, optimization, and automation.",
          "Healthcare, finance, and logistics are major adoption sectors.",
          "Practical implementation quality drives real outcomes.",
        ]}
      />
      <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 text-zinc-200 shadow-glow backdrop-blur-xl">
        <h2 className="mb-3 text-2xl font-semibold text-white">AI across industries</h2>
        <p>
          Healthcare uses AI for diagnosis support and drug discovery. Finance relies on AI for fraud detection and risk analysis.
          Transportation uses computer vision and optimization for routing and autonomy. Entertainment and consumer technology use
          recommendation engines and generative tools.
        </p>
      </section>
    </ArticleShell>
  );
}
