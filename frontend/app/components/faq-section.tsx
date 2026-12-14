import { faq } from "../content/tournament";
import { PackageSection } from "./site-ui";
import styles from "./site.module.css";

export function FaqSection() {
  return (
    <PackageSection id="faq" title="Frequently asked questions">
      <div className={styles.faqGrid}>
        {faq.map(({ question, answer, link }) => (
          <details key={question}>
            <summary>
              <span>{question}</span>
              <span className={styles.faqPlus} aria-hidden="true">+</span>
            </summary>
            <p>
              {answer}
              {link && (
                <>{" "}<a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a></>
              )}
            </p>
          </details>
        ))}
      </div>
    </PackageSection>
  );
}
