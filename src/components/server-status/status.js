// Przerwa nocna serwera (czas polski): wyłączenie o 3:00, start o 7:00 i kilka minut na wczytanie modułu.
const BREAK_START = 3 * 60;
const BREAK_END = 7 * 60 + 10;

export function isNightBreak(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type) => Number(parts.find((p) => p.type === type).value);
  const minutes = value("hour") * 60 + value("minute");
  return minutes >= BREAK_START && minutes < BREAK_END;
}

// „22 gracze” brzmi źle: formę „gracze” mają tylko liczby 2–4.
export function playersText(count) {
  if (count === 0) return "Nikogo nie ma w grze";
  if (count === 1) return "1 gracz w grze";
  return `${count} ${count <= 4 ? "gracze" : "graczy"} w grze`;
}

// data: odpowiedź API, null po błędzie, undefined przed pierwszą odpowiedzią.
export function describeStatus(data, now = new Date()) {
  if (data === undefined) {
    return { kind: "unknown", label: "Sprawdzam status…" };
  }
  if (typeof data?.online !== "boolean") {
    return {
      kind: "unknown",
      label: "Status niedostępny",
      detail: "Spróbuj za chwilę",
    };
  }
  if (data.online) {
    return {
      kind: "online",
      label: "Online",
      detail: playersText(data.players),
    };
  }
  // Flaga z komendy Golema „/nwn stop”; znika po starcie serwera.
  if (data.maintenance) {
    return {
      kind: "maintenance",
      label: "Przerwa techniczna",
      detail: "Niedługo wracamy",
    };
  }
  return isNightBreak(now)
    ? { kind: "offline", label: "Przerwa nocna", detail: "Start o 7:00" }
    : { kind: "offline", label: "Offline", detail: "Serwer nie odpowiada" };
}
