const weekdays = "일월화수목금토";

export function matchesCrewSchedule(date, filter) {
  if (filter === "all") return true;
  if (typeof date !== "string") return false;

  let day;
  let hour;
  const fixed = date.trim().match(/^(\d{4})\.(\d{1,2})\.(\d{1,2})\s*·\s*(\d{1,2}):(\d{2})$/);
  if (fixed) {
    const [year, month, dayOfMonth, hours, minutes] = fixed.slice(1).map(Number);
    // Treat the written date and hour as Korean wall time, independent of the device zone.
    const calendar = new Date(Date.UTC(year, month - 1, dayOfMonth));
    if (calendar.getUTCFullYear() !== year || calendar.getUTCMonth() !== month - 1 ||
        calendar.getUTCDate() !== dayOfMonth || hours > 23 || minutes > 59) return false;
    day = calendar.getUTCDay();
    hour = hours;
  } else {
    const recurring = date.trim().match(/^([일월화수목금토])요일\s+(오전|오후)\s+(\d{1,2})시(?:\s*(\d{1,2})분)?$/);
    if (!recurring) return false;
    const [, weekday, period, hours, minutes = "0"] = recurring;
    if (+hours < 1 || +hours > 12 || +minutes > 59) return false;
    day = weekdays.indexOf(weekday);
    hour = +hours % 12 + (period === "오후" ? 12 : 0);
  }

  const dayGroup = day === 0 || day === 6 ? "weekend" : "weekday";
  const timeGroup = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  return filter === dayGroup || filter === timeGroup;
}
