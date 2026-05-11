import FloatingNav from "@/components/floating-nav";
import ReadingProgress from "@/components/reading-progress";
import SettingsPanel from "@/components/settings-panel";
import PageProgress from "@/components/page-progress";

export default function ArticleShell({
  title,
  kicker,
  intro,
  readTime = 5,
  children,
}: {
  title: string;
  kicker: string;
  intro: string;
  readTime?: number;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen px-4 pb-12 pt-6 md:px-8">
      <ReadingProgress />
      <FloatingNav />
      <SettingsPanel />
      <PageProgress title={title} readTimeMinutes={readTime} />
      <div className="mx-auto mt-20 w-full max-w-5xl space-y-4">
        <section className="rounded-[24px] border border-violet-300/30 bg-[rgba(20,20,34,.55)] p-6 shadow-glow backdrop-blur-xl md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{kicker}</p>
          <h1 className="mt-2 text-4xl font-semibold text-white md:text-5xl">{title}</h1>
          <p className="mt-4 text-zinc-200">{intro}</p>
        </section>
        {children}
      </div>
    </main>
  );
}
