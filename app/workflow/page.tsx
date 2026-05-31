import PageShell from "@/components/PageShell";

export default function WorkflowPage() {
  return (
    <PageShell
      title="Workflow & Stack"
      description="Placeholder Workflow page. Phase 6 will document your recording-to-posting flow and recommended LLM models (Claude Opus 4.8, Haiku, Whisper medium)."
    >
      <ol className="list-decimal space-y-2 pl-5 text-zinc-600">
        <li>Open the video page on your phone</li>
        <li>15-minute timer, one take</li>
        <li>Whisper transcript</li>
        <li>Post YouTube first, then syndicate</li>
        <li>Mark as posted</li>
      </ol>
    </PageShell>
  );
}
