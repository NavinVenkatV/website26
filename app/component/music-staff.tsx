/**
 * Decorative music staff: five lines, notes, beamed pairs, rests and bar lines.
 * Pure SVG in currentColor, so it takes the colour of whatever section it sits in.
 */

type Note = { x: number; p: number; kind: "q" | "e" | "h" | "beam" | "rest" };

// p = staff position: 0 is the bottom line, each step is half a space (line, space, line...)
const PATTERN: Note[] = [
  { x: 40, p: 2, kind: "q" },
  { x: 90, p: 4, kind: "e" },
  { x: 140, p: 3, kind: "beam" },
  { x: 175, p: 5, kind: "beam" },
  { x: 225, p: 6, kind: "h" },
  { x: 290, p: 0, kind: "rest" },
  { x: 340, p: 7, kind: "q" },
  { x: 385, p: 5, kind: "e" },
  { x: 435, p: 4, kind: "beam" },
  { x: 470, p: 2, kind: "beam" },
  { x: 520, p: 3, kind: "q" },
];
const BAR_EVERY = 260;
const WIDTH = 1200;
const TOP = 30;
const GAP = 16;
const bottomLine = TOP + GAP * 4;
const yOf = (p: number) => bottomLine - p * (GAP / 2);

function Head({ x, y, open = false }: { x: number; y: number; open?: boolean }) {
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={8.5}
      ry={6}
      transform={`rotate(-22 ${x} ${y})`}
      fill={open ? "none" : "currentColor"}
      stroke="currentColor"
      strokeWidth={open ? 2.2 : 0}
    />
  );
}

export function MusicStaff({ className = "" }: { className?: string }) {
  const notes: Note[] = [];
  for (let offset = 0; offset < WIDTH; offset += 560) {
    for (const n of PATTERN) if (n.x + offset < WIDTH - 20) notes.push({ ...n, x: n.x + offset });
  }
  const beams: [Note, Note][] = [];
  for (let i = 0; i < notes.length - 1; i++) {
    if (notes[i].kind === "beam" && notes[i + 1].kind === "beam") {
      beams.push([notes[i], notes[i + 1]]);
      i++;
    }
  }

  return (
    <svg viewBox={`0 0 ${WIDTH} 150`} preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      {/* staff lines */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={0} x2={WIDTH} y1={TOP + i * GAP} y2={TOP + i * GAP} stroke="currentColor" strokeWidth={1.4} />
      ))}
      {/* bar lines */}
      {Array.from({ length: Math.floor(WIDTH / BAR_EVERY) }, (_, i) => (i + 1) * BAR_EVERY).map((x) => (
        <line key={x} x1={x} x2={x} y1={TOP} y2={bottomLine} stroke="currentColor" strokeWidth={1.6} />
      ))}

      {notes.map((n, i) => {
        const y = yOf(n.p);
        if (n.kind === "rest") {
          // quarter rest: a little lightning-bolt squiggle
          return (
            <path
              key={i}
              d={`M${n.x - 4} ${TOP + 10} l8 10 l-7 8 l8 10 c-6 -3 -11 1 -6 8`}
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        }
        const stemX = n.x + 7.6;
        return (
          <g key={i}>
            <Head x={n.x} y={y} open={n.kind === "h"} />
            <line x1={stemX} x2={stemX} y1={y - 2} y2={y - 46} stroke="currentColor" strokeWidth={2} />
            {n.kind === "e" && (
              <path
                d={`M${stemX} ${y - 46} c4 8 14 12 10 26`}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
      {beams.map(([a, b], i) => (
        <line
          key={i}
          x1={a.x + 7.6}
          x2={b.x + 7.6}
          y1={yOf(a.p) - 46}
          y2={yOf(b.p) - 46}
          stroke="currentColor"
          strokeWidth={6}
        />
      ))}
    </svg>
  );
}
