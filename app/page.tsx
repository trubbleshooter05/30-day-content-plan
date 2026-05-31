import Button from "@/components/Button";
import Card from "@/components/Card";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-grid">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
            Build in public · 30-day sprint
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">
            Receipts, not hype.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            A 20-year IT admin builds and validates AI-powered SaaS products as a
            solo founder — and shows the real Google Search Console data, the
            failures, and exactly when to quit.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/videos">View the 30-day plan</Button>
            <Button href="/newsletter" variant="secondary">
              Get the checklist
            </Button>
          </div>
        </div>
      </section>

      {/* Stats strip — placeholder numbers, updated manually later */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {[
            { label: "Products shipped", value: "5" },
            { label: "Biggest GSC drop", value: "−92%" },
            { label: "Videos in sprint", value: "30" },
            { label: "Years in IT", value: "20" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface px-6 py-8 text-center">
              <p className="font-mono text-2xl font-semibold text-ink">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Three pillars */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="font-serif text-2xl font-medium text-ink">
          What you get
        </h2>
        <p className="mt-2 max-w-xl text-ink-muted">
          Not a course. Not a guru pitch. A command center for recording and
          posting — with the honest math behind every decision.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <Card>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              01
            </p>
            <h3 className="mt-3 font-serif text-lg font-medium text-ink">
              Real data
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Google Search Console graphs, Stripe numbers, and the weeks where
              nothing moved. Shown on screen, not summarized.
            </p>
          </Card>
          <Card highlight>
            <p className="font-mono text-xs uppercase tracking-widest text-alert">
              02
            </p>
            <h3 className="mt-3 font-serif text-lg font-medium text-ink">
              Real failures
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              movieslike.app lost 92% of impressions. SpamScore plateaued.
              Here&apos;s why — and the kill criteria I use now.
            </p>
          </Card>
          <Card>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              03
            </p>
            <h3 className="mt-3 font-serif text-lg font-medium text-ink">
              The automation stack
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Two Macs, Hermes agents, cron jobs that run while I sleep. The
              unfair advantage of a solo IT guy who builds the machine first.
            </p>
          </Card>
        </div>
      </section>

      {/* Sprint CTA */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Current sprint
          </p>
          <h2 className="mt-3 font-serif text-2xl font-medium text-ink sm:text-3xl">
            30 videos. One take each. Post or stop.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-ink-muted">
            Every video page has your hook, script, thumbnail direction, and
            copy-paste captions — so you never face a blank page on recording
            day.
          </p>
          <div className="mt-8">
            <Button href="/videos">Open the video command center →</Button>
          </div>
        </div>
      </section>
    </>
  );
}
