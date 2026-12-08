import React from 'react';

// Nil Manel (blue water lily) artwork, drawn as SVG.
// Style: spiky blue-violet petals, yellow-orange centre, glossy round green leaves, slim striped buds on olive vines.

const n = (x) => +x.toFixed(1);

/** Shared gradients. Render once near the top of the app. */
export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gPetD" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#3a2a92" /><stop offset=".3" stopColor="#5646bd" /><stop offset=".72" stopColor="#7468d8" /><stop offset="1" stopColor="#5b49c9" /></linearGradient>
        <linearGradient id="gPetM" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4a3aa6" /><stop offset=".3" stopColor="#6a5cd4" /><stop offset=".72" stopColor="#8c82ea" /><stop offset="1" stopColor="#7366dc" /></linearGradient>
        <linearGradient id="gPetL" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#5a4ab8" /><stop offset=".3" stopColor="#8478e4" /><stop offset=".72" stopColor="#aaa2f3" /><stop offset="1" stopColor="#8f84ea" /></linearGradient>
        <linearGradient id="gSep" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#4d6b3a" /><stop offset=".5" stopColor="#4a3f8f" /><stop offset="1" stopColor="#33297a" /></linearGradient>
        <radialGradient id="gCen"><stop offset="0" stopColor="#fff3a0" /><stop offset=".55" stopColor="#fbd23a" /><stop offset="1" stopColor="#f0a21e" /></radialGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8cc455" /><stop offset="1" stopColor="#2f7d34" /></linearGradient>
        <linearGradient id="gBud" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#8a9a3c" /><stop offset=".4" stopColor="#6d63b8" /><stop offset="1" stopColor="#4a37a3" /></linearGradient>
      </defs>
    </svg>
  );
}

/** Pointed, spiky petal. Points up from (0,0); rotate it around the centre. */
function Petal({ L, w = 0.17, rot, g }) {
  const W = L * w;
  const d = `M0 0C${n(W * 0.9)} ${n(-L * 0.18)} ${n(W)} ${n(-L * 0.55)} ${n(W * 0.35)} ${n(-L * 0.88)}L0 ${n(-L)}L${n(-W * 0.35)} ${n(-L * 0.88)}C${n(-W)} ${n(-L * 0.55)} ${n(-W * 0.9)} ${n(-L * 0.18)} 0 0Z`;
  return (
    <g transform={`rotate(${n(rot)})`}>
      <path d={d} fill={`url(#${g})`} stroke="#2e2088" strokeOpacity=".28" strokeWidth=".6" />
      <path d={`M0 ${n(-L * 0.1)}L0 ${n(-L * 0.84)}`} stroke="#2a1d80" strokeOpacity=".3" strokeWidth=".7" fill="none" />
      <path d={`M${n(W * 0.28)} ${n(-L * 0.3)}L${n(W * 0.12)} ${n(-L * 0.8)}`} stroke="#fff" strokeOpacity=".16" strokeWidth=".7" fill="none" />
    </g>
  );
}

const RINGS = [
  [14, 1, 'gPetD', 0],
  [12, 0.84, 'gPetM', 7],
  [10, 0.66, 'gPetM', 0],
  [9, 0.5, 'gPetL', 10],
];

/** Blue water lily seen from above. squash < 1 tilts it towards the viewer (3/4 view). */
export function TopLotus({ cx = 0, cy = 0, r, rot = 0, squash = 1 }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${squash}) rotate(${rot})`}>
      {Array.from({ length: 6 }, (_, i) => (
        <Petal key={`s${i}`} L={r * 1.05} w={0.12} rot={i * 60 + 18} g="gSep" />
      ))}
      {RINGS.map(([count, sc, g, off], ri) =>
        Array.from({ length: count }, (_, i) => (
          <Petal key={`${ri}-${i}`} L={r * sc} rot={off + (i * 360) / count} g={g} />
        ))
      )}
      <circle r={n(r * 0.27)} fill="url(#gCen)" />
      {Array.from({ length: 36 }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / 36})`}>
          <line x1="0" y1={n(-r * 0.1)} x2="0" y2={n(-r * 0.25)} stroke="#e4961a" strokeWidth={n(Math.max(0.4, r * 0.012))} strokeLinecap="round" />
          <circle cy={n(-r * 0.25)} r={n(Math.max(0.5, r * 0.014))} fill="#c77a12" />
        </g>
      ))}
      <circle r={n(r * 0.11)} fill="none" stroke="#7a4fb0" strokeWidth={n(Math.max(0.5, r * 0.02))} strokeOpacity=".8" />
      <circle r={n(r * 0.06)} fill="#5b3a9e" />
    </g>
  );
}

/** Glossy round leaf. Its stalk is at (0,0) and it points up before rotation. */
export function Leaf({ cx, cy, r, rot = 0 }) {
  const d = `M0 0C${n(-r * 0.9)} ${n(-r * 0.1)} ${n(-r * 1.05)} ${n(-r * 1.1)} 0 ${n(-r * 1.25)}C${n(r * 1.05)} ${n(-r * 1.1)} ${n(r * 0.9)} ${n(-r * 0.1)} 0 0Z`;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <path d={d} fill="url(#gLeaf)" stroke="#2c6a30" strokeOpacity=".5" strokeWidth="1" />
      <g stroke="#d6efa8" strokeOpacity=".5" strokeWidth=".9" fill="none" strokeLinecap="round">
        <path d={`M0 0L0 ${n(-r * 1.12)}`} />
        {[0.3, 0.55, 0.8].map((t) => (
          <g key={t}>
            <path d={`M0 ${n(-r * t)}L${n(r * 0.5)} ${n(-r * (t + 0.22))}`} />
            <path d={`M0 ${n(-r * t)}L${n(-r * 0.5)} ${n(-r * (t + 0.22))}`} />
          </g>
        ))}
      </g>
    </g>
  );
}

/** Slim striped bud. Base at (x,y); rot 0 = pointing up, 180 = pointing down. */
export function Bud({ x, y, s, rot = 0 }) {
  const w = s * 0.24;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0C${n(w)} ${n(-s * 0.25)} ${n(w * 1.05)} ${n(-s * 0.7)} 0 ${n(-s)}C${n(-w * 1.05)} ${n(-s * 0.7)} ${n(-w)} ${n(-s * 0.25)} 0 0Z`} fill="url(#gBud)" stroke="#2e2088" strokeOpacity=".35" strokeWidth=".7" />
      <g fill="none" stroke="#2a1d80" strokeOpacity=".4" strokeWidth=".8">
        <path d={`M${n(w * 0.3)} ${n(-s * 0.3)}C${n(w * 0.7)} ${n(-s * 0.55)} ${n(w * 0.5)} ${n(-s * 0.8)} 0 ${n(-s * 0.97)}`} />
        <path d={`M${n(-w * 0.3)} ${n(-s * 0.3)}C${n(-w * 0.7)} ${n(-s * 0.55)} ${n(-w * 0.5)} ${n(-s * 0.8)} 0 ${n(-s * 0.97)}`} />
      </g>
    </g>
  );
}

/** Round lily pad with a notch, used under the centre flowers. */
export function Pad({ cx, cy, r, rot, sy = 0.45 }) {
  const a = (14 * Math.PI) / 180;
  const x1 = n(r * Math.cos(a));
  const y1 = n(r * Math.sin(a));
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(1 ${sy})`}>
      <path d={`M0 0L${x1} ${y1}A${r} ${r} 0 1 1 ${x1} ${-y1}Z`} fill="url(#gLeaf)" stroke="#2c6a30" strokeOpacity=".5" strokeWidth="1.2" />
      <g stroke="#d6efa8" strokeOpacity=".4" strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => {
          const t = a + (2 * Math.PI - 2 * a) * (i / 10);
          return <line key={i} x1="0" y1="0" x2={n(r * 0.95 * Math.cos(t))} y2={n(r * 0.95 * Math.sin(t))} />;
        })}
      </g>
    </g>
  );
}

const Vine = ({ d, w = 3 }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke="#7c6d34" strokeWidth={w} />
    <path d={d} stroke="#c0b266" strokeOpacity=".55" strokeWidth={n(w * 0.35)} />
  </g>
);

/** Top-left border: one large lily with budded vines running along the top and left edges.
 *  The bottom-right border is this same art rotated 180deg by CSS. */
export function CornerArt() {
  return (
    <svg viewBox="0 0 460 460" aria-hidden="true">
      {/* vines */}
      <Vine d="M175 108C230 84 270 114 320 94S410 64 452 78" w={3.4} />
      <Vine d="M104 178C128 232 88 264 110 324S98 402 114 454" w={3.4} />
      <Vine d="M252 100C254 86 258 76 262 68" w={2.4} />
      <Vine d="M322 93C328 110 336 122 344 132" w={2.4} />
      <Vine d="M352 84C362 68 372 60 384 54" w={2.4} />
      <Vine d="M414 70C424 66 432 66 440 70" w={2.2} />
      <Vine d="M108 232C96 238 84 242 72 246" w={2.4} />
      <Vine d="M108 296C122 290 134 288 148 290" w={2.4} />
      <Vine d="M104 352C92 354 80 360 70 368" w={2.2} />
      {/* leaves behind the flower */}
      <Leaf cx={196} cy={96} r={40} rot={55} />
      <Leaf cx={106} cy={186} r={38} rot={165} />
      {/* leaves on the vines */}
      <Leaf cx={300} cy={102} r={26} rot={-40} />
      <Leaf cx={384} cy={54} r={24} rot={40} />
      <Leaf cx={72} cy={248} r={26} rot={-100} />
      <Leaf cx={148} cy={292} r={26} rot={95} />
      <Leaf cx={72} cy={370} r={22} rot={-120} />
      <Leaf cx={110} cy={400} r={20} rot={110} />
      {/* buds */}
      <Bud x={262} y={70} s={46} rot={8} />
      <Bud x={344} y={134} s={42} rot={150} />
      <Bud x={440} y={72} s={36} rot={92} />
      <Bud x={110} y={240} s={40} rot={168} />
      <Bud x={116} y={328} s={44} rot={178} />
      <Bud x={114} y={452} s={30} rot={180} />
      {/* the lily */}
      <TopLotus cx={122} cy={122} r={104} rot={-8} />
    </svg>
  );
}

/** Two Nil Manel blooms with leaves and buds, shown in the middle of the page. */
export function CenterArt() {
  return (
    <svg viewBox="0 0 800 640" aria-hidden="true">
      <Pad cx={170} cy={520} r={124} rot={-8} sy={0.4} />
      <Pad cx={640} cy={528} r={128} rot={188} sy={0.4} />
      <Pad cx={410} cy={590} r={110} rot={0} sy={0.34} />
      <Vine d="M400 600C380 520 330 430 266 372" w={5} />
      <Vine d="M400 600C420 520 500 450 566 400" w={5} />
      <Vine d="M400 600C400 480 402 380 398 312" w={4} />
      <Vine d="M400 600C330 540 200 500 150 430" w={3.4} />
      <Vine d="M400 600C470 540 600 500 652 436" w={3.4} />
      <Bud x={398} y={314} s={74} rot={0} />
      <Bud x={150} y={432} s={54} rot={-28} />
      <Bud x={652} y={438} s={54} rot={28} />
      <Leaf cx={300} cy={470} r={46} rot={-70} />
      <Leaf cx={520} cy={480} r={46} rot={70} />
      <TopLotus cx={258} cy={300} r={188} rot={-10} squash={0.8} />
      <TopLotus cx={566} cy={328} r={176} rot={12} squash={0.8} />
    </svg>
  );
}

/** Small lotus used as an emblem or divider icon. */
export function LotusIcon({ className, size }) {
  return (
    <svg className={className} width={size} height={size} viewBox="-14 -14 28 28" aria-hidden="true">
      <TopLotus r={12} />
    </svg>
  );
}

export function SealIcon() {
  return (
    <svg viewBox="-14 -14 28 28" aria-hidden="true">
      <g transform="scale(.95)">
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 0C3 -4 3 -9 0 -12C-3 -9 -3 -4 0 0Z" fill="#fff" fillOpacity=".92" />
          </g>
        ))}
        <circle r="2.6" fill="#f6c944" />
      </g>
    </svg>
  );
}
