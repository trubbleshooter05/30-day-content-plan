type PageShellProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  wide?: boolean;
  children?: React.ReactNode;
};

export default function PageShell({
  title,
  description,
  eyebrow,
  wide = false,
  children,
}: PageShellProps) {
  return (
    <main
      className={`mx-auto px-6 py-12 sm:py-16 ${wide ? "max-w-5xl" : "max-w-3xl"}`}
    >
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
      {children && <div className="mt-10">{children}</div>}
    </main>
  );
}
