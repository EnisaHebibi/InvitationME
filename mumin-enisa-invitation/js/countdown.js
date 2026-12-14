/* Countdown — counts down to CONFIG.eventDate + CONFIG.countdownTime in CONFIG.timezone.
   Nothing is hard-coded: every number is computed from the clock. */
const Countdown = (() => {
  // Offset (ms) of a timezone from UTC at a given instant.
  function tzOffset(utcMs, tz) {
    const p = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit"
    }).formatToParts(new Date(utcMs)).forEach(x => (p[x.type] = x.value));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(utcMs / 1000) * 1000;
  }

  // Wall-clock time in a timezone -> real UTC timestamp (handles DST).
  function zonedToUtc(dateStr, timeStr, tz) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const [hh, mm] = timeStr.split(":").map(Number);
    const guess = Date.UTC(y, m - 1, d, hh, mm, 0);
    let utc = guess - tzOffset(guess, tz);
    utc = guess - tzOffset(utc, tz); // second pass for DST edges
    return utc;
  }

  function init() {
    const els = {};
    document.querySelectorAll("[data-cd]").forEach(el => (els[el.dataset.cd] = el));
    if (!els.days) return;
    let target;
    try { target = zonedToUtc(CONFIG.eventDate, CONFIG.countdownTime, CONFIG.timezone); }
    catch (e) { target = new Date(CONFIG.eventDate + "T" + CONFIG.countdownTime + ":00").getTime(); }

    const pad = n => String(n).padStart(2, "0");
    function tick() {
      const left = Math.max(0, target - Date.now());
      const s = Math.floor(left / 1000);
      els.days.textContent = pad(Math.floor(s / 86400));
      els.hours.textContent = pad(Math.floor((s % 86400) / 3600));
      els.minutes.textContent = pad(Math.floor((s % 3600) / 60));
      els.seconds.textContent = pad(s % 60);
    }
    tick();
    // re-sync to the start of each real second to avoid drift
    (function loop() { setTimeout(() => { tick(); loop(); }, 1000 - (Date.now() % 1000) + 5); })();
  }
  return { init, zonedToUtc };
})();
