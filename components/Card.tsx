type CardProps = {
  children: React.ReactNode;
  className?: string;
  highlight?: boolean;
};

export default function Card({
  children,
  className = "",
  highlight = false,
}: CardProps) {
  return (
    <div
      className={`rounded-lg border bg-surface p-6 shadow-sm ${
        highlight
          ? "border-accent/30 bg-accent-soft/30"
          : "border-border"
      } ${className}`}
    >
      {children}
    </div>
  );
}
