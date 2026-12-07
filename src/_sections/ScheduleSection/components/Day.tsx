import styles from "../ScheduleSection.module.scss";
import { ScheduleDay } from "../buildWeek";

type ScheduleDayProps = {
  day: ScheduleDay;
};

// En kolumn i veckogridet: dagens rubrik och passen som kort under.
// Dagar utan pass (eller stängda) får en streckad ruta så att kolumnen
// inte bara blir tom.
export const Day = ({ day }: ScheduleDayProps) => {
  const isEmpty = day.isClosed || day.sessions.length === 0;
  const classNames = [
    styles.day,
    day.isToday && styles.isToday,
    isEmpty && styles.isEmpty,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={classNames}>
      <div className={styles.dayHeader}>
        <h3>{day.label}</h3>
        {day.isToday && <span className={styles.today}>Idag</span>}
      </div>

      {day.isClosed ? (
        <p className={styles.empty}>Stängt: {day.closedReason}</p>
      ) : day.sessions.length === 0 ? (
        <p className={styles.empty}>Inga pass</p>
      ) : (
        <ul className={styles.sessions}>
          {day.sessions.map((session) => (
            <li
              key={session._key}
              className={[
                styles.session,
                session.isExtra && styles.extra,
                session.isCancelled && styles.cancelled,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <p className={styles.sessionTime}>
                {session.startTime}–{session.endTime}
              </p>
              <p className={styles.sessionName}>{session.classType.name}</p>
              {!!session.trainers.length && (
                <p className={styles.sessionTrainer}>
                  {session.trainers.map((t) => t.name).join(", ")}
                </p>
              )}
              {session.isExtra && (
                <p className={styles.sessionNote}>
                  Extrapass{session.note ? `: ${session.note}` : ""}
                </p>
              )}
              {session.isCancelled && (
                <p className={styles.sessionNote}>
                  Inställt{session.note ? `: ${session.note}` : ""}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
