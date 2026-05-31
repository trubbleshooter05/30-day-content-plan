import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-lg font-medium text-ink">Build Log</p>
          <p className="mt-1 text-sm text-ink-muted">
            Real GSC data. Real failures. No hype.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
          <Link href="/videos" className="hover:text-accent">
            Videos
          </Link>
          <Link href="/workflow" className="hover:text-accent">
            Workflow
          </Link>
          <Link href="/newsletter" className="hover:text-accent">
            Newsletter
          </Link>
        </div>
      </div>
      <div className="border-t border-border px-6 py-4 text-center text-xs text-ink-faint">
        © {new Date().getFullYear()} — Building in public, one receipt at a time.
      </div>
    </footer>
  );
}
