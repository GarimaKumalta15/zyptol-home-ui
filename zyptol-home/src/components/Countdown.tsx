import { useEffect, useState } from "react";
import { store } from "../config";

export default function Countdown({ compact = false }: { compact?: boolean }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = Math.max(0, Math.floor((Date.parse(store.launch) - now) / 1000));
  if (!left) return <p className={compact ? "" : "live"}>We're Live!</p>;
  const parts = { Days: left / 86400, Hours: (left / 3600) % 24, Minutes: (left / 60) % 60, Seconds: left % 60 };
  return (
    <div className={compact ? "count mini" : "count"} role="timer" aria-label="Time until launch">
      {Object.entries(parts).map(([label, v]) => (
        <div key={label}><b>{String(Math.floor(v)).padStart(2, "0")}</b><span>{label}</span></div>
      ))}
    </div>
  );
}
