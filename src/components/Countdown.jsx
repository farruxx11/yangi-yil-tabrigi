import { useEffect, useState } from "react";

// Keyingi 1-yanvar 00:00 (kompyuteringiz vaqti bo'yicha)
export function getNewYearTarget() {
  const now = new Date();
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
}

function diffParts(target) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const total = Math.floor(ms / 1000);
  return {
    done: ms === 0,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown({ target }) {
  const [t, setT] = useState(() => diffParts(target));

  useEffect(() => {
    const id = setInterval(() => setT(diffParts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (t.done) {
    return <p className="arrived">Yangi yil keldi! 🎉</p>;
  }

  const items = [
    ["kun", t.days],
    ["soat", t.hours],
    ["daqiqa", t.minutes],
    ["soniya", t.seconds],
  ];

  return (
    <div className="timer" role="timer" aria-label="Yangi yilgacha qolgan vaqt">
      {items.map(([label, value]) => (
        <div className="slot" key={label}>
          <span className="num">{label === "kun" ? value : pad(value)}</span>
          <span className="unit">{label}</span>
        </div>
      ))}
    </div>
  );
}
