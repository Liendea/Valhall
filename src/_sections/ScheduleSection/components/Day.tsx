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
          <h3>{day.label}</h3>
          {day.isToday && <span className={styles.today}>idag</span>}
        </div>

        {/* Om det är stängt eller inställt visa info */}
        {day.isClosed ? (
          <p className={styles.cancelledInfo}>Stängt: {day.closedReason}</p>
        ) : day.sessions.length === 0 ? (
          <p className={styles.noSessions}>Inga pass</p>
        ) : (
          <>
            {/* Om inte inställt visa dagens tränings pass */}
            <ul>
              {day.sessions.map((session) => (
                <li key={session._key}>
                  {/* Tid */}
                  <div>
                    <p className={styles.sessionTime}>
                      {session.startTime} - {session.endTime}
                    </p>
                  </div>
                  {/* Tränings pass och tränare */}
                  <div className={styles.sessionInfo}>
                    <p className={styles.sessionName}>
                      {session.classType.name}{" "}
                      {session.isExtra && (
                        <span className={styles.extraSessionInfo}>
                          extra pass: {session.note}
                        </span>
                      )}
                      {session.isCancelled && (
                        <span className={styles.cancelledInfo}>
                          inställt: {session.note}
                        </span>
                      )}
                    </p>
                    {/* Tränare*/}
                    <div>
                      <p className={styles.sessionTrainer}>
                        {session.trainers.map((t) => t.name).join(", ")}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
};
