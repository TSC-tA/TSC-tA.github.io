"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The degree as a circuit: the lap is split into one sector per semester.
 * Completed semesters are drawn solid red, the current one pulses with the car
 * running inside it, remaining ones are dashed. Driven by profile.degree.
 */
const TRACK =
  "M 200 300 L 300 300 C 340 300 350 290 360 270 L 400 190 C 410 170 430 160 450 160 L 520 160 C 545 160 555 140 545 120 L 520 80 C 510 62 490 60 470 70 L 330 140 C 310 150 290 145 280 130 L 240 70 C 230 55 210 50 195 60 L 90 130 C 70 145 60 165 60 190 L 60 280 C 60 292 68 300 80 300 Z";

const INK = "#2b211c";
const MUTED = "#a69585";
const RED = "#d4210f";
const CENTER = { x: 300, y: 185 };

type Pt = { x: number; y: number };

export default function DegreeCircuit({ completed, current, total }: { completed: number; current: number; total: number }) {
  const ref = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  const [ticks, setTicks] = useState<Pt[]>([]);
  const [labels, setLabels] = useState<Pt[]>([]);

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const L = p.getTotalLength();
    setLen(L);
    const t: Pt[] = [];
    const l: Pt[] = [];
    for (let i = 0; i < total; i++) {
      const a = p.getPointAtLength((L * i) / total);
      t.push({ x: a.x, y: a.y });
      const m = p.getPointAtLength((L * (i + 0.5)) / total);
      const dx = m.x - CENTER.x;
      const dy = m.y - CENTER.y;
      const d = Math.hypot(dx, dy) || 1;
      l.push({ x: m.x + (dx / d) * 22, y: m.y + (dy / d) * 22 });
    }
    setTicks(t);
    setLabels(l);
  }, [total]);

  const seg = len / total;
  const done = seg * completed;
  const start = (current - 1) / total;
  const end = current / total;

  return (
    <svg viewBox="0 0 600 360" className="h-auto w-full" role="img" aria-label={`Degree progress: ${completed} of ${total} semesters completed, semester ${current} in progress`}>
      {/* dimension lines */}
      <g stroke="rgba(43,33,28,.2)" strokeWidth="1" fill="none">
        <line x1="60" y1="340" x2="560" y2="340" />
        <line x1="60" y1="334" x2="60" y2="346" />
        <line x1="560" y1="334" x2="560" y2="346" />
      </g>
      <text x="310" y="356" textAnchor="middle" fill={MUTED} fontFamily="var(--font-mono)" fontSize="9" letterSpacing="2">
        ONE LAP = ONE DEGREE · ONE SECTOR = ONE SEMESTER
      </text>

      {/* tarmac */}
      <path d={TRACK} fill="none" stroke="#e3d7c5" strokeWidth="18" strokeLinejoin="round" />
      <path d={TRACK} fill="none" stroke="#fdfaf4" strokeWidth="13" strokeLinejoin="round" />
      {/* remaining semesters */}
      <path ref={ref} id="degree-track" d={TRACK} fill="none" stroke={MUTED} strokeWidth="1.5" strokeDasharray="4 5" />
      {len > 0 && (
        <>
          {/* completed semesters */}
          <path d={TRACK} fill="none" stroke={RED} strokeWidth="5" strokeLinecap="butt" strokeDasharray={`${done} ${len}`} />
          {/* current semester */}
          <path
            d={TRACK}
            fill="none"
            stroke={RED}
            strokeWidth="5"
            strokeDasharray={`0 ${seg * (current - 1)} ${seg} ${len}`}
            className="seg-live"
            opacity=".55"
          />
        </>
      )}

      {/* semester boundaries + numbers */}
      {ticks.map((t, i) => (
        <circle key={i} cx={t.x} cy={t.y} r={i === 0 ? 0 : 3.5} fill="#fdfaf4" stroke={INK} strokeWidth="1.5" />
      ))}
      {labels.map((l, i) => {
        const n = i + 1;
        const state = n <= completed ? "done" : n === current ? "live" : "todo";
        return (
          <g key={i}>
            <rect x={l.x - 11} y={l.y - 8} width="22" height="16" fill={state === "live" ? RED : state === "done" ? INK : "#fdfaf4"} stroke={state === "todo" ? MUTED : "none"} strokeDasharray={state === "todo" ? "2 2" : undefined} />
            <text x={l.x} y={l.y + 3.5} textAnchor="middle" fill={state === "todo" ? MUTED : "#fdfaf4"} fontFamily="var(--font-mono)" fontSize="10" fontWeight="500">
              S{n}
            </text>
          </g>
        );
      })}

      {/* start / finish */}
      <g transform="translate(196 291)">
        {[0, 1, 2, 3, 4, 5].map((r) =>
          [0, 1].map((c) => <rect key={`${r}-${c}`} x={c * 4} y={r * 3} width="4" height="3" fill={(r + c) % 2 ? "#fdfaf4" : INK} />),
        )}
      </g>
      <text x="200" y="326" textAnchor="middle" fill={MUTED} fontFamily="var(--font-mono)" fontSize="9">START · SEPT 2024</text>

      {/* car running inside the current semester */}
      <circle r="6" fill={RED} stroke="#fdfaf4" strokeWidth="2">
        <animateMotion dur="3.2s" repeatCount="indefinite" keyPoints={`${start};${end}`} keyTimes="0;1" calcMode="linear">
          <mpath href="#degree-track" />
        </animateMotion>
      </circle>
    </svg>
  );
}
