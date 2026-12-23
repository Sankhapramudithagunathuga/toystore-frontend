import { memo, useId } from "react";
import { FINISHES } from "../lib/finishes";

const DARK = "#20262d";
const shine = { fill: "none", stroke: "#fff", strokeLinecap: "round", opacity: 0.65 };

function Wheel({ x, y, r, p }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={DARK} />
      <circle cx={x} cy={y} r={r * 0.66} fill={p.steel} />
      <circle cx={x} cy={y} r={r * 0.24} fill={p.body} />
    </>
  );
}

function WindKey({ x, y, p }) {
  return (
    <g fill={p.brass}>
      <rect x={x - 16} y={y - 3} width="18" height="6" />
      <path fillRule="evenodd" d={`M${x - 16} ${y}c-6-20-26-18-26-6 0 5 3 6 3 6s-3 1-3 6c0 12 20 14 26-6zM${x - 30} ${y - 9}a5 5 0 1 0 .1 0zM${x - 30} ${y + 1}a5 5 0 1 0 .1 0z`} />
    </g>
  );
}

const TOYS = {
  robot: (p) => (
    <>
      <rect x="117" y="14" width="6" height="22" fill={p.steel} />
      <circle cx="120" cy="13" r="7" fill={p.brass} />
      <rect x="58" y="88" width="20" height="54" rx="9" fill={p.steel} />
      <rect x="162" y="88" width="20" height="54" rx="9" fill={p.steel} />
      <circle cx="68" cy="146" r="11" fill={p.body} />
      <circle cx="172" cy="146" r="11" fill={p.body} />
      <rect x="92" y="148" width="22" height="30" fill={p.steel} />
      <rect x="126" y="148" width="22" height="30" fill={p.steel} />
      <path d="M80 190v-6q0-12 14-12h20v18zM126 190v-18h20q14 0 14 12v6z" fill={p.body} />
      <rect x="86" y="34" width="68" height="44" rx="9" fill={p.body} />
      <rect x="94" y="44" width="52" height="19" rx="9.5" fill={DARK} />
      <circle cx="108" cy="53.500" r="6" fill={p.brass} />
      <circle cx="132" cy="53.500" r="6" fill={p.brass} />
      <rect x="106" y="76" width="28" height="9" fill={p.steel} />
      <rect x="78" y="83" width="84" height="68" rx="9" fill={p.body} />
      <circle cx="106" cy="113" r="16" fill={p.steel} />
      <circle cx="106" cy="113" r="11" fill="#f7f8f9" />
      <path d="M106 113l6-7" stroke={DARK} strokeWidth="2.500" strokeLinecap="round" />
      <g fill={p.brass}><circle cx="141" cy="102" r="5.500" /><circle cx="141" cy="117" r="5.500" /></g>
      <rect x="92" y="136" width="56" height="6" rx="3" fill={DARK} opacity=".5" />
      <path d="M94 39.500h40M86 88.500h52" strokeWidth="2.500" {...shine} />
    </>
  ),
  rocket: (p) => (
    <>
      <path d="M94 118q-34 18-36 72l12-2q8-22 32-26zM146 118q34 18 36 72l-12-2q-8-22-32-26z" fill={p.across} />
      <path d="M106 164h28l7 18H99z" fill={p.steelAcross} />
      <path d="M120 10c32 34 38 84 26 156H94C82 94 88 44 120 10z" fill={p.across} />
      <path d="M120 10c13 14 22 31 27 50H93c5-19 14-36 27-50z" fill={p.steelAcross} />
      <rect x="92.500" y="57" width="55" height="5" fill={DARK} opacity=".5" />
      <circle cx="120" cy="91" r="18" fill={p.brass} />
      <circle cx="120" cy="91" r="12.500" fill={DARK} />
      <path d="M112 88q3-6 9-6" strokeWidth="2.500" {...shine} />
      <path d="M92 142h56l-1.500 9h-53z" fill={p.steelAcross} />
      <path d="M116 122h8l2 68h-12z" fill={p.across} />
    </>
  ),
  racer: (p) => (
    <>
      <path d="M24 146c0-26 40-38 86-42l12-16h26l10 18c30 3 54 14 60 40l-4 12H28z" fill={p.body} />
      <path d="M118 104l9-12h17l6 12z" fill={DARK} />
      <path d="M124 88l-5-16h8l7 16z" fill={p.steel} />
      <circle cx="140" cy="87" r="12" fill={p.steel} />
      <path d="M133 85h17v6h-17z" fill={DARK} />
      <path d="M168 108l30-16 8 5-16 18z" fill={p.body} />
      <g stroke={DARK} strokeWidth="3" opacity=".55" strokeLinecap="round"><path d="M62 124l-5 10M73 121l-5 11M84 119l-5 11" /></g>
      <path d="M100 151h88" stroke={p.steel} strokeWidth="7" strokeLinecap="round" />
      <circle cx="112" cy="130" r="13" fill="#f7f8f9" />
      <text x="112" y="136" textAnchor="middle" fontSize="17" fontWeight="800" fill={DARK} fontFamily="inherit">9</text>
      <path d="M40 130q22-16 62-20" strokeWidth="3" {...shine} />
      <Wheel x={64} y={158} r={25} p={p} />
      <Wheel x={182} y={158} r={25} p={p} />
    </>
  ),
  engine: (p) => (
    <>
      <path d="M58 40h16l5 34H53z" fill={p.steelAcross} />
      <rect x="50" y="33" width="32" height="10" rx="3" fill={p.brass} />
      <path d="M100 76q0-20 15-20t15 20z" fill={p.brass} />
      <rect x="34" y="72" width="116" height="62" rx="12" fill={p.body} />
      <rect x="28" y="76" width="15" height="54" rx="6" fill={p.steel} />
      <g fill={p.brass}><rect x="88" y="72" width="6" height="62" /><rect x="132" y="72" width="6" height="62" /></g>
      <rect x="146" y="50" width="62" height="92" fill={p.body} />
      <rect x="138" y="38" width="78" height="14" rx="6" fill={p.steel} />
      <rect x="158" y="64" width="38" height="31" rx="4" fill={DARK} />
      <path d="M164 88l14-18" strokeWidth="3" {...shine} />
      <rect x="28" y="134" width="186" height="14" fill={p.steel} />
      <path d="M14 172l20-28h12v28z" fill={p.body} />
      <Wheel x={70} y={164} r={21} p={p} />
      <Wheel x={122} y={164} r={21} p={p} />
      <Wheel x={180} y={158} r={27} p={p} />
      <path d="M70 168l52 0 58 0" stroke={p.brass} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 80h32" strokeWidth="3" {...shine} />
    </>
  ),
  top: (p) => (
    <>
      <rect x="116" y="22" width="8" height="54" fill={p.steelAcross} />
      <rect x="96" y="12" width="48" height="16" rx="8" fill={p.across} />
      <path d="M112 170h16l-8 22z" fill={p.steelAcross} />
      <path d="M36 112c8 40 48 62 84 62s76-22 84-62z" fill={p.across} />
      <path d="M36 112c6-32 48-46 84-46s78 14 84 46z" fill={p.across} />
      <path d="M58 86c20-14 42-20 62-20s42 6 62 20z" fill={p.steelAcross} />
      <rect x="28" y="105" width="184" height="15" rx="7.500" fill={p.steelAcross} />
      <path d="M48 134h144q-7 12-17 20H65q-10-8-17-20z" fill={p.brass} />
      <g fill={DARK} opacity=".6"><circle cx="84" cy="144" r="4" /><circle cx="108" cy="144" r="4" /><circle cx="132" cy="144" r="4" /><circle cx="156" cy="144" r="4" /></g>
      <path d="M62 98q18-7 34-9" strokeWidth="3" {...shine} />
    </>
  ),
  submarine: (p) => (
    <>
      <path d="M112 82V38h26" fill="none" stroke={p.steel} strokeWidth="9" strokeLinejoin="round" />
      <circle cx="139" cy="38" r="8" fill={p.brass} />
      <path d="M86 90l8-28h48l8 28z" fill={p.body} />
      <path d="M190 112l28-26v68l-28-22z" fill={p.body} />
      <rect x="24" y="78" width="180" height="82" rx="41" fill={p.body} />
      <path d="M65 78v82q-41 0-41-41t41-41z" fill={p.steel} />
      <g fill={p.brass}><circle cx="98" cy="116" r="16" /><circle cx="138" cy="116" r="16" /><circle cx="176" cy="116" r="12" /></g>
      <g fill={DARK}><circle cx="98" cy="116" r="10" /><circle cx="138" cy="116" r="10" /><circle cx="176" cy="116" r="7" /></g>
      <path d="M92 113q2-5 7-5M132 113q2-5 7-5" strokeWidth="2.500" {...shine} />
      <rect x="204" y="114" width="14" height="10" fill={p.steel} />
      <g fill={p.brass}><ellipse cx="221" cy="102" rx="6" ry="17" /><ellipse cx="221" cy="136" rx="6" ry="17" /></g>
      <path d="M66 86h110" strokeWidth="3" {...shine} />
      <path d="M78 160h84l8 16H70z" fill={p.steel} />
    </>
  ),
  duck: (p) => (
    <>
      <path d="M92 164h14v16h16q6 0 6 10H86zM138 164h14v16h16q6 0 6 10h-42z" fill={p.brass} />
      <WindKey x={58} y={128} p={p} />
      <path d="M44 106c10 8 26 12 42 8 22-6 34-18 56-16 38 2 54 20 50 40-4 22-32 32-70 32-46 0-78-22-78-64z" fill={p.body} />
      <circle cx="164" cy="70" r="37" fill={p.body} />
      <path d="M195 64q28 0 34 10-4 11-36 11z" fill={p.brass} />
      <circle cx="173" cy="61" r="8.500" fill="#f7f8f9" />
      <circle cx="175" cy="61" r="4.500" fill={DARK} />
      <path d="M84 128q32-14 66 0-8 26-36 26-24 0-30-26z" fill={p.steel} stroke={DARK} strokeOpacity=".3" />
      <path d="M96 134q20-7 42 0M102 143q14-5 28 0" fill="none" stroke={DARK} strokeWidth="2.500" opacity=".45" strokeLinecap="round" />
      <path d="M138 100q26 14 52 0l-3 9q-23 11-47 1z" fill={p.brass} />
      <path d="M140 53q8-13 21-14" strokeWidth="3.500" {...shine} />
    </>
  ),
  saucer: (p) => (
    <>
      <path d="M76 96q0-52 44-52t44 52z" fill="#cfe0ea" opacity=".9" />
      <circle cx="120" cy="82" r="15" fill={p.brass} />
      <circle cx="114" cy="79" r="3" fill={DARK} /><circle cx="126" cy="79" r="3" fill={DARK} />
      <path d="M90 72q6-16 19-20" strokeWidth="4" {...shine} />
      <path d="M72 128h96l-14 28H86z" fill={p.steel} />
      <path d="M14 120q32-32 106-32t106 32q-32 26-106 26T14 120z" fill={p.body} />
      <path d="M64 97q20-9 56-9t56 9q-18 9-56 9t-56-9z" fill={p.steel} />
      <g fill={p.brass}><circle cx="48" cy="120" r="7" /><circle cx="84" cy="127" r="7" /><circle cx="120" cy="129" r="7" /><circle cx="156" cy="127" r="7" /><circle cx="192" cy="120" r="7" /></g>
      <circle cx="96" cy="164" r="11" fill={DARK} /><circle cx="144" cy="164" r="11" fill={DARK} />
      <path d="M34 112q18-10 34-13" strokeWidth="3" {...shine} />
    </>
  ),
  yoyo: (p) => (
    <>
      <path d="M120 100C146 60 136 22 176 14" fill="none" stroke="#f7f8f9" strokeWidth="5" />
      <circle cx="182" cy="15" r="9" fill="none" stroke="#f7f8f9" strokeWidth="4" />
      <circle cx="132" cy="116" r="68" fill={DARK} />
      <circle cx="116" cy="116" r="70" fill={p.steel} />
      <circle cx="116" cy="116" r="61" fill={p.body} />
      <circle cx="116" cy="116" r="37" fill={p.steel} />
      <circle cx="116" cy="116" r="31" fill={p.body} />
      <path d="M116 97l5.600 12.500 13.600 1.400-10.200 9.100 2.900 13.400-11.900-6.900-11.900 6.900 2.900-13.400-10.200-9.100 13.600-1.400z" fill={p.brass} />
      <path d="M66 96q12-28 42-33" strokeWidth="4" {...shine} />
    </>
  ),
};

// Hard light and dark bands are what make a flat colour look like polished metal.
function Metal({ id, ramp: [deep, main, light], across }) {
  const direction = across ? { x2: "1", y2: "0" } : { x2: "0", y2: "1" };
  return (
    <linearGradient id={id} x1="0" y1="0" {...direction}>
      <stop offset="0" stopColor={main} />
      <stop offset=".2" stopColor={light} />
      <stop offset=".34" stopColor={main} />
      <stop offset=".72" stopColor={deep} />
      <stop offset=".88" stopColor={main} />
      <stop offset="1" stopColor={deep} />
    </linearGradient>
  );
}

function ToyArt({ toy, finish }) {
  const id = useId();
  const ramp = (FINISHES[finish] ?? FINISHES.steel).ramp;
  const paint = (name) => `url(#${id}-${name})`;
  const draw = TOYS[toy];

  return (
    <svg className="toy-art" viewBox="0 0 240 200" aria-hidden="true" focusable="false">
      <defs>
        <Metal id={`${id}-body`} ramp={ramp} />
        <Metal id={`${id}-across`} ramp={ramp} across />
        <Metal id={`${id}-steel`} ramp={FINISHES.steel.ramp} />
        <Metal id={`${id}-steelAcross`} ramp={FINISHES.steel.ramp} across />
        <Metal id={`${id}-brass`} ramp={FINISHES.brass.ramp} />
      </defs>
      {draw?.({
        body: paint("body"),
        across: paint("across"),
        steel: paint("steel"),
        steelAcross: paint("steelAcross"),
        brass: paint("brass"),
      })}
    </svg>
  );
}

export default memo(ToyArt);
