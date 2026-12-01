import Link from "next/link";
import Icon from "./Icon";

type Variant = "primary" | "secondary" | "light" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-forest-900 text-ivory hover:bg-forest-700",
  secondary: "border border-forest-900/25 text-forest-900 hover:border-forest-900 hover:bg-forest-900/[0.03]",
  light: "bg-ivory text-forest-900 hover:bg-gold-100",
  ghost: "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory/5",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-wide transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <Icon
          name="arrow"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.6}
        />
      )}
    </Link>
  );
}
