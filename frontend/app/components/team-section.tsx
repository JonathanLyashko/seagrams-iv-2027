import { team, tournament } from "../content/tournament";
import { PackageSection } from "./site-ui";
import styles from "./site.module.css";

export function TeamSection() {
  return (
    <PackageSection id="team" title="Organizers">
      <p className={styles.teamContact}>Questions for the organizers? Email <a href={`mailto:${tournament.email}`}>{tournament.email}</a>.</p>
      <div className={styles.teamGrid}>
        {team.map(({ title, members }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul className={styles.teamMembers}>
              {members.map(({ id, name, role }) => (
                <li key={id}>
                  <span>{name}</span>
                  <span className={styles.memberRole}>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PackageSection>
  );
}
