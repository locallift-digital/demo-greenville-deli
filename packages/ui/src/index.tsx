import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export function ButtonLink({ children, className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`button ${className}`.trim()} {...props}>{children}</a>;
}

export function Button({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`button ${className}`.trim()} {...props}>{children}</button>;
}

export function StatusPill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "warn" | "good" }) {
  return <span className={`status-pill status-${tone}`}>{children}</span>;
}

export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
