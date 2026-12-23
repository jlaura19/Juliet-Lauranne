import { useEffect, useState } from "react";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Nairobi",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Nairobi",
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function nairobiNow(date = new Date()) {
  const time = timeFormat.format(date);
  const hour = Number(time.slice(0, 2));
  let mood = "probably asleep · replies by morning";
  if (hour >= 6 && hour < 9) mood = "morning coffee & planning";
  else if (hour >= 9 && hour < 18) mood = "probably coding or in class";
  else if (hour >= 18 && hour < 23) mood = "evening build session";
  return { time, hour, date: dateFormat.format(date), mood };
}

export function useNairobiTime() {
  const [now, setNow] = useState(() => nairobiNow());
  useEffect(() => {
    const id = setInterval(() => setNow(nairobiNow()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}
