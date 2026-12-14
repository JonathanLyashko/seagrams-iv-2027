import { tournament } from "../content/tournament";
import { HostLogos } from "./host-logos";
import styles from "./site.module.css";

export function SiteFooter() {
  const { name, email, links } = tournament;

  return (
    <footer className={`${styles.container} ${styles.siteFooter}`}>
      <div className={styles.footerHosts}>
        <HostLogos />
        <div>
          <strong>{name}</strong>
          <p>University of Waterloo Debating Society</p>
          <p>Laurier Debating Society</p>
        </div>
      </div>
      <div className={styles.footerLinks}>
        <a href={links.registration} target="_blank" rel="noopener noreferrer">Register <span aria-hidden="true">↗</span></a>
        <a href={`mailto:${email}`}>{email}</a>
        {links.socials.map(({ label, href }) => href && (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        ))}
        <a href="#top">Back to the top ↑</a>
      </div>
    </footer>
  );
}
