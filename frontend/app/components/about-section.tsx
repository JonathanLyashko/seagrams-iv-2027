import { PackageSection } from "./site-ui";
import styles from "./site.module.css";

export function AboutSection() {
  return (
    <PackageSection id="about" title="Tournament format">
      <div className={styles.prose}>
        <p>Seagram’s IV is an in-person intervarsity co-hosted by Waterloo and LDS. There are six preliminary rounds, followed by semifinals and a grand final.</p>
        <p><strong>Pro-Am eligibility.</strong> Each team needs at least one novice under CUSID rules. There is no separate novice break.</p>
        <p><strong>Gov-tell.</strong> Government can bring motions. Opposition can request the motion five minutes before the round.</p>
      </div>
    </PackageSection>
  );
}
