import PageShell from "@/components/PageShell";

export default function NewsletterPage() {
  return (
    <PageShell
      title="Newsletter"
      description="Placeholder Newsletter page. Phase 7 will wire up the email signup and the Solo Founder Validation Checklist lead magnet."
    >
      <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6 text-zinc-600">
        <p className="font-medium text-zinc-900">Email signup coming soon</p>
        <p className="mt-2 text-sm">
          Get the receipts in your inbox — what I built, what the data said, and
          what I&apos;d do differently.
        </p>
      </div>
    </PageShell>
  );
}
