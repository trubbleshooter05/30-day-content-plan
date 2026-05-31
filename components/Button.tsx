import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-dark shadow-sm"
      : "border border-border-strong bg-surface text-ink hover:border-accent hover:text-accent";

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-medium transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}
