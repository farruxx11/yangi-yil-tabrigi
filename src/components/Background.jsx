import { useMemo } from "react";

// [x, balandlik, kenglik] — qarag'aylar
const TREES = [
  [40, 120, 70], [120, 80, 50], [200, 140, 80], [300, 90, 56], [390, 110, 66],
  [470, 70, 44], [560, 130, 76], [660, 85, 54], [750, 120, 70], [850, 75, 48],
  [940, 135, 78], [1040, 90, 56], [1120, 115, 68], [1180, 80, 50],
];
const BASE = 192;

function treePoints(x, h, w) {
  const y1 = BASE - h * 0.55;
  const y2 = BASE - h * 0.22;
  const top = BASE - h;
  return [
    [x, top], [x + w * 0.5, y1], [x + w * 0.25, y1], [x + w * 0.6, y2],
    [x + w * 0.3, y2], [x + w * 0.75, BASE],
    [x - w * 0.75, BASE], [x - w * 0.3, y2], [x - w * 0.6, y2],
    [x - w * 0.25, y1], [x - w * 0.5, y1],
  ].map((p) => p.join(",")).join(" ");
}

export default function Background() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 70,
        size: 1 + Math.random() * 2,
        delay: -Math.random() * 6,
        dur: 3 + Math.random() * 4,
      })),
    []
  );

  return (
    <div className="sky" aria-hidden="true">
      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="moon" />
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        />
      ))}
      <svg className="trees" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice">
        {TREES.map(([x, h, w]) => (
          <polygon key={x} points={treePoints(x, h, w)} fill="#0b3a31" />
        ))}
        {TREES.filter((_, i) => i % 2 === 0).map(([x, h]) => (
          <circle key={`l${x}`} cx={x} cy={BASE - h * 0.45} r="3" fill="#f0b94a" className="light" />
        ))}
        <rect x="0" y="186" width="1200" height="14" fill="#dbe9f4" />
      </svg>
    </div>
  );
}
