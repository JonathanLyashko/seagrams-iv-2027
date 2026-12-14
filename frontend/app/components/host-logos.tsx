import Image from "next/image";
import styles from "./site.module.css";

export function HostLogos() {
  return (
    <span className={styles.hostLogos} aria-hidden="true">
      <Image
        className={styles.hostLogo}
        src="/images/waterloo-debate.png"
        alt=""
        width={1200}
        height={1200}
        sizes="(min-width: 32rem) 56px, 44px"
      />
      <span className={styles.hostSeparator}>×</span>
      <span className={`${styles.hostLogo} ${styles.laurierLogo}`}>
        <Image
          src="/images/laurier-debate.jpg"
          alt=""
          width={500}
          height={500}
          sizes="(min-width: 32rem) 92px, 73px"
        />
      </span>
    </span>
  );
}
