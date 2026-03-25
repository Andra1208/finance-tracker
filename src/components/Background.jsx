import { useApp } from '../contexts/AppContext'

// ─── Shape primitives ──────────────────────────────────────────────────────
// All shapes are centered at (0,0). Use transform translate/rotate/scale.

// Thin crescent moon — outer bulge faces left, concave opening faces right (☽-style)
const Moon = ({ x, y, sz = 1, rot = 0, fill, op = 1 }) => (
  <path
    transform={`translate(${x},${y}) rotate(${rot}) scale(${sz})`}
    d="M 6 -14 C -2 -14 -8 -8 -8 0 C -8 8 -2 14 6 14 C 3 10 1 5 1 0 C 1 -5 3 -10 6 -14 Z"
    fill={fill} opacity={op}
  />
)

// 4-point sparkle star (elongated diamond cross, like ✦)
const Sparkle = ({ x, y, sz = 1, rot = 0, fill, op = 1 }) => (
  <path
    transform={`translate(${x},${y}) rotate(${rot}) scale(${sz})`}
    d="M 0 -10 C 0.8 -2 2 -0.8 10 0 C 2 0.8 0.8 2 0 10 C -0.8 2 -2 0.8 -10 0 C -2 -0.8 -0.8 -2 0 -10 Z"
    fill={fill} opacity={op}
  />
)

// 5-point star (classic ★ shape), outer r=9, inner r=3.8
const Star = ({ x, y, sz = 1, rot = 0, fill, op = 1 }) => (
  <polygon
    transform={`translate(${x},${y}) rotate(${rot}) scale(${sz})`}
    points="0,-9 2.2,-3.1 8.6,-2.8 3.6,1.2 5.3,7.3 0,3.8 -5.3,7.3 -3.6,1.2 -8.6,-2.8 -2.2,-3.1"
    fill={fill} opacity={op}
  />
)

// Puffy cloud with 3 bumps and flat bottom
const Cloud = ({ x, y, sz = 1, rot = 0, fill, op = 1 }) => (
  <path
    transform={`translate(${x},${y}) rotate(${rot}) scale(${sz})`}
    d="M -24 6 Q -24 -4 -14 -4 Q -12 -14 0 -14 Q 8 -16 12 -8 Q 18 -12 22 -4 Q 28 -4 28 6 Q 28 12 20 12 L -20 12 Q -24 12 -24 6 Z"
    fill={fill} opacity={op}
  />
)

// Tiny mini-cloud
const MiniCloud = ({ x, y, sz = 1, rot = 0, fill, op = 1 }) => (
  <path
    transform={`translate(${x},${y}) rotate(${rot}) scale(${sz})`}
    d="M -13 3 Q -13 -3 -7 -3 Q -5 -8 1 -8 Q 6 -8 7 -4 Q 11 -5 12 -1 Q 15 -1 15 4 Q 15 8 10 8 L -10 8 Q -13 8 -13 3 Z"
    fill={fill} opacity={op}
  />
)

// Filled soft bubble/circle — use for larger dreamy orbs
const Bubble = ({ x, y, r = 20, fill, op = 1 }) => (
  <circle cx={x} cy={y} r={r} fill={fill} opacity={op} />
)

// Ring outline (empty circle) — like a halo or planet
const Ring = ({ x, y, r = 20, stroke, sw = 2, op = 1 }) => (
  <circle cx={x} cy={y} r={r} fill="none" stroke={stroke} strokeWidth={sw} opacity={op} />
)

// Tiny dot / sparkle point
const Dot = ({ x, y, r = 2.5, fill, op = 1 }) => (
  <circle cx={x} cy={y} r={r} fill={fill} opacity={op} />
)

// ─── Per-tab colour palettes ───────────────────────────────────────────────
const PALETTES = {
  overview: {
    light: ['#93c5fd', '#bfdbfe', '#60a5fa', '#dbeafe'],
    dark:  ['#60a5fa', '#93c5fd', '#3b82f6', '#bfdbfe'],
  },
  income: {
    light: ['#86efac', '#bbf7d0', '#4ade80', '#d1fae5'],
    dark:  ['#4ade80', '#86efac', '#22c55e', '#bbf7d0'],
  },
  bills: {
    light: ['#fcd34d', '#fde68a', '#fdba74', '#fef3c7'],
    dark:  ['#fbbf24', '#fcd34d', '#f59e0b', '#fde68a'],
  },
  expenses: {
    light: ['#f9a8d4', '#fbcfe8', '#fda4af', '#fce7f3'],
    dark:  ['#f472b6', '#f9a8d4', '#ec4899', '#fbcfe8'],
  },
  loans: {
    light: ['#c4b5fd', '#ddd6fe', '#d8b4fe', '#ede9fe'],
    dark:  ['#a78bfa', '#c4b5fd', '#8b5cf6', '#ddd6fe'],
  },
}

// ─── Background scenes ─────────────────────────────────────────────────────

function OverviewScene({ c, dm }) {
  const op = dm ? 0.22 : 0.16
  return (
    <g opacity={op}>
      {/* ── Crescent moons ── */}
      <Moon  x={115}  y={85}   sz={3.2}  rot={-28}  fill={c[0]} op={1.0} />
      <Moon  x={1335} y={155}  sz={2.1}  rot={22}   fill={c[1]} op={0.9} />
      <Moon  x={175}  y={775}  sz={1.9}  rot={-52}  fill={c[2]} op={0.85}/>
      <Moon  x={1105} y={705}  sz={1.5}  rot={16}   fill={c[0]} op={0.8} />
      <Moon  x={620}  y={450}  sz={1.1}  rot={-40}  fill={c[1]} op={0.6} />

      {/* ── 5-point stars ── */}
      <Star  x={985}  y={52}   sz={2.2}  rot={12}   fill={c[1]} op={1.0} />
      <Star  x={545}  y={185}  sz={1.5}  rot={-8}   fill={c[2]} op={0.9} />
      <Star  x={68}   y={445}  sz={1.7}  rot={6}    fill={c[0]} op={0.85}/>
      <Star  x={1395} y={480}  sz={1.2}  rot={22}   fill={c[1]} op={0.8} />
      <Star  x={685}  y={820}  sz={1.8}  rot={-14}  fill={c[2]} op={0.9} />
      <Star  x={820}  y={58}   sz={1.0}  rot={30}   fill={c[0]} op={0.7} />
      <Star  x={330}  y={620}  sz={0.9}  rot={-5}   fill={c[1]} op={0.65}/>

      {/* ── 4-point sparkles ── */}
      <Sparkle x={328}  y={98}   sz={1.1}  rot={0}    fill={c[0]} op={0.9} />
      <Sparkle x={860}  y={262}  sz={0.85} rot={28}   fill={c[1]} op={0.8} />
      <Sparkle x={1215} y={558}  sz={0.95} rot={-18}  fill={c[2]} op={0.85}/>
      <Sparkle x={398}  y={648}  sz={0.75} rot={12}   fill={c[0]} op={0.75}/>
      <Sparkle x={950}  y={728}  sz={1.1}  rot={0}    fill={c[1]} op={0.8} />
      <Sparkle x={740}  y={320}  sz={0.65} rot={45}   fill={c[2]} op={0.6} />

      {/* ── Clouds ── */}
      <Cloud x={490}  y={42}   sz={2.6}  rot={-3}   fill={c[0]} op={0.85}/>
      <Cloud x={1120} y={792}  sz={2.1}  rot={4}    fill={c[1]} op={0.8} />
      <MiniCloud x={48}  y={285}  sz={2.0}  rot={2}    fill={c[2]} op={0.75}/>
      <MiniCloud x={1290} y={420} sz={1.6}  rot={-2}   fill={c[0]} op={0.65}/>
      <MiniCloud x={660}  y={615} sz={1.4}  rot={1}    fill={c[1]} op={0.6} />

      {/* ── Bubbles & rings ── */}
      <Bubble x={755}  y={108}  r={40}   fill={c[0]} op={0.45}/>
      <Bubble x={288}  y={392}  r={27}   fill={c[1]} op={0.4} />
      <Bubble x={1315} y={358}  r={33}   fill={c[2]} op={0.4} />
      <Bubble x={598}  y={732}  r={22}   fill={c[0]} op={0.35}/>
      <Ring   x={480}  y={280}  r={28}   stroke={c[1]} sw={2.5} op={0.5}/>
      <Ring   x={1060} y={180}  r={18}   stroke={c[2]} sw={2}   op={0.45}/>
      <Ring   x={900}  y={680}  r={22}   stroke={c[0]} sw={2}   op={0.4} />

      {/* ── Dots ── */}
      <Dot x={218}  y={222}  r={3.5}  fill={c[1]} op={0.9} />
      <Dot x={708}  y={362}  r={2.5}  fill={c[0]} op={0.8} />
      <Dot x={1148} y={422}  r={4.0}  fill={c[2]} op={0.85}/>
      <Dot x={465}  y={592}  r={2.0}  fill={c[1]} op={0.75}/>
      <Dot x={868}  y={672}  r={3.0}  fill={c[0]} op={0.8} />
      <Dot x={1402} y={222}  r={2.0}  fill={c[2]} op={0.7} />
      <Dot x={138}  y={552}  r={2.5}  fill={c[0]} op={0.75}/>
      <Dot x={1250} y={310}  r={2.0}  fill={c[1]} op={0.65}/>
    </g>
  )
}

function IncomeScene({ c, dm }) {
  const op = dm ? 0.22 : 0.16
  return (
    <g opacity={op}>
      {/* ── Crescent moons ── */}
      <Moon  x={78}   y={118}  sz={2.9}  rot={-18}  fill={c[0]} op={1.0} />
      <Moon  x={1355} y={78}   sz={2.2}  rot={26}   fill={c[1]} op={0.9} />
      <Moon  x={238}  y={782}  sz={1.7}  rot={-44}  fill={c[2]} op={0.85}/>
      <Moon  x={1082} y={648}  sz={2.0}  rot={10}   fill={c[0]} op={0.8} />
      <Moon  x={702}  y={452}  sz={1.2}  rot={35}   fill={c[1]} op={0.6} />

      {/* ── 5-point stars ── */}
      <Star  x={1048} y={68}   sz={2.3}  rot={9}    fill={c[1]} op={1.0} />
      <Star  x={458}  y={162}  sz={1.4}  rot={-14}  fill={c[2]} op={0.9} />
      <Star  x={98}   y={502}  sz={1.6}  rot={7}    fill={c[0]} op={0.85}/>
      <Star  x={1402} y={398}  sz={1.1}  rot={24}   fill={c[2]} op={0.8} />
      <Star  x={748}  y={852}  sz={1.9}  rot={-18}  fill={c[1]} op={0.9} />
      <Star  x={378}  y={392}  sz={0.9}  rot={0}    fill={c[0]} op={0.7} />
      <Star  x={1180} y={512}  sz={0.85} rot={18}   fill={c[1]} op={0.65}/>

      {/* ── Sparkles ── */}
      <Sparkle x={278}  y={82}   sz={0.95} rot={14}   fill={c[1]} op={0.9} />
      <Sparkle x={918}  y={298}  sz={0.8}  rot={-28}  fill={c[0]} op={0.8} />
      <Sparkle x={1282} y={498}  sz={1.0}  rot={20}   fill={c[2]} op={0.85}/>
      <Sparkle x={498}  y={698}  sz={0.85} rot={0}    fill={c[1]} op={0.75}/>
      <Sparkle x={1098} y={798}  sz={0.7}  rot={-8}   fill={c[0]} op={0.7} />
      <Sparkle x={568}  y={348}  sz={0.6}  rot={35}   fill={c[2]} op={0.6} />

      {/* ── Clouds ── */}
      <Cloud    x={598}  y={52}   sz={2.4}  rot={3}    fill={c[0]} op={0.85}/>
      <Cloud    x={1198} y={762}  sz={1.9}  rot={-4}   fill={c[2]} op={0.8} />
      <MiniCloud x={75}  y={702}  sz={1.9}  rot={2}    fill={c[1]} op={0.75}/>
      <MiniCloud x={1330} y={248} sz={1.5}  rot={-3}   fill={c[0]} op={0.65}/>
      <MiniCloud x={748}  y={598} sz={1.3}  rot={0}    fill={c[2]} op={0.6} />

      {/* ── Bubbles & rings ── */}
      <Bubble x={838}  y={128}  r={42}   fill={c[1]} op={0.45}/>
      <Bubble x={178}  y={348}  r={29}   fill={c[0]} op={0.4} />
      <Bubble x={1382} y={268}  r={36}   fill={c[2]} op={0.4} />
      <Bubble x={548}  y={782}  r={24}   fill={c[1]} op={0.35}/>
      <Ring   x={388}  y={258}  r={30}   stroke={c[2]} sw={2.5} op={0.5}/>
      <Ring   x={1028} y={162}  r={19}   stroke={c[0]} sw={2}   op={0.45}/>
      <Ring   x={828}  y={658}  r={24}   stroke={c[1]} sw={2}   op={0.4} />

      {/* ── Dots ── */}
      <Dot x={338}  y={238}  r={3.0}  fill={c[0]} op={0.9} />
      <Dot x={778}  y={378}  r={2.0}  fill={c[2]} op={0.8} />
      <Dot x={1198} y={458}  r={4.0}  fill={c[1]} op={0.85}/>
      <Dot x={418}  y={548}  r={2.5}  fill={c[0]} op={0.75}/>
      <Dot x={1048} y={698}  r={3.0}  fill={c[2]} op={0.8} />
      <Dot x={648}  y={238}  r={2.0}  fill={c[1]} op={0.7} />
      <Dot x={98}   y={618}  r={2.5}  fill={c[0]} op={0.75}/>
      <Dot x={1300} y={568}  r={2.0}  fill={c[2]} op={0.65}/>
    </g>
  )
}

function BillsScene({ c, dm }) {
  const op = dm ? 0.22 : 0.16
  return (
    <g opacity={op}>
      {/* ── Crescent moons ── */}
      <Moon  x={98}   y={98}   sz={2.7}  rot={-24}  fill={c[0]} op={1.0} />
      <Moon  x={1372} y={142}  sz={2.0}  rot={18}   fill={c[1]} op={0.9} />
      <Moon  x={158}  y={802}  sz={1.8}  rot={-54}  fill={c[2]} op={0.85}/>
      <Moon  x={1148} y={722}  sz={1.5}  rot={12}   fill={c[0]} op={0.8} />
      <Moon  x={648}  y={482}  sz={1.3}  rot={-32}  fill={c[1]} op={0.65}/>

      {/* ── 5-point stars ── */}
      <Star  x={1002} y={48}   sz={2.1}  rot={19}   fill={c[2]} op={1.0} />
      <Star  x={478}  y={198}  sz={1.5}  rot={-4}   fill={c[0]} op={0.9} />
      <Star  x={58}   y={422}  sz={1.5}  rot={11}   fill={c[1]} op={0.85}/>
      <Star  x={1412} y={448}  sz={1.1}  rot={-24}  fill={c[0]} op={0.8} />
      <Star  x={728}  y={822}  sz={1.7}  rot={9}    fill={c[2]} op={0.9} />
      <Star  x={338}  y={322}  sz={0.85} rot={34}   fill={c[1]} op={0.7} />
      <Star  x={968}  y={558}  sz={0.9}  rot={-12}  fill={c[0]} op={0.65}/>

      {/* ── Sparkles ── */}
      <Sparkle x={302}  y={92}   sz={0.9}  rot={0}    fill={c[0]} op={0.9} />
      <Sparkle x={878}  y={278}  sz={0.8}  rot={44}   fill={c[1]} op={0.8} />
      <Sparkle x={1248} y={542}  sz={0.9}  rot={-14}  fill={c[2]} op={0.85}/>
      <Sparkle x={438}  y={672}  sz={0.7}  rot={20}   fill={c[0]} op={0.75}/>
      <Sparkle x={1018} y={762}  sz={1.0}  rot={4}    fill={c[1]} op={0.8} />
      <Sparkle x={812}  y={398}  sz={0.65} rot={-40}  fill={c[2]} op={0.6} />

      {/* ── Clouds ── */}
      <Cloud    x={538}  y={38}   sz={2.5}  rot={-2}   fill={c[1]} op={0.85}/>
      <Cloud    x={1078} y={812}  sz={2.0}  rot={4}    fill={c[0]} op={0.8} />
      <MiniCloud x={58}  y={582}  sz={2.0}  rot={-1}   fill={c[2]} op={0.75}/>
      <MiniCloud x={1358} y={338} sz={1.5}  rot={2}    fill={c[1]} op={0.65}/>
      <MiniCloud x={718}  y={648} sz={1.3}  rot={0}    fill={c[0]} op={0.6} />

      {/* ── Bubbles & rings ── */}
      <Bubble x={798}  y={118}  r={37}   fill={c[2]} op={0.45}/>
      <Bubble x={268}  y={418}  r={25}   fill={c[0]} op={0.4} />
      <Bubble x={1338} y={318}  r={31}   fill={c[1]} op={0.4} />
      <Bubble x={578}  y={768}  r={21}   fill={c[2]} op={0.35}/>
      <Ring   x={418}  y={288}  r={29}   stroke={c[0]} sw={2.5} op={0.5}/>
      <Ring   x={1068} y={172}  r={20}   stroke={c[1]} sw={2}   op={0.45}/>
      <Ring   x={868}  y={668}  r={23}   stroke={c[2]} sw={2}   op={0.4} />

      {/* ── Dots ── */}
      <Dot x={198}  y={202}  r={3.0}  fill={c[1]} op={0.9} />
      <Dot x={728}  y={342}  r={2.5}  fill={c[0]} op={0.8} />
      <Dot x={1158} y={408}  r={3.5}  fill={c[2]} op={0.85}/>
      <Dot x={488}  y={558}  r={2.0}  fill={c[1]} op={0.75}/>
      <Dot x={898}  y={688}  r={3.0}  fill={c[0]} op={0.8} />
      <Dot x={1428} y={178}  r={2.0}  fill={c[2]} op={0.7} />
      <Dot x={118}  y={672}  r={2.5}  fill={c[1]} op={0.75}/>
      <Dot x={568}  y={478}  r={2.0}  fill={c[0]} op={0.65}/>
    </g>
  )
}

function ExpensesScene({ c, dm }) {
  const op = dm ? 0.22 : 0.16
  return (
    <g opacity={op}>
      {/* ── Crescent moons ── */}
      <Moon  x={88}   y={88}   sz={2.8}  rot={-34}  fill={c[0]} op={1.0} />
      <Moon  x={1342} y={198}  sz={2.2}  rot={14}   fill={c[1]} op={0.9} />
      <Moon  x={198}  y={822}  sz={1.6}  rot={-58}  fill={c[2]} op={0.85}/>
      <Moon  x={1118} y={658}  sz={1.8}  rot={20}   fill={c[0]} op={0.8} />
      <Moon  x={678}  y={432}  sz={1.1}  rot={42}   fill={c[1]} op={0.6} />

      {/* ── 5-point stars ── */}
      <Star  x={962}  y={44}   sz={1.9}  rot={-9}   fill={c[2]} op={1.0} />
      <Star  x={508}  y={168}  sz={1.3}  rot={19}   fill={c[0]} op={0.9} />
      <Star  x={48}   y={458}  sz={1.6}  rot={-4}   fill={c[1]} op={0.85}/>
      <Star  x={1418} y={408}  sz={1.2}  rot={28}   fill={c[2]} op={0.8} />
      <Star  x={708}  y={842}  sz={2.0}  rot={-18}  fill={c[0]} op={0.9} />
      <Star  x={358}  y={348}  sz={0.9}  rot={14}   fill={c[1]} op={0.7} />
      <Star  x={1158} y={488}  sz={0.85} rot={-20}  fill={c[0]} op={0.65}/>

      {/* ── Sparkles ── */}
      <Sparkle x={308}  y={108}  sz={0.85} rot={-8}   fill={c[1]} op={0.9} />
      <Sparkle x={898}  y={268}  sz={0.9}  rot={24}   fill={c[0]} op={0.8} />
      <Sparkle x={1228} y={518}  sz={0.75} rot={-24}  fill={c[2]} op={0.85}/>
      <Sparkle x={418}  y={678}  sz={0.65} rot={4}    fill={c[1]} op={0.75}/>
      <Sparkle x={978}  y={748}  sz={0.85} rot={-14}  fill={c[0]} op={0.8} />
      <Sparkle x={758}  y={278}  sz={0.6}  rot={50}   fill={c[2]} op={0.6} />

      {/* ── Clouds ── */}
      <Cloud    x={518}  y={48}   sz={2.3}  rot={4}    fill={c[0]} op={0.85}/>
      <Cloud    x={1148} y={798}  sz={1.8}  rot={-3}   fill={c[1]} op={0.8} />
      <MiniCloud x={28}  y={348}  sz={2.0}  rot={1}    fill={c[2]} op={0.75}/>
      <MiniCloud x={1318} y={468} sz={1.5}  rot={-2}   fill={c[0]} op={0.65}/>
      <MiniCloud x={728}  y={578} sz={1.4}  rot={0}    fill={c[1]} op={0.6} />

      {/* ── Bubbles & rings ── */}
      <Bubble x={778}  y={138}  r={43}   fill={c[1]} op={0.45}/>
      <Bubble x={308}  y={378}  r={28}   fill={c[2]} op={0.4} />
      <Bubble x={1358} y={338}  r={34}   fill={c[0]} op={0.4} />
      <Bubble x={618}  y={758}  r={24}   fill={c[1]} op={0.35}/>
      <Ring   x={458}  y={268}  r={31}   stroke={c[2]} sw={2.5} op={0.5}/>
      <Ring   x={1038} y={188}  r={18}   stroke={c[0]} sw={2}   op={0.45}/>
      <Ring   x={848}  y={648}  r={25}   stroke={c[1]} sw={2}   op={0.4} />

      {/* ── Dots ── */}
      <Dot x={238}  y={208}  r={3.5}  fill={c[0]} op={0.9} />
      <Dot x={718}  y={368}  r={2.0}  fill={c[2]} op={0.8} />
      <Dot x={1138} y={438}  r={3.0}  fill={c[1]} op={0.85}/>
      <Dot x={458}  y={598}  r={2.5}  fill={c[0]} op={0.75}/>
      <Dot x={888}  y={678}  r={3.5}  fill={c[2]} op={0.8} />
      <Dot x={1408} y={258}  r={2.0}  fill={c[0]} op={0.7} />
      <Dot x={148}  y={588}  r={2.0}  fill={c[1]} op={0.75}/>
      <Dot x={528}  y={428}  r={2.5}  fill={c[2]} op={0.65}/>
    </g>
  )
}

function LoansScene({ c, dm }) {
  const op = dm ? 0.22 : 0.16
  return (
    <g opacity={op}>
      {/* ── Crescent moons — extra moons for lavender dreamy feel ── */}
      <Moon  x={108}  y={68}   sz={3.0}  rot={-26}  fill={c[0]} op={1.0} />
      <Moon  x={1362} y={168}  sz={2.1}  rot={22}   fill={c[1]} op={0.9} />
      <Moon  x={168}  y={792}  sz={1.7}  rot={-46}  fill={c[0]} op={0.85}/>
      <Moon  x={1088} y={712}  sz={1.9}  rot={13}   fill={c[2]} op={0.8} />
      <Moon  x={718}  y={458}  sz={1.2}  rot={38}   fill={c[1]} op={0.65}/>
      <Moon  x={498}  y={298}  sz={1.4}  rot={-58}  fill={c[2]} op={0.7} />

      {/* ── 5-point stars — more stars for a magical night sky feel ── */}
      <Star  x={1018} y={58}   sz={2.2}  rot={11}   fill={c[2]} op={1.0} />
      <Star  x={468}  y={178}  sz={1.5}  rot={-16}  fill={c[0]} op={0.9} />
      <Star  x={62}   y={428}  sz={1.7}  rot={5}    fill={c[1]} op={0.85}/>
      <Star  x={1398} y={468}  sz={1.2}  rot={21}   fill={c[0]} op={0.8} />
      <Star  x={758}  y={832}  sz={1.8}  rot={-11}  fill={c[2]} op={0.9} />
      <Star  x={348}  y={358}  sz={1.0}  rot={28}   fill={c[1]} op={0.7} />
      <Star  x={928}  y={548}  sz={0.85} rot={-4}   fill={c[0]} op={0.65}/>
      <Star  x={1228} y={298}  sz={0.9}  rot={15}   fill={c[2]} op={0.6} />

      {/* ── Sparkles ── */}
      <Sparkle x={288}  y={92}   sz={0.95} rot={4}    fill={c[0]} op={0.9} />
      <Sparkle x={868}  y={288}  sz={0.85} rot={-34}  fill={c[2]} op={0.8} />
      <Sparkle x={1238} y={528}  sz={1.0}  rot={14}   fill={c[1]} op={0.85}/>
      <Sparkle x={428}  y={658}  sz={0.7}  rot={-4}   fill={c[0]} op={0.75}/>
      <Sparkle x={1058} y={778}  sz={0.9}  rot={9}    fill={c[2]} op={0.8} />
      <Sparkle x={648}  y={218}  sz={0.65} rot={-22}  fill={c[1]} op={0.6} />

      {/* ── Clouds ── */}
      <Cloud    x={568}  y={40}   sz={2.7}  rot={-2}   fill={c[1]} op={0.85}/>
      <Cloud    x={1158} y={778}  sz={2.1}  rot={5}    fill={c[0]} op={0.8} />
      <MiniCloud x={52}  y={258}  sz={2.0}  rot={1}    fill={c[2]} op={0.75}/>
      <MiniCloud x={1348} y={528} sz={1.6}  rot={-2}   fill={c[1]} op={0.65}/>
      <MiniCloud x={738}  y={628} sz={1.4}  rot={0}    fill={c[0]} op={0.6} />

      {/* ── Bubbles & rings ── */}
      <Bubble x={828}  y={122}  r={39}   fill={c[0]} op={0.45}/>
      <Bubble x={258}  y={398}  r={31}   fill={c[1]} op={0.4} />
      <Bubble x={1328} y={348}  r={29}   fill={c[2]} op={0.4} />
      <Bubble x={638}  y={748}  r={27}   fill={c[0]} op={0.35}/>
      <Bubble x={1078} y={228}  r={19}   fill={c[1]} op={0.3} />
      <Ring   x={448}  y={278}  r={32}   stroke={c[1]} sw={2.5} op={0.5}/>
      <Ring   x={1048} y={168}  r={21}   stroke={c[0]} sw={2}   op={0.45}/>
      <Ring   x={858}  y={658}  r={26}   stroke={c[2]} sw={2}   op={0.4} />
      <Ring   x={228}  y={568}  r={16}   stroke={c[1]} sw={1.5} op={0.4} />

      {/* ── Dots ── */}
      <Dot x={208}  y={228}  r={3.0}  fill={c[2]} op={0.9} />
      <Dot x={748}  y={352}  r={2.5}  fill={c[0]} op={0.8} />
      <Dot x={1168} y={428}  r={4.0}  fill={c[1]} op={0.85}/>
      <Dot x={478}  y={578}  r={2.0}  fill={c[2]} op={0.75}/>
      <Dot x={878}  y={658}  r={3.5}  fill={c[0]} op={0.8} />
      <Dot x={1418} y={198}  r={2.5}  fill={c[1]} op={0.7} />
      <Dot x={128}  y={638}  r={2.0}  fill={c[2]} op={0.75}/>
      <Dot x={398}  y={488}  r={2.0}  fill={c[0]} op={0.65}/>
      <Dot x={1288} y={668}  r={2.5}  fill={c[1]} op={0.6} />
    </g>
  )
}

// ─── Main export ───────────────────────────────────────────────────────────

export default function Background({ tab = 'overview' }) {
  const { darkMode } = useApp()
  const dm = darkMode

  const palette = PALETTES[tab] ?? PALETTES.overview
  const c = dm ? palette.dark : palette.light

  const scenes = {
    overview: <OverviewScene c={c} dm={dm} />,
    income:   <IncomeScene   c={c} dm={dm} />,
    bills:    <BillsScene    c={c} dm={dm} />,
    expenses: <ExpensesScene c={c} dm={dm} />,
    loans:    <LoansScene    c={c} dm={dm} />,
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 900"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {scenes[tab] ?? scenes.overview}
      </svg>
    </div>
  )
}
