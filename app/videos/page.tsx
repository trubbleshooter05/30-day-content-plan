import Link from "next/link";
import PageShell from "@/components/PageShell";
import { videos } from "@/data/videos";

const TOTAL = 30;
const byNumber = new Map(videos.map((v) => [v.number, v]));

export default function VideosPage() {
  return (
    <PageShell
      title="30-Day Video Plan"
      eyebrow="Command center"
      description="Every video in the sprint — scripts, hooks, captions, and thumbnails. Full styling and filters come in Phase 4."
      wide
    >
      <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
        {Array.from({ length: TOTAL }, (_, i) => {
          const number = i + 1;
          const video = byNumber.get(number);
          const written = Boolean(video);
          return (
            <li
              key={number}
              className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper"
            >
              <div className="flex items-start gap-4">
                <span className="font-mono text-sm font-medium text-accent">
                  {String(number).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium text-ink">
                    {video ? video.workingTitle : `Video ${number}`}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {video ? video.viralAngle : "Content coming in a later batch"}
                  </p>
                </div>
              </div>
              {written ? (
                <Link
                  href={`/videos/${number}`}
                  className="shrink-0 rounded-md border border-border-strong px-3 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:border-accent hover:text-accent"
                >
                  Open
                </Link>
              ) : (
                <span className="shrink-0 rounded-md border border-dashed border-border px-3 py-1.5 text-sm text-ink-faint">
                  Pending
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
