import type { ReactNode } from "react";
import styles from "./site.module.css";

export function PackageSection({
  id,
  title,
  description,
  initiallyOpen = false,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  initiallyOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details className={styles.packageSection} open={initiallyOpen}>
      <summary className={styles.packageHeading}>
        <h2>{title}</h2>
      </summary>
      <div id={id} className={styles.sectionBody}>
        {description && <p className={styles.sectionDescription}>{description}</p>}
        {children}
      </div>
    </details>
  );
}

export function ActionLink({
  href,
  external = false,
  variant = "secondary",
  children,
}: {
  href: string;
  external?: boolean;
  variant?: "primary" | "secondary";
  children: ReactNode;
}) {
  return (
    <a
      className={`${styles.action} ${variant === "primary" ? styles.primary : ""}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
