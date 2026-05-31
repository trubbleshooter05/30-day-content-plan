import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { videos } from "@/data/videos";

type VideoPageProps = {
  params: Promise<{ id: string }>;
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
        {title}
      </h2>
      <div className="mt-3 text-ink">{children}</div>
    </section>
  );
}

export default async function VideoPage({ params }: VideoPageProps) {
  const { id } = await params;
  const number = Number(id);
  const video = videos.find((v) => v.number === number);

  if (!video) {
    if (Number.isInteger(number) && number >= 1 && number <= 30) {
      return (
        <PageShell
          title={`Video ${number}`}
          description="This video hasn't been written yet — it's in a later batch."
        >
          <Link
            href="/videos"
            className="text-sm font-medium text-accent underline hover:no-underline"
          >
            ← Back to all videos
          </Link>
        </PageShell>
      );
    }
    notFound();
  }

  return (
    <PageShell
      title={video.workingTitle}
      eyebrow={`${video.week} · Video ${video.number}`}
      wide
    >
      <Link
        href="/videos"
        className="text-sm font-medium text-accent underline hover:no-underline"
      >
        ← Back to all videos
      </Link>

      <Section title="Title options">
        <ul className="list-disc space-y-1 pl-5 text-ink-muted">
          {video.titleOptions.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section title="Hook (first 5–10 seconds)">
        <p className="rounded-lg border border-accent/30 bg-accent-soft/30 p-4 leading-relaxed">
          {video.hook}
        </p>
      </Section>

      <Section title="Full script">
        <pre className="whitespace-pre-wrap rounded-lg border border-border bg-surface p-5 font-sans text-base leading-relaxed text-ink">
          {video.script}
        </pre>
      </Section>

      <Section title="Thumbnail">
        <p className="font-mono text-lg font-semibold text-ink">
          {video.thumbnailText}
        </p>
        <p className="mt-2 text-ink-muted">{video.thumbnailDirection}</p>
      </Section>

      <Section title="YouTube description">
        <pre className="whitespace-pre-wrap rounded-lg border border-border bg-surface p-5 font-sans text-base leading-relaxed text-ink-muted">
          {video.youtubeDescription}
        </pre>
      </Section>

      <Section title="Repost captions">
        <div className="space-y-4">
          {(
            [
              ["TikTok / Reels", video.reposts.tiktok],
              ["LinkedIn", video.reposts.linkedin],
              ["X / Twitter", video.reposts.twitter],
            ] as const
          ).map(([label, text]) => (
            <div key={label}>
              <p className="text-sm font-medium text-ink">{label}</p>
              <pre className="mt-1 whitespace-pre-wrap rounded-lg border border-border bg-surface p-4 font-sans text-sm leading-relaxed text-ink-muted">
                {text}
              </pre>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Viral angle">
        <p className="text-ink-muted">{video.viralAngle}</p>
      </Section>

      <Section title="SEO keywords">
        <div className="flex flex-wrap gap-2">
          {video.seoKeywords.map((k) => (
            <span
              key={k}
              className="rounded-full border border-border bg-paper px-3 py-1 text-sm text-ink-muted"
            >
              {k}
            </span>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
