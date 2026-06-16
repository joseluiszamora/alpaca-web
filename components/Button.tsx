import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { classNames } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  type?: "button" | "submit";
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button"
}: ButtonProps) {
  const styles = classNames(
    "inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition",
    variant === "primary" && "bg-brown text-cream hover:bg-charcoal",
    variant === "secondary" &&
      "border border-brown bg-transparent text-brown hover:bg-brown hover:text-cream",
    variant === "light" && "border border-cream text-cream hover:bg-cream hover:text-brown",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles}>
      {children}
    </button>
  );
}
