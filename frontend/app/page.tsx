import { AboutSection } from "./components/about-section";
import { FaqSection } from "./components/faq-section";
import { HeroSection } from "./components/hero-section";
import { InformationSection } from "./components/information-section";
import { RegistrationSection } from "./components/registration-section";
import { ScheduleSection } from "./components/schedule-section";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { TeamSection } from "./components/team-section";
import styles from "./components/site.module.css";
import { logistics, policies } from "./content/tournament";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" tabIndex={-1} className={styles.container}>
        <HeroSection />
        <div className={styles.package}>
          <ScheduleSection />
          <RegistrationSection />
          <AboutSection />
          <InformationSection
            id="policies"
            title="Tournament policies"
            description="The Masterdoc will be released after registration."
            items={policies}
          />
          <InformationSection
            id="logistics"
            title="Logistics in Waterloo"
            description="We have really good public transport!"
            items={logistics}
          />
          <FaqSection />
          <TeamSection />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
