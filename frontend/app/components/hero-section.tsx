import Image from "next/image";
import { tournament } from "../content/tournament";
import styles from "./site.module.css";

const contents = [
  { href: "#schedule", label: "Schedule" },
  { href: "#registration", label: "Registration" },
  { href: "#about", label: "Format" },
  { href: "#policies", label: "Policies" },
  { href: "#logistics", label: "Logistics" },
  { href: "#faq", label: "FAQ" },
  { href: "#team", label: "Organizers" },
];

export function HeroSection() {
  return (
    <section aria-labelledby="tournament-title">
      <h1 id="tournament-title" className={styles.title}>{tournament.name}</h1>
      <div className={styles.coverCaption}>
        <span>Tournament package</span>
        <span>{tournament.dates}</span>
      </div>
      <div className={styles.cover}>
        <div className={styles.invitation}>
          <h2>See you in Waterloo.</h2>
          <p>The University of Waterloo Debating Society and Lauier Debating Soceity invite you to a weekend of Canadian Parliamentary debate.</p>
        </div>
        <div className={styles.coverArt}>
          <Image
            src="/images/seagrams-logo.png"
            alt="The Seagram’s IV tournament logo, featuring a golden hawk and a Canada goose"
            width={1600}
            height={1112}
            sizes="(min-width: 680px) 455px, 72vw"
          />
        </div>
      </div>
      <div className={styles.eventSummary}>
        <nav className={styles.contents} aria-label="Tournament package contents">
          {contents.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <dl className={styles.eventDetails}>
          <div><dt>Venue</dt><dd>University of Waterloo</dd></div>
          <div><dt>General assembly</dt><dd>QNC 2502</dd></div>
          <div><dt>Format</dt><dd>Canadian Parliamentary Pro-Am</dd></div>
          <div>
            <dt>Registration</dt>
            <dd>
              <a href={tournament.links.registration} target="_blank" rel="noopener noreferrer" aria-label="Open registration form">
                Open form <span aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
