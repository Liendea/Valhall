import styles from "../ScheduleSection.module.scss";
import { ScheduleDay } from "../buildWeek";

type ScheduleDayProps = {
  day: ScheduleDay;
};

export const Day = ({ day }: ScheduleDayProps) => {
  return (
    <>
      <div key={day.date} className={styles.scheduleDay}>
        <div className={styles.dayHeader}>
          <h4>{day.label}</h4>
          {day.isToday && <h5>idag</h5>}
        </div>
        {day.isClosed ? (
          <p className={styles.cancelledInfo}>Stängt: {day.closedReason}</p>
        ) : day.sessions.length === 0 ? (
          <p className={styles.noSessions}>Inga pass</p>
        ) : (
          <ul>
            {/* Pass info : Tid. pass, tränare */}
            {day.sessions.map((session) => (
              <li key={session._key}>
                {/* _______________________________ */}
                <p className={styles.sessionTime}>
                  {session.startTime} - {session.endTime}
                </p>
                {/* _______________________________ */}
                <div className={styles.sessionInfo}>
                  <p className={styles.sessionName}>
                    {session.classType.name}{" "}
                    {session.isExtra && (
                      <p className={styles.extraSessionInfo}>
                        extra pass: {session.note}
                      </p>
                    )}
                    {session.isCancelled && (
                      <p className={styles.cancelledInfo}>
                        inställt: {session.note}
                      </p>
                    )}
                  </p>

                  <p className={styles.sessionTrainer}>
                    {session.trainers.map((t) => t.name).join(", ")}
                  </p>
                  {/* _______________________________ */}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};
