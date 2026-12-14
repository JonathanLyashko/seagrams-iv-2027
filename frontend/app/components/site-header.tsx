import { tournament } from "../content/tournament";
import { HostLogos } from "./host-logos";
import { ActionLink } from "./site-ui";
import styles from "./site.module.css";

export function SiteHeader() {
  return (
    <header className={`${styles.container} ${styles.header}`}>
      <a className={styles.skipLink} href="#top">Skip to content</a>
      <a
        href="#top"
        aria-label="Waterloo × Laurier debate societies, tournament home"
      >
        <HostLogos />
      </a>
      <ActionLink href={tournament.links.registration} external>
        Register <span aria-hidden="true">↗</span>
      </ActionLink>
    </header>
  );
}
