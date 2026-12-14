import type { InformationItem } from "../content/tournament";
import { PackageSection } from "./site-ui";
import styles from "./site.module.css";

export function InformationSection({
  id,
  title,
  description,
  items,
}: {
  id: "logistics" | "policies";
  title: string;
  description: string;
  items: readonly InformationItem[];
}) {
  return (
    <PackageSection id={id} title={title} description={description}>
      <div className={styles.informationList}>
        {items.map(({ title, description }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </PackageSection>
  );
}
