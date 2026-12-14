import { schedule } from "../content/tournament";
import { PackageSection } from "./site-ui";
import styles from "./site.module.css";

export function ScheduleSection() {
  return (
    <PackageSection
      id="schedule"
      initiallyOpen
      title="Tournament schedule"
      description="This schedule is tentative. All times are Eastern. Please return to the general assembly after each round."
    >
      <div className={styles.scheduleGrid}>
        {schedule.map(({ dateLabel, entries }, index) => (
          <div key={dateLabel}>
            <h3 id={`schedule-day-${index}`}>{dateLabel}</h3>
            <div className={styles.scheduleTable}>
              <table aria-labelledby={`schedule-day-${index}`}>
                <thead>
                  <tr><th scope="col">Time</th><th scope="col">Event</th></tr>
                </thead>
                <tbody>
                  {entries.map(({ time, title, note }) => (
                    <tr key={title}>
                      <td>{time}</td>
                      <td>{title}{note && <small> · {note}</small>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </PackageSection>
  );
}
