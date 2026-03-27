const raceCalendar = [
  { round: 1, venue: "Australia", grandPrix: "Australian Grand Prix", dates: "6 - 8 Mar 2026", continent: "Oceania", timeZone: "Australia/Melbourne", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-03-07", qualifyingTime: "16:00", raceDate: "2026-03-08", raceTime: "15:00" },
  { round: 2, venue: "China", grandPrix: "Chinese Grand Prix", dates: "13 - 15 Mar 2026", continent: "Asia", timeZone: "Asia/Shanghai", sprint: true, sprintDate: "2026-03-14", sprintTime: "11:00", qualifyingDate: "2026-03-14", qualifyingTime: "15:00", raceDate: "2026-03-15", raceTime: "15:00" },
  { round: 3, venue: "Japan", grandPrix: "Japanese Grand Prix", dates: "27 - 29 Mar 2026", continent: "Asia", timeZone: "Asia/Tokyo", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-03-28", qualifyingTime: "15:00", raceDate: "2026-03-29", raceTime: "14:00" },
  { round: 4, venue: "Bahrain", grandPrix: "Bahrain Grand Prix", dates: "10 - 12 Apr 2026", continent: "Asia", timeZone: "Asia/Bahrain", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-04-11", qualifyingTime: "19:00", raceDate: "2026-04-12", raceTime: "18:00" },
  { round: 5, venue: "Saudi Arabia", grandPrix: "Saudi Arabian Grand Prix", dates: "17 - 19 Apr 2026", continent: "Asia", timeZone: "Asia/Riyadh", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-04-18", qualifyingTime: "20:00", raceDate: "2026-04-19", raceTime: "20:00" },
  { round: 6, venue: "Miami", grandPrix: "Miami Grand Prix", dates: "1 - 3 May 2026", continent: "North America", timeZone: "America/New_York", sprint: true, sprintDate: "2026-05-02", sprintTime: "12:00", qualifyingDate: "2026-05-02", qualifyingTime: "16:00", raceDate: "2026-05-03", raceTime: "16:00" },
  { round: 7, venue: "Canada", grandPrix: "Canadian Grand Prix", dates: "22 - 24 May 2026", continent: "North America", timeZone: "America/Toronto", sprint: true, sprintDate: "2026-05-23", sprintTime: "12:00", qualifyingDate: "2026-05-23", qualifyingTime: "16:00", raceDate: "2026-05-24", raceTime: "16:00" },
  { round: 8, venue: "Monaco", grandPrix: "Monaco Grand Prix", dates: "5 - 7 Jun 2026", continent: "Europe", timeZone: "Europe/Monaco", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-06-06", qualifyingTime: "16:00", raceDate: "2026-06-07", raceTime: "15:00" },
  { round: 9, venue: "Barcelona-Catalunya", grandPrix: "Barcelona-Catalunya Grand Prix", dates: "12 - 14 Jun 2026", continent: "Europe", timeZone: "Europe/Madrid", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-06-13", qualifyingTime: "16:00", raceDate: "2026-06-14", raceTime: "15:00" },
  { round: 10, venue: "Austria", grandPrix: "Austrian Grand Prix", dates: "26 - 28 Jun 2026", continent: "Europe", timeZone: "Europe/Vienna", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-06-27", qualifyingTime: "16:00", raceDate: "2026-06-28", raceTime: "15:00" },
  { round: 11, venue: "Great Britain", grandPrix: "British Grand Prix", dates: "3 - 5 Jul 2026", continent: "Europe", timeZone: "Europe/London", sprint: true, sprintDate: "2026-07-04", sprintTime: "12:00", qualifyingDate: "2026-07-04", qualifyingTime: "16:00", raceDate: "2026-07-05", raceTime: "15:00" },
  { round: 12, venue: "Belgium", grandPrix: "Belgian Grand Prix", dates: "17 - 19 Jul 2026", continent: "Europe", timeZone: "Europe/Brussels", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-07-18", qualifyingTime: "16:00", raceDate: "2026-07-19", raceTime: "15:00" },
  { round: 13, venue: "Hungary", grandPrix: "Hungarian Grand Prix", dates: "24 - 26 Jul 2026", continent: "Europe", timeZone: "Europe/Budapest", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-07-25", qualifyingTime: "16:00", raceDate: "2026-07-26", raceTime: "15:00" },
  { round: 14, venue: "Netherlands", grandPrix: "Dutch Grand Prix", dates: "21 - 23 Aug 2026", continent: "Europe", timeZone: "Europe/Amsterdam", sprint: true, sprintDate: "2026-08-22", sprintTime: "12:00", qualifyingDate: "2026-08-22", qualifyingTime: "16:00", raceDate: "2026-08-23", raceTime: "15:00" },
  { round: 15, venue: "Italy", grandPrix: "Italian Grand Prix", dates: "4 - 6 Sep 2026", continent: "Europe", timeZone: "Europe/Rome", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-09-05", qualifyingTime: "16:00", raceDate: "2026-09-06", raceTime: "15:00" },
  { round: 16, venue: "Spain", grandPrix: "Spanish Grand Prix", dates: "11 - 13 Sep 2026", continent: "Europe", timeZone: "Europe/Madrid", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-09-12", qualifyingTime: "16:00", raceDate: "2026-09-13", raceTime: "15:00" },
  { round: 17, venue: "Azerbaijan", grandPrix: "Azerbaijan Grand Prix", dates: "24 - 26 Sep 2026", continent: "Asia", timeZone: "Asia/Baku", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-09-26", qualifyingTime: "16:00", raceDate: "2026-09-27", raceTime: "15:00" },
  { round: 18, venue: "Singapore", grandPrix: "Singapore Grand Prix", dates: "9 - 11 Oct 2026", continent: "Asia", timeZone: "Asia/Singapore", sprint: true, sprintDate: "2026-10-10", sprintTime: "17:00", qualifyingDate: "2026-10-10", qualifyingTime: "21:00", raceDate: "2026-10-11", raceTime: "20:00" },
  { round: 19, venue: "United States", grandPrix: "United States Grand Prix", dates: "23 - 25 Oct 2026", continent: "North America", timeZone: "America/Chicago", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-10-24", qualifyingTime: "16:00", raceDate: "2026-10-25", raceTime: "15:00" },
  { round: 20, venue: "Mexico", grandPrix: "Mexico City Grand Prix", dates: "30 Oct - 1 Nov 2026", continent: "North America", timeZone: "America/Mexico_City", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-10-31", qualifyingTime: "15:00", raceDate: "2026-11-01", raceTime: "14:00" },
  { round: 21, venue: "Brazil", grandPrix: "Sao Paulo Grand Prix", dates: "6 - 8 Nov 2026", continent: "South America", timeZone: "America/Sao_Paulo", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-11-07", qualifyingTime: "15:00", raceDate: "2026-11-08", raceTime: "14:00" },
  { round: 22, venue: "Las Vegas", grandPrix: "Las Vegas Grand Prix", dates: "19 - 21 Nov 2026", continent: "North America", timeZone: "America/Los_Angeles", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-11-20", qualifyingTime: "20:00", raceDate: "2026-11-21", raceTime: "20:00" },
  { round: 23, venue: "Qatar", grandPrix: "Qatar Grand Prix", dates: "27 - 29 Nov 2026", continent: "Asia", timeZone: "Asia/Qatar", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-11-28", qualifyingTime: "21:00", raceDate: "2026-11-29", raceTime: "19:00" },
  { round: 24, venue: "Abu Dhabi", grandPrix: "Abu Dhabi Grand Prix", dates: "4 - 6 Dec 2026", continent: "Asia", timeZone: "Asia/Dubai", sprint: false, sprintDate: null, sprintTime: null, qualifyingDate: "2026-12-05", qualifyingTime: "18:00", raceDate: "2026-12-06", raceTime: "17:00" }
];

const calendarGrid = document.querySelector("#calendar-grid");

function getTimeZoneOffsetMs(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });

  const parts = formatter.formatToParts(date);
  const map = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second)
  );

  return asUtc - date.getTime();
}

function zonedDateToUtc(dateString, timeString, timeZone) {
  const [year, month, day] = dateString.split("-").map(Number);
  const [hour, minute] = timeString.split(":").map(Number);
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
  const firstOffset = getTimeZoneOffsetMs(utcGuess, timeZone);
  let corrected = new Date(utcGuess.getTime() - firstOffset);
  const secondOffset = getTimeZoneOffsetMs(corrected, timeZone);

  if (firstOffset !== secondOffset) {
    corrected = new Date(utcGuess.getTime() - secondOffset);
  }

  return corrected;
}

function formatUkTime(dateString, timeString, timeZone) {
  const date = zonedDateToUtc(dateString, timeString, timeZone);

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

function renderSession(label, dateString, timeString, timeZone) {
  if (!dateString || !timeString) {
    return `<span>${label}: No Sprint</span>`;
  }

  return `<span>${label}: ${formatUkTime(dateString, timeString, timeZone)} UK</span>`;
}

calendarGrid.innerHTML = raceCalendar
  .map(
    (race) => `
      <article class="calendar-card">
        <div class="calendar-card-top">
          <p class="calendar-round">Round ${race.round}</p>
          <h3 class="calendar-race">${race.grandPrix}</h3>
        </div>
        <div class="calendar-card-body">
          <p class="calendar-meta">
            <strong>${race.venue}</strong><br />
            ${race.dates}
          </p>
          <p class="calendar-meta">
            Track qualifying: ${race.qualifyingTime}<br />
            Track race: ${race.raceTime}<br />
            ${race.sprint ? `Track sprint: ${race.sprintTime}` : "Track sprint: No Sprint"}
          </p>
          <div class="calendar-pill-row">
            <span class="calendar-pill">${race.continent}</span>
            <span class="calendar-pill">${race.sprint ? "Sprint weekend" : "Standard weekend"}</span>
            <span class="calendar-pill">UK times below</span>
          </div>
          <div class="calendar-pill-row">
            ${renderSession("Sprint", race.sprintDate, race.sprintTime, race.timeZone)}
            ${renderSession("Qualifying", race.qualifyingDate, race.qualifyingTime, race.timeZone)}
            ${renderSession("Race", race.raceDate, race.raceTime, race.timeZone)}
          </div>
        </div>
      </article>
    `
  )
  .join("");
