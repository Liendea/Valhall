// Delas av Sanity-schemat och frontend. Ordningen är måndag–söndag, så
// index 0 = måndag. OBS: JS Date.getUTCDay() har söndag = 0, därav
// omräkningen i `weekdayIndex`.
export const WEEKDAYS = [
  { field: "monday", label: "Måndag" },
  { field: "tuesday", label: "Tisdag" },
  { field: "wednesday", label: "Onsdag" },
  { field: "thursday", label: "Torsdag" },
  { field: "friday", label: "Fredag" },
  { field: "saturday", label: "Lördag" },
  { field: "sunday", label: "Söndag" },
] as const;

export type WeekdayField = (typeof WEEKDAYS)[number]["field"];

// "YYYY-MM-DD" -> 0 (måndag) … 6 (söndag). Kl 12 UTC så att datumet aldrig
// glider över dygnsgränsen oavsett tidszon.
export function weekdayIndex(isoDate: string): number {
  return (new Date(`${isoDate}T12:00:00Z`).getUTCDay() + 6) % 7;
}
