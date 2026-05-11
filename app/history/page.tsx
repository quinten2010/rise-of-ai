import ArticleShell from "@/components/article-shell";
import VerticalTimeline from "@/components/vertical-timeline";
import TldrToggle from "@/components/tldr-toggle";

export default function HistoryPage() {
  return (
    <ArticleShell
      kicker="Then"
      title="History of Artificial Intelligence"
      intro="The journey of artificial intelligence spans decades of research, experimentation, and breakthrough discoveries."
      readTime={8}
    >
      <TldrToggle
        items={[
          "AI history is cyclical, with waves of progress and slowdown.",
          "Deep learning and compute scaled the field dramatically.",
          "Generative AI emerged from decades of foundational work.",
        ]}
      />
      <VerticalTimeline />
    </ArticleShell>
  );
}
