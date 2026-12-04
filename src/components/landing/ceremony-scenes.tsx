import type { CSSProperties, ReactNode } from "react";

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Scene({ children, bg }: { children: ReactNode; bg: string }) {
  return (
    <svg viewBox="0 0 240 280" className="scene block h-full w-full" aria-hidden>
      <rect width="240" height="280" fill={bg} />
      {children}
    </svg>
  );
}

function Marigold({ x, y, r = 7, c = "#F28C28" }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x} cy={y} r={r * 0.55} fill="#F5B935" />
      <circle cx={x} cy={y} r={r * 0.2} fill="#C8641A" />
    </g>
  );
}

function Toran({ y = 0, width = 240, count = 9 }: { y?: number; width?: number; count?: number }) {
  const step = width / (count - 1);
  return (
    <g className="sc-sway">
      <path d={`M0 ${y + 6} Q${width / 2} ${y + 34} ${width} ${y + 6}`} stroke="#5A8F5C" strokeWidth="2" fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const x = i * step;
        const t = i / (count - 1);
        const cy = y + 6 + 4 * 28 * t * (1 - t);
        return (
          <g key={i}>
            <path d={`M${x - 5} ${cy + 3} q5 14 10 0`} fill="#5A8F5C" />
            <line x1={x} y1={cy} x2={x} y2={cy + 22 + (i % 2) * 10} stroke="#C8641A" strokeWidth="1" />
            <Marigold x={x} y={cy + 24 + (i % 2) * 10} r={5} c={i % 2 ? "#F5B935" : "#F28C28"} />
          </g>
        );
      })}
    </g>
  );
}

function Diya({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-16" rx="10" ry="10" fill="#F5B935" opacity="0.25" className="sc-glow" />
      <path d="M0 -26 C5 -18 6 -12 0 -8 C-6 -12 -5 -18 0 -26 Z" fill="#F5A623" className="sc-flicker" />
      <path d="M0 -20 C2.4 -16 2.6 -13 0 -11 C-2.6 -13 -2.4 -16 0 -20 Z" fill="#FFF1C1" className="sc-flicker" />
      <path d="M-18 -8 Q0 6 18 -8 Q10 2 0 3 Q-10 2 -18 -8 Z" fill="#B5652B" />
      <path d="M-18 -8 Q0 -4 18 -8" stroke="#8A4A1E" strokeWidth="1.5" fill="none" />
    </g>
  );
}

export function WeddingScene() {
  return (
    <Scene bg="#F8E4C4">
      <Toran y={0} />
      {[30, 80, 140, 190, 215].map((x, i) => (
        <ellipse key={x} cx={x} cy={40} rx="3.5" ry="2.2" fill={i % 2 ? "#E85D75" : "#F28C28"} className="sc-petal" style={d(i * 1.2)} />
      ))}
      <ellipse cx="122" cy="252" rx="82" ry="9" fill="#5E0F22" opacity="0.12" />
      <g className="sc-bob">
        <path d="M58 200 q-12 6 -14 20" stroke="#8C8FA3" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="64" y="200" width="20" height="50" rx="9" fill="#7E8196" />
        <rect x="92" y="206" width="20" height="44" rx="9" fill="#8C8FA3" />
        <rect x="128" y="206" width="20" height="44" rx="9" fill="#7E8196" />
        <rect x="154" y="200" width="20" height="50" rx="9" fill="#8C8FA3" />
        <ellipse cx="118" cy="182" rx="64" ry="44" fill="#8C8FA3" />
        <path d="M78 152 Q118 132 152 150 L156 196 Q118 214 80 196 Z" fill="#5E0F22" />
        <path d="M80 196 Q118 214 156 196" stroke="#E0B15A" strokeWidth="3" fill="none" />
        {[86, 98, 110, 122, 134, 146].map((x) => (
          <g key={x}>
            <line x1={x} y1={200 + Math.abs(x - 118) * -0.2 + 6} x2={x} y2={214 + Math.abs(x - 118) * -0.2} stroke="#E0B15A" strokeWidth="1.2" />
            <circle cx={x} cy={216 + Math.abs(x - 118) * -0.2} r="2.4" fill="#E0B15A" />
          </g>
        ))}
        <circle cx="118" cy="172" r="9" fill="none" stroke="#E0B15A" strokeWidth="2" />
        <circle cx="118" cy="172" r="3" fill="#E0B15A" />
        <circle cx="174" cy="160" r="32" fill="#8C8FA3" />
        <ellipse cx="160" cy="166" rx="17" ry="24" fill="#767990" />
        <path d="M170 132 L190 136 L180 150 Z" fill="#E0B15A" />
        <circle cx="181" cy="141" r="3" fill="#C0392B" />
        <circle cx="186" cy="156" r="2.6" fill="#2A0B12" />
        <path d="M193 176 q10 4 12 -2" stroke="#FCF4E4" strokeWidth="4" fill="none" strokeLinecap="round" />
        <g className="sc-trunk">
          <path d="M196 168 C212 182 212 206 204 222 C200 230 190 228 192 220" stroke="#8C8FA3" strokeWidth="13" fill="none" strokeLinecap="round" />
          <path d="M200 196 h8 M201 206 h8" stroke="#767990" strokeWidth="1.5" />
        </g>
      </g>
    </Scene>
  );
}

export function GrihaPraveshScene() {
  return (
    <Scene bg="#E1ECDB">
      <circle cx="196" cy="52" r="20" fill="#F5D27A" className="sc-float" />
      <path d="M44 124 L120 66 L196 124 Z" fill="#5E0F22" />
      <rect x="58" y="122" width="124" height="112" fill="#FCF4E4" />
      <rect x="72" y="146" width="28" height="28" rx="3" fill="#BFD7E8" />
      <path d="M86 146 v28 M72 160 h28" stroke="#FCF4E4" strokeWidth="2" />
      <rect x="140" y="146" width="28" height="28" rx="3" fill="#BFD7E8" />
      <path d="M154 146 v28 M140 160 h28" stroke="#FCF4E4" strokeWidth="2" />
      <rect x="104" y="176" width="32" height="58" rx="3" fill="#7A2E1C" />
      <circle cx="129" cy="206" r="2" fill="#E0B15A" />
      <g transform="translate(96 168)">
        <Toran width={48} count={6} />
      </g>
      <rect x="40" y="232" width="160" height="6" rx="3" fill="#5A8F5C" opacity="0.35" />
      <g transform="translate(40 196)">
        <path d="M8 10 C-6 14 -6 38 8 40 L24 40 C38 38 38 14 24 10 Z" fill="#C97B32" />
        <rect x="6" y="6" width="20" height="6" rx="3" fill="#B5652B" />
        <path d="M16 6 C8 -4 0 -2 -4 4 M16 6 C24 -4 32 -2 36 4 M16 6 C14 -6 18 -10 22 -8" stroke="#5A8F5C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="16" cy="0" r="7" fill="#8A5A2B" />
        <path d="M6 24 h20" stroke="#F5B935" strokeWidth="2" />
      </g>
      <Diya x={188} y={238} s={0.9} />
      <g opacity="0.85">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return <circle key={i} cx={120 + Math.cos(a) * 14} cy={256 + Math.sin(a) * 6} r="2.4" fill={i % 2 ? "#E85D75" : "#F28C28"} />;
        })}
        <circle cx="120" cy="256" r="3" fill="#5E0F22" />
      </g>
    </Scene>
  );
}

export function NaamkaranScene() {
  return (
    <Scene bg="#DFEAF6">
      <path d="M196 40 a18 18 0 1 0 14 30 a14 14 0 1 1 -14 -30 Z" fill="#F5D27A" />
      {[
        [40, 48, 0],
        [80, 30, 0.6],
        [150, 54, 1.2],
        [62, 90, 1.8],
        [214, 110, 0.9],
      ].map(([x, y, delay]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y - 6} L${x + 1.6} ${y - 1.6} L${x + 6} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 6} L${x - 1.6} ${y + 1.6} L${x - 6} ${y} L${x - 1.6} ${y - 1.6} Z`}
          fill="#FFFFFF"
          className="sc-twinkle"
          style={d(delay)}
        />
      ))}
      <path d="M38 250 L62 112 M202 250 L178 112" stroke="#8A5A2B" strokeWidth="8" strokeLinecap="round" />
      <rect x="56" y="104" width="128" height="10" rx="5" fill="#A86B34" />
      <g className="sc-rock" style={{ transformOrigin: "50% 0%" }}>
        <path d="M90 112 L96 178 M150 112 L144 178" stroke="#C97B32" strokeWidth="2" />
        <path d="M74 176 Q120 236 166 176 Z" fill="#5E0F22" />
        <path d="M74 176 Q120 236 166 176" stroke="#E0B15A" strokeWidth="3" fill="none" />
        <path d="M84 178 Q120 192 156 178 Q120 170 84 178 Z" fill="#F4B6C2" />
        <circle cx="134" cy="174" r="10" fill="#F2C9A5" />
        <path d="M128 168 q6 -6 12 0" stroke="#2A0B12" strokeWidth="2" fill="none" />
        <circle cx="131" cy="175" r="1.2" fill="#2A0B12" />
        <circle cx="137" cy="175" r="1.2" fill="#2A0B12" />
        {[96, 108, 120, 132, 144].map((x) => (
          <circle key={x} cx={x} cy={204 - Math.abs(x - 120) * 0.35} r="2" fill="#E0B15A" />
        ))}
      </g>
      <rect x="20" y="250" width="200" height="6" rx="3" fill="#8A5A2B" opacity="0.25" />
    </Scene>
  );
}

export function AnnaprashanScene() {
  return (
    <Scene bg="#FBE5D6">
      <ellipse cx="120" cy="190" rx="100" ry="54" fill="#5A8F5C" />
      <path d="M22 190 Q120 170 218 190" stroke="#3F6E42" strokeWidth="2" fill="none" />
      <ellipse cx="120" cy="186" rx="76" ry="38" fill="#D9DCE3" />
      <ellipse cx="120" cy="186" rx="68" ry="32" fill="#EEF0F4" />
      <ellipse cx="92" cy="176" rx="18" ry="9" fill="#C9CDD6" />
      <ellipse cx="92" cy="174" rx="14" ry="6" fill="#F5B935" />
      <ellipse cx="150" cy="174" rx="18" ry="9" fill="#C9CDD6" />
      <ellipse cx="150" cy="172" rx="14" ry="6" fill="#E85D75" />
      <ellipse cx="120" cy="198" rx="26" ry="13" fill="#C9CDD6" />
      <ellipse cx="120" cy="195" rx="21" ry="9" fill="#FFF6E2" />
      {[112, 120, 128].map((x, i) => (
        <circle key={x} cx={x} cy={194 + (i % 2)} r="1.6" fill="#B5652B" />
      ))}
      <path d="M160 198 L204 226" stroke="#C9CDD6" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="156" cy="196" rx="8" ry="5" fill="#D9DCE3" />
      {[104, 120, 136].map((x, i) => (
        <path
          key={x}
          d={`M${x} 170 c-6 -8 6 -14 0 -22 c-6 -8 6 -14 0 -22`}
          stroke="#FFFFFF"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          className="sc-steam"
          style={d(i * 0.9)}
        />
      ))}
      <Marigold x={40} y={248} r={9} />
      <Marigold x={62} y={256} r={7} c="#F5B935" />
      <Marigold x={200} y={250} r={8} />
    </Scene>
  );
}

export function MundanScene() {
  return (
    <Scene bg="#EDE3F2">
      <Toran y={0} count={7} />
      <ellipse cx="120" cy="206" rx="88" ry="36" fill="#C8963F" />
      <ellipse cx="120" cy="200" rx="82" ry="31" fill="#E0B15A" />
      <ellipse cx="120" cy="200" rx="70" ry="24" fill="none" stroke="#C8963F" strokeWidth="1.5" strokeDasharray="3 4" />
      <Diya x={120} y={204} s={1.3} />
      <circle cx="74" cy="196" r="10" fill="#C0392B" />
      <circle cx="166" cy="196" r="10" fill="#F5B935" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={88 + i * 13} cy={218 + (i % 2) * 3} rx="2.6" ry="1.6" fill="#FFF6E2" />
      ))}
      <Marigold x={150} y={216} r={6} />
      <Marigold x={92} y={214} r={5} c="#E85D75" />
    </Scene>
  );
}

export function BirthdayScene() {
  return (
    <Scene bg="#FBE2EA">
      {[
        [62, 96, "#E0B15A", 0],
        [118, 70, "#5E0F22", 0.8],
        [176, 100, "#8EC5E8", 1.6],
      ].map(([x, y, c, delay]) => (
        <g key={String(c)} className="sc-float" style={d(delay as number)}>
          <path d={`M${x} ${(y as number) + 30} q-6 30 4 60`} stroke="#2A0B12" strokeWidth="1" fill="none" opacity="0.5" />
          <ellipse cx={x as number} cy={y as number} rx="22" ry="27" fill={c as string} />
          <path d={`M${(x as number) - 3} ${(y as number) + 27} h6 l-3 5 Z`} fill={c as string} />
          <ellipse cx={(x as number) - 8} cy={(y as number) - 10} rx="5" ry="8" fill="#FFFFFF" opacity="0.35" />
        </g>
      ))}
      <rect x="70" y="196" width="100" height="50" rx="8" fill="#5E0F22" />
      <path d="M70 206 q12 12 25 0 q12 12 25 0 q12 12 25 0 q12 12 25 0 V196 H70 Z" fill="#F4B6C2" />
      <rect x="86" y="172" width="68" height="28" rx="6" fill="#F4B6C2" />
      <path d="M86 180 q8 8 17 0 q8 8 17 0 q8 8 17 0 q8 8 17 0 V172 H86 Z" fill="#FFFFFF" />
      <rect x="117" y="152" width="6" height="22" rx="2" fill="#8EC5E8" />
      <path d="M120 136 C125 144 125 148 120 152 C115 148 115 144 120 136 Z" fill="#F5A623" className="sc-flicker" />
      {[
        [30, 210, "#E0B15A"],
        [200, 180, "#5E0F22"],
        [210, 236, "#8EC5E8"],
        [40, 160, "#E85D75"],
      ].map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={x as number} y={y as number} width="6" height="3" rx="1" fill={c as string} transform={`rotate(30 ${x} ${y})`} />
      ))}
      <rect x="40" y="246" width="160" height="6" rx="3" fill="#5E0F22" opacity="0.12" />
    </Scene>
  );
}

export function PrayerScene() {
  return (
    <Scene bg="#ECEBE8">
      <circle cx="120" cy="150" r="70" fill="#FFFFFF" opacity="0.5" className="sc-glow" />
      <Diya x={120} y={190} s={2} />
      {[
        [60, 214],
        [180, 214],
        [86, 236],
        [154, 236],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i / 5) * Math.PI * 2;
            return <ellipse key={i} cx={x + Math.cos(a) * 6} cy={y + Math.sin(a) * 6} rx="5" ry="3.4" fill="#FFFFFF" transform={`rotate(${(a * 180) / Math.PI} ${x + Math.cos(a) * 6} ${y + Math.sin(a) * 6})`} />;
          })}
          <circle cx={x} cy={y} r="2.6" fill="#E0C57A" />
        </g>
      ))}
    </Scene>
  );
}
