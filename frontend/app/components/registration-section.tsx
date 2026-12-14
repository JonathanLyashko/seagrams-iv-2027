import { tournament } from "../content/tournament";
import { ActionLink, PackageSection } from "./site-ui";
import styles from "./site.module.css";

export function RegistrationSection() {
  const { registration, financialAid, invite } = tournament.links;

  return (
    <PackageSection id="registration" title="Registration">
      <div className={styles.prose}>
        <p>Entry is <strong>$170 per team</strong>, with a cap of 30 teams. Institutions must provide N−1 judges and pay $200 per missing judge.</p>
        <p>Preliminary registration closes <strong>January 13 at 11:59 PM ET</strong>. Financial aid requests are also due January 13. Participant information, payment, and drops are due <strong>January 14 at 11:59 PM ET</strong>.</p>
      </div>
      <div className={styles.registrationLinks}>
        <ActionLink href={registration} variant="primary" external>Open registration form <span aria-hidden="true">↗</span></ActionLink>
        <ActionLink href={financialAid} external>Financial aid form <span aria-hidden="true">↗</span></ActionLink>
        <a href={invite} target="_blank" rel="noopener noreferrer">Tournament invite document <span aria-hidden="true">↗</span></a>
      </div>
    </PackageSection>
  );
}
