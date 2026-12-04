import type { CSSProperties, ReactNode } from "react";

const INK = "#3B1219";
const O = { stroke: INK, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Scene({ id, from, to, children }: { id: string; from: string; to: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 280" className="scene block h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={`bg-${id}`} cx="50%" cy="35%" r="80%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </radialGradient>
      </defs>
      <rect width="240" height="280" fill={`url(#bg-${id})`} />
      <g className="c-art" style={{ transformOrigin: "50% 60%" }}>
        {children}
      </g>
    </svg>
  );
}

function Marigold({ x, y, r = 6, c = "#F29A2E" }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} {...O} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r * 0.5} fill="#FFC857" />
    </g>
  );
}

function Toran({ y = 6, from = -10, to = 250, count = 9, drop = 22 }: { y?: number; from?: number; to?: number; count?: number; drop?: number }) {
  const w = to - from;
  return (
    <g className="c-sway">
      <path d={`M${from} ${y} Q${from + w / 2} ${y + drop} ${to} ${y}`} fill="none" {...O} strokeWidth={1.6} />
      {Array.from({ length: count }, (_, i) => {
        const t = (i + 0.5) / count;
        const x = from + w * t;
        const cy = y + 2 * drop * t * (1 - t);
        const len = 14 + (i % 2) * 9;
        return (
          <g key={i}>
            <path d={`M${x} ${cy} L${x} ${cy + len}`} {...O} strokeWidth={1.2} />
            <path d={`M${x} ${cy + 2} c-7 3 -8 10 0 14 c8 -4 7 -11 0 -14 Z`} fill="#6AA067" {...O} strokeWidth={1.4} />
            <Marigold x={x} y={cy + len + 5} r={5} c={i % 2 ? "#FFC857" : "#F29A2E"} />
          </g>
        );
      })}
    </g>
  );
}

function Diya({ x, y, s = 1, glow = true }: { x: number; y: number; s?: number; glow?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow ? <circle cx="0" cy="-16" r="14" fill="#FFD46B" opacity="0.35" className="c-glow" /> : null}
      <g className="c-flame">
        <path d="M0 -30 C6 -21 7 -14 0 -9 C-7 -14 -6 -21 0 -30 Z" fill="#FFA726" {...O} strokeWidth={1.4} />
        <path d="M0 -22 C2.5 -18 2.8 -14 0 -12 C-2.8 -14 -2.5 -18 0 -22 Z" fill="#FFF1C1" />
      </g>
      <path d="M-20 -9 L20 -9 C16 4 8 8 0 8 C-8 8 -16 4 -20 -9 Z" fill="#C8763A" {...O} />
      <path d="M-12 -2 h24" stroke="#F2C27A" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

function Ground({ y, w = 170, c = "#000" }: { y: number; w?: number; c?: string }) {
  return <ellipse cx="120" cy={y} rx={w / 2} ry="9" fill={c} opacity="0.1" />;
}

function Petals({ n = 7, moment = false }: { n?: number; moment?: boolean }) {
  return (
    <g className={moment ? "c-moment" : undefined}>
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${18 + ((i * 37) % 210)} 30 c3 -4 8 -4 9 0 c-1 4 -6 6 -9 0 Z`}
          fill={["#EE8FA6", "#F29A2E", "#FFC857"][i % 3]}
          className="c-fall"
          style={d((i * 0.9) % 7)}
        />
      ))}
    </g>
  );
}

export function WeddingScene() {
  return (
    <Scene id="w" from="#FFF3DC" to="#F7D9B0">
      <path d="M40 250 V120 C40 60 200 60 200 120 V250" fill="#FBE6C8" {...O} strokeWidth={1.6} opacity="0.9" />
      <path d="M54 250 V124 C54 78 186 78 186 124 V250" fill="none" stroke="#E8B04B" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      <Toran />
      <Ground y={248} w={180} />
      <g className="c-breathe">
        <path d="M58 166 q-14 4 -16 22" fill="none" {...O} strokeWidth={2.4} />
        {[
          [66, 198],
          [90, 202],
          [138, 202],
          [160, 198],
        ].map(([x, y], i) => (
          <g key={x}>
            <rect x={x} y={y} width="20" height={246 - y} rx="7" fill={i % 2 ? "#9AA0B5" : "#868CA3"} {...O} />
            <path d={`M${x + 1} ${236} h18`} stroke="#E8B04B" strokeWidth="3" />
            <path d={`M${x + 5} ${245} v-3 M${x + 10} ${245} v-3 M${x + 15} ${245} v-3`} stroke="#FFF7E8" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ))}
        <path d="M56 170 C56 132 90 118 124 120 C158 122 176 140 176 168 L176 196 C176 208 168 214 156 214 L74 214 C62 214 56 206 56 194 Z" fill="#9AA0B5" {...O} />
        <path d="M80 126 C104 116 140 116 160 126 L158 184 C136 194 104 194 82 184 Z" fill="#7A1B33" {...O} />
        <path d="M82 184 C104 194 136 194 158 184" fill="none" stroke="#E8B04B" strokeWidth="3.5" />
        <path d="M88 132 C108 124 134 124 152 132" fill="none" stroke="#E8B04B" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
        <circle cx="120" cy="158" r="12" fill="none" stroke="#E8B04B" strokeWidth="2.4" />
        <circle cx="120" cy="158" r="4" fill="#E8B04B" />
        {[90, 102, 114, 126, 138, 150].map((x) => (
          <g key={x}>
            <path d={`M${x} ${188 + (x === 90 || x === 150 ? -2 : 1)} v8`} stroke="#E8B04B" strokeWidth="1.6" />
            <circle cx={x} cy={198 + (x === 90 || x === 150 ? -2 : 1)} r="2.6" fill="#E8B04B" {...O} strokeWidth={1} />
          </g>
        ))}
        <circle cx="182" cy="140" r="30" fill="#9AA0B5" {...O} />
        <path d="M170 118 C150 112 140 132 144 152 C148 168 162 172 172 164" fill="#868CA3" {...O} />
        <path d="M160 132 c-4 8 -4 18 2 24" fill="none" stroke="#EE8FA6" strokeWidth="2" strokeLinecap="round" />
        <path d="M176 114 L194 112 L190 128 Z" fill="#E8B04B" {...O} strokeWidth={1.6} />
        <circle cx="187" cy="121" r="2.4" fill="#C0392B" />
        {[
          [196, 136],
          [192, 128],
          [200, 128],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill={x === 196 ? "#EE8FA6" : "#FFC857"} />
        ))}
        <path d="M188 142 q4 3 8 0" fill="none" {...O} strokeWidth={1.8} />
        <path d="M196 160 q12 6 14 -2" fill="#FFF7E8" {...O} strokeWidth={1.6} />
        <g className="c-trunk">
          <path d="M202 150 C216 168 218 196 210 214 C206 222 196 222 196 214" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
          <path d="M202 150 C216 168 218 196 210 214 C206 222 196 222 196 214" fill="none" stroke="#9AA0B5" strokeWidth="13" strokeLinecap="round" />
          <path d="M207 176 h7 M208 188 h7 M206 200 h7" stroke="#868CA3" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
      <Petals n={6} />
      <Petals n={10} moment />
    </Scene>
  );
}

export function GrihaPraveshScene() {
  return (
    <Scene id="g" from="#F1F7EC" to="#D6E8CF">
      <g className="c-sun" style={{ transformOrigin: "196px 54px" }}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <path key={i} d={`M${r2(196 + Math.cos(a) * 24)} ${r2(54 + Math.sin(a) * 24)} L${r2(196 + Math.cos(a) * 32)} ${r2(54 + Math.sin(a) * 32)}`} stroke="#E8B04B" strokeWidth="2.4" strokeLinecap="round" />;
        })}
      </g>
      <circle cx="196" cy="54" r="18" fill="#FFD46B" {...O} strokeWidth={1.6} />
      <Ground y={240} w={200} />
      <path d="M46 126 L120 70 L194 126 Z" fill="#7A1B33" {...O} />
      <path d="M62 120 L120 78 L178 120" fill="none" stroke="#E8B04B" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round" />
      <rect x="58" y="122" width="124" height="116" fill="#FFF7E8" {...O} />
      {[72, 140].map((x) => (
        <g key={x}>
          <rect x={x} y="140" width="30" height="30" rx="3" fill="#BFDDF2" {...O} strokeWidth={1.8} />
          <path d={`M${x + 15} 140 v30 M${x} 155 h30`} {...O} strokeWidth={1.4} />
          <path d={`M${x - 3} 172 h36`} {...O} strokeWidth={2.4} />
        </g>
      ))}
      <rect x="102" y="178" width="36" height="60" rx="2" fill="#FFD46B" {...O} />
      <g className="c-moment">
        <path d="M102 238 L84 262 L156 262 L138 238 Z" fill="#FFD46B" opacity="0.45" />
      </g>
      <g className="c-door" style={{ transformOrigin: "102px 208px" }}>
        <rect x="102" y="178" width="36" height="60" rx="2" fill="#A0522D" {...O} />
        <rect x="108" y="186" width="24" height="18" rx="2" fill="none" stroke="#7A3B1E" strokeWidth="1.6" />
        <rect x="108" y="210" width="24" height="20" rx="2" fill="none" stroke="#7A3B1E" strokeWidth="1.6" />
        <circle cx="132" cy="210" r="2" fill="#E8B04B" />
      </g>
      <Toran y={176} from={96} to={144} count={5} drop={6} />
      <g transform="translate(40 200)">
        <path d="M2 14 C-10 22 -8 42 8 44 L24 44 C40 42 42 22 30 14 Z" fill="#D9893C" {...O} />
        <path d="M6 28 h20" stroke="#FFC857" strokeWidth="2.4" />
        <rect x="6" y="8" width="20" height="8" rx="3" fill="#C8763A" {...O} strokeWidth={1.6} />
        {[-28, -10, 10, 28].map((a) => (
          <path key={a} d={`M16 8 q${a * 0.5} -14 ${a * 0.9} -10`} fill="#6AA067" {...O} strokeWidth={1.4} />
        ))}
        <ellipse cx="16" cy="2" rx="8" ry="7" fill="#8B5A2B" {...O} strokeWidth={1.6} />
      </g>
      <Diya x={196} y={236} s={0.8} />
      <Diya x={84} y={252} s={0.55} glow={false} />
      <g transform="translate(150 256)">
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <circle key={i} cx={r2(Math.cos(a) * 15)} cy={r2(Math.sin(a) * 5)} r="3" fill={["#EE8FA6", "#F29A2E", "#6AA067", "#7A1B33", "#FFC857"][i % 5]} />;
        })}
        <circle r="3.5" fill="#E8B04B" {...O} strokeWidth={1} />
      </g>
    </Scene>
  );
}

export function NaamkaranScene() {
  return (
    <Scene id="n" from="#EEF5FC" to="#CFE2F5">
      <path d="M196 34 a20 20 0 1 0 16 34 a16 16 0 1 1 -16 -34 Z" fill="#FFD46B" {...O} strokeWidth={1.6} />
      {[
        [36, 50, 0],
        [78, 30, 0.8],
        [150, 46, 1.6],
        [60, 96, 2.2],
        [214, 108, 1.1],
        [120, 22, 2.6],
      ].map(([x, y, delay]) => (
        <path
          key={`${x}${y}`}
          d={`M${x} ${y - 7} Q${x} ${y} ${x + 7} ${y} Q${x} ${y} ${x} ${y + 7} Q${x} ${y} ${x - 7} ${y} Q${x} ${y} ${x} ${y - 7} Z`}
          fill="#FFFFFF"
          className="c-twinkle"
          style={d(delay)}
        />
      ))}
      <g className="c-moment">
        {[
          [44, 132, "अ"],
          [196, 150, "श"],
          [70, 170, "न"],
        ].map(([x, y, ch]) => (
          <g key={String(ch)} className="c-float" style={d(Number(x) / 60)}>
            <circle cx={x as number} cy={y as number} r="13" fill="#FFF7E8" {...O} strokeWidth={1.6} />
            <text x={x as number} y={(y as number) + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#7A1B33" fontFamily="var(--font-anek-deva), sans-serif">
              {ch}
            </text>
          </g>
        ))}
      </g>
      <Ground y={250} w={190} />
      <path d="M44 250 L66 104 M196 250 L174 104" {...O} strokeWidth={9} stroke={INK} />
      <path d="M44 250 L66 104 M196 250 L174 104" stroke="#B9783F" strokeWidth="6" strokeLinecap="round" />
      <rect x="58" y="96" width="124" height="12" rx="6" fill="#C8894A" {...O} />
      <circle cx="58" cy="102" r="6" fill="#E8B04B" {...O} strokeWidth={1.6} />
      <circle cx="182" cy="102" r="6" fill="#E8B04B" {...O} strokeWidth={1.6} />
      <g className="c-rock" style={{ transformOrigin: "120px 108px" }}>
        <path d="M92 108 L90 170 M148 108 L150 170" {...O} strokeWidth={1.6} />
        <path d="M84 168 Q120 200 156 168 Z" fill="#FFF7E8" {...O} />
        <path d="M72 168 L168 168 C164 210 140 226 120 226 C100 226 76 210 72 168 Z" fill="#7A1B33" {...O} />
        <path d="M76 182 C96 196 144 196 164 182" fill="none" stroke="#E8B04B" strokeWidth="2.4" />
        {[88, 104, 120, 136, 152].map((x) => (
          <circle key={x} cx={x} cy={204 + Math.abs(x - 120) * -0.18} r="2.6" fill="#E8B04B" />
        ))}
        <path d="M84 168 C100 156 140 156 156 168" fill="#F7B6C4" {...O} strokeWidth={1.8} />
        <circle cx="134" cy="160" r="11" fill="#F2C9A5" {...O} strokeWidth={1.8} />
        <path d="M128 152 q6 -7 13 -1" fill="none" {...O} strokeWidth={1.6} />
        <path d="M129 161 q2 2 4 0 M136 161 q2 2 4 0" fill="none" {...O} strokeWidth={1.4} />
        <circle cx="134" cy="155" r="1.6" fill="#C0392B" />
      </g>
    </Scene>
  );
}

export function AnnaprashanScene() {
  return (
    <Scene id="a" from="#FFF1E6" to="#F8D9C2">
      <Ground y={238} w={210} />
      <path d="M20 196 C40 146 200 146 220 196 C200 236 40 236 20 196 Z" fill="#6AA067" {...O} />
      <path d="M24 196 C80 184 160 184 216 196" fill="none" stroke="#4E7F4C" strokeWidth="1.8" />
      {[50, 80, 110, 140, 170, 196].map((x) => (
        <path key={x} d={`M${x} ${190} l-8 -14 M${x} 202 l-8 12`} stroke="#4E7F4C" strokeWidth="1.2" strokeLinecap="round" />
      ))}
      <ellipse cx="120" cy="192" rx="78" ry="34" fill="#D7DAE2" {...O} />
      <ellipse cx="120" cy="190" rx="68" ry="27" fill="#EEF0F5" stroke="#C3C7D1" strokeWidth="1.4" />
      {[
        [86, 180, "#FFC857"],
        [154, 180, "#EE8FA6"],
        [100, 204, "#A8D1EE"],
      ].map(([x, y, c]) => (
        <g key={String(c)}>
          <ellipse cx={x as number} cy={(y as number) + 3} rx="16" ry="8" fill="#C3C7D1" {...O} strokeWidth={1.6} />
          <ellipse cx={x as number} cy={y as number} rx="13" ry="5.5" fill={c as string} {...O} strokeWidth={1.4} />
        </g>
      ))}
      <ellipse cx="134" cy="200" rx="22" ry="11" fill="#C3C7D1" {...O} strokeWidth={1.6} />
      <ellipse cx="134" cy="197" rx="18" ry="7" fill="#FFF7E8" {...O} strokeWidth={1.4} />
      {[126, 134, 142].map((x, i) => (
        <circle key={x} cx={x} cy={196 + (i % 2)} r="1.6" fill="#A0522D" />
      ))}
      <path d="M131 194 l3 -4 l3 4" fill="#6AA067" />
      {[124, 134, 144].map((x, i) => (
        <path
          key={x}
          d={`M${x} 184 c-5 -7 5 -12 0 -19 c-5 -7 5 -12 0 -19`}
          stroke="#FFFFFF"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          className="c-steam"
          style={d(i * 1)}
        />
      ))}
      <g className="c-spoon" style={{ transformOrigin: "190px 226px" }}>
        <path d="M152 202 L206 232" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M152 202 L206 232" stroke="#D7DAE2" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="148" cy="199" rx="9" ry="6" fill="#D7DAE2" {...O} strokeWidth={1.6} transform="rotate(28 148 199)" />
        <ellipse cx="148" cy="198" rx="5" ry="3" fill="#FFF7E8" transform="rotate(28 148 198)" className="c-moment" />
      </g>
      <Marigold x={36} y={250} r={8} />
      <Marigold x={56} y={258} r={6} c="#FFC857" />
      <Marigold x={206} y={252} r={7} />
      <Petals n={6} moment />
    </Scene>
  );
}

export function MundanScene() {
  return (
    <Scene id="m" from="#F6EEF9" to="#E2D2EC">
      <Toran count={7} />
      <Ground y={236} w={200} />
      <path d="M40 160 Q120 120 200 160" fill="none" stroke="#6AA067" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        const x = 40 + 160 * t;
        const y = 160 - 80 * t * (1 - t) * 1;
        return <Marigold key={i} x={x} y={y} r={6} c={i % 2 ? "#FFC857" : "#F29A2E"} />;
      })}
      <ellipse cx="120" cy="212" rx="90" ry="30" fill="#C9963F" {...O} />
      <ellipse cx="120" cy="206" rx="82" ry="24" fill="#E8B04B" {...O} strokeWidth={1.6} />
      <ellipse cx="120" cy="206" rx="66" ry="17" fill="none" stroke="#C9963F" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round" />
      <g className="c-lift">
        <Diya x={120} y={210} s={1.25} />
      </g>
      <circle cx="74" cy="204" r="10" fill="#C0392B" {...O} strokeWidth={1.6} />
      <circle cx="166" cy="204" r="10" fill="#FFC857" {...O} strokeWidth={1.6} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={88 + i * 13} cy={222 + (i % 2) * 2} rx="2.6" ry="1.6" fill="#FFF7E8" />
      ))}
      <Marigold x={150} y={220} r={6} c="#EE8FA6" />
      <Marigold x={92} y={218} r={5} />
      <Petals n={8} moment />
    </Scene>
  );
}

export function BirthdayScene() {
  const balloons = [
    { x: 64, y: 92, c: "#E8B04B", dl: 0 },
    { x: 120, y: 66, c: "#7A1B33", dl: 0.9 },
    { x: 178, y: 98, c: "#A8D1EE", dl: 1.8 },
  ];
  return (
    <Scene id="b" from="#FFF0F4" to="#F7D3DE">
      <g className="c-balloons">
        {balloons.map((b) => (
          <g key={b.c} className="c-float" style={d(b.dl)}>
            <path d={`M${b.x} ${b.y + 30} q-8 26 4 56`} fill="none" {...O} strokeWidth={1.2} />
            <ellipse cx={b.x} cy={b.y} rx="22" ry="27" fill={b.c} {...O} />
            <path d={`M${b.x - 4} ${b.y + 27} h8 l-4 6 Z`} fill={b.c} {...O} strokeWidth={1.4} />
            <ellipse cx={b.x - 8} cy={b.y - 10} rx="4.5" ry="8" fill="#FFFFFF" opacity="0.45" />
          </g>
        ))}
      </g>
      <Ground y={246} w={160} />
      <rect x="68" y="192" width="104" height="52" rx="10" fill="#7A1B33" {...O} />
      <path d="M68 204 q13 12 26 0 q13 12 26 0 q13 12 26 0 q13 12 26 0 V200 Q68 190 68 204 Z" fill="#F7B6C4" />
      <path d="M68 204 q13 12 26 0 q13 12 26 0 q13 12 26 0 q13 12 26 0" fill="none" {...O} strokeWidth={1.6} />
      <rect x="86" y="160" width="68" height="34" rx="8" fill="#F7B6C4" {...O} />
      <path d="M86 172 q8.5 9 17 0 q8.5 9 17 0 q8.5 9 17 0 q8.5 9 17 0" fill="none" {...O} strokeWidth={1.4} />
      {[
        [96, 184, "#E8B04B"],
        [112, 180, "#A8D1EE"],
        [128, 186, "#6AA067"],
        [144, 181, "#E8B04B"],
        [84, 226, "#FFC857"],
        [110, 232, "#A8D1EE"],
        [136, 228, "#FFC857"],
        [158, 232, "#F7B6C4"],
      ].map(([x, y, c]) => (
        <rect key={`${x}${y}`} x={x as number} y={y as number} width="6" height="2.6" rx="1.3" fill={c as string} transform={`rotate(${(Number(x) % 3) * 30 - 30} ${x} ${y})`} />
      ))}
      <rect x="116" y="140" width="8" height="22" rx="3" fill="#A8D1EE" {...O} strokeWidth={1.6} />
      <path d="M118 146 l4 -3 M118 152 l4 -3 M118 158 l4 -3" stroke="#FFFFFF" strokeWidth="1.4" />
      <g transform="translate(120 140)">
        <circle cy="-8" r="9" fill="#FFD46B" opacity="0.4" className="c-glow" />
        <path d="M0 -20 C5 -12 5 -7 0 -3 C-5 -7 -5 -12 0 -20 Z" fill="#FFA726" {...O} strokeWidth={1.4} className="c-flame" />
      </g>
      <g className="c-moment">
        {Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x={12 + ((i * 53) % 216)}
            y="20"
            width="6"
            height="3"
            rx="1.5"
            fill={["#E8B04B", "#7A1B33", "#A8D1EE", "#EE8FA6"][i % 4]}
            className="c-fall"
            style={d((i * 0.5) % 7)}
          />
        ))}
      </g>
    </Scene>
  );
}

export function PrayerScene() {
  return (
    <Scene id="p" from="#F5F4F1" to="#DEDCD7">
      <circle cx="120" cy="120" r="70" fill="#FFFFFF" opacity="0.55" className="c-glow" />
      <rect x="78" y="58" width="84" height="104" rx="6" fill="#EDEBE6" {...O} />
      <rect x="88" y="68" width="64" height="84" rx="3" fill="#D3D0C9" {...O} strokeWidth={1.6} />
      <circle cx="120" cy="100" r="15" fill="#B9B5AD" />
      <path d="M96 152 C98 128 142 128 144 152 Z" fill="#B9B5AD" />
      <path d="M80 70 Q120 196 160 70" fill="none" stroke="#FFFFFF" strokeWidth="1" />
      {Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const x = 80 + 80 * t;
        const y = 70 + 4 * 62 * t * (1 - t);
        return <circle key={i} cx={x} cy={y} r="4.2" fill="#FFFFFF" {...O} strokeWidth={1.2} />;
      })}
      <Ground y={236} w={150} />
      <g className="c-lift">
        <Diya x={120} y={222} s={1.5} />
      </g>
      {[
        [62, 224],
        [178, 224],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y} v-34`} stroke="#8DA68B" strokeWidth="2" strokeLinecap="round" />
          {[0, 1, 2, 3].map((k) => (
            <ellipse key={k} cx={x + (k % 2 ? 4 : -4)} cy={y - 14 - k * 7} rx="3.4" ry="5" fill="#FFFFFF" {...O} strokeWidth={1.1} />
          ))}
        </g>
      ))}
      <g className="c-moment">
        <circle cx="120" cy="196" r="34" fill="#FFE9A8" opacity="0.5" className="c-glow" />
      </g>
    </Scene>
  );
}
