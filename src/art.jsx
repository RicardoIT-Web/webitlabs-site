// Drawings used across the site. Decorative: always hidden from screen readers.

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdc300" /><stop offset="1" stopColor="#f39200" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#lg)" />
      <path d="M9 11l3.2 10 3.8-8 3.8 8L23 11" fill="none" stroke="#121316" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const icons = {
  web: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
  app: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" /></>,
  erp: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
  flow: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8.5 6h3a3 3 0 013 3M8.5 18h3a3 3 0 003-3" /></>,
}
export const Icon = ({ name }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>

const INK = '#121316', GOLD = '#fdc300', ORANGE = '#f39200', BLUE = '#0091cf', GREEN = '#78ac1c'

/* Website: a laptop showing a finished page */
const web = (
  <>
    <rect x="86" y="58" width="348" height="222" rx="16" fill={INK} />
    <rect x="98" y="70" width="324" height="198" rx="7" fill="#fff" />
    <rect x="114" y="84" width="22" height="12" rx="4" fill={GOLD} />
    <path d="M300 90h26M338 90h26M376 90h28" stroke="#c9cbd1" strokeWidth="5" strokeLinecap="round" />
    <path d="M118 128h112M118 146h84" stroke={INK} strokeWidth="11" strokeLinecap="round" />
    <path d="M117 170h104M117 182h80" stroke="#c9cbd1" strokeWidth="5" strokeLinecap="round" />
    <rect x="114" y="198" width="66" height="22" rx="11" fill={GOLD} />
    <clipPath id="web-pic"><rect x="256" y="112" width="150" height="112" rx="10" /></clipPath>
    <g clipPath="url(#web-pic)">
      <rect x="256" y="112" width="150" height="112" fill="#bfe0f3" />
      <circle cx="368" cy="144" r="16" fill={GOLD} />
      <path d="M246 224l52-62 34 38 22-22 60 46z" fill={BLUE} />
      <path d="M246 232q44-34 84-14t86-8v24z" fill={GREEN} />
    </g>
    <rect x="114" y="238" width="90" height="30" rx="6" fill="#eef0f2" /><rect x="215" y="238" width="90" height="30" rx="6" fill="#eef0f2" /><rect x="316" y="238" width="90" height="30" rx="6" fill="#eef0f2" />
    <path d="M52 280h416l-14 18a12 12 0 01-10 5H76a12 12 0 01-10-5z" fill="#d6d9de" /><path d="M220 280h80l-6 8h-68z" fill="#aeb3bb" />
  </>
)

/* App: two phones */
const app = (
  <>
    <g transform="rotate(-7 190 190)">
      <rect x="118" y="52" width="142" height="284" rx="26" fill={INK} /><rect x="127" y="61" width="124" height="266" rx="18" fill="#fff" />
      <path d="M143 88h52" stroke={INK} strokeWidth="8" strokeLinecap="round" /><circle cx="232" cy="88" r="9" fill={ORANGE} />
      <rect x="139" y="108" width="100" height="70" rx="12" fill={BLUE} /><path d="M151 160l20-18 16 10 38-30" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[196, 230, 264].map((y, i) => <g key={y}><rect x="139" y={y} width="24" height="24" rx="8" fill={[GOLD, GREEN, '#cbe3f3'][i]} /><path d={`M174 ${y + 8}h58M174 ${y + 18}h36`} stroke="#c9cbd1" strokeWidth="5" strokeLinecap="round" /></g>)}
    </g>
    <g transform="rotate(6 330 200)">
      <rect x="262" y="70" width="142" height="284" rx="26" fill={INK} /><rect x="271" y="79" width="124" height="266" rx="18" fill={GOLD} />
      <circle cx="333" cy="168" r="38" fill="#fff" /><path d="M316 169l12 12 23-25" fill="none" stroke={GREEN} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M298 230h70M310 246h46" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <rect x="289" y="284" width="88" height="32" rx="16" fill={INK} /><path d="M316 300h34" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </g>
  </>
)

/* ERP: four departments plugged into one system */
const mods = [
  [70, 52, GOLD, <path key="p" d="M0-15l15 8v15l-15 8-15-8V-7zM-15-7L0 1l15-8M0 1v15" />],
  [354, 52, '#fff', <path key="p" d="M-17-13h6l5 18h15l5-13H-8M-4 13h.1M8 13h.1" />],
  [70, 212, '#fff', <path key="p" d="M0-1a7 7 0 100-14 7 7 0 000 14zM-14 15a14 11 0 0128 0" />],
  [354, 212, GREEN, <path key="p" d="M-14 14V2M-4 14V-6M6 14V-1M16 14v-26" />],
]
const erp = (
  <>
    <path d="M118 100h70a24 24 0 0124 24v20M402 100h-70a24 24 0 00-24 24v20M118 260h70a24 24 0 0024-24v-20M402 260h-70a24 24 0 01-24-24v-20" fill="none" stroke={INK} strokeWidth="4" />
    <rect x="190" y="110" width="140" height="140" rx="34" fill={INK} />
    <g fill="none" stroke={GOLD} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"><path d="M224 152l16 56 20-44 20 44 16-56" /></g>
    {mods.map(([x, y, c, d]) => (
      <g key={x + '-' + y}>
        <rect x={x} y={y} width="96" height="96" rx="24" fill={c} />
        <g transform={`translate(${x + 48} ${y + 48}) scale(1.35)`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{d}</g>
      </g>
    ))}
  </>
)

/* Automation: email in, software does the work, document out */
const flow = (
  <>
    <path d="M150 180h220" stroke={INK} strokeWidth="5" />
    <rect x="34" y="132" width="124" height="92" rx="14" fill="#fff" /><path d="M46 148l50 38 50-38" fill="none" stroke={BLUE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(264 180) scale(.8)">
      {[0, 45, 90, 135].map((a) => <rect key={a} x="-14" y="-76" width="28" height="152" rx="9" fill={INK} transform={`rotate(${a})`} />)}
      <circle r="58" fill={INK} /><circle r="38" fill={GOLD} /><path d="M5-24l-19 27h13l-4 21 19-28H1z" fill={INK} />
    </g>
    <path d="M362 108h64l34 34v104a10 10 0 01-10 10h-88a10 10 0 01-10-10V118a10 10 0 0110-10z" fill="#fff" /><path d="M426 108v26a8 8 0 008 8h26z" fill="#c9cbd1" />
    <path d="M370 160h54M370 178h70" stroke="#c9cbd1" strokeWidth="6" strokeLinecap="round" />
    <circle cx="442" cy="240" r="26" fill={GREEN} /><path d="M430 241l9 9 16-18" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const art = { web, app, erp, flow }
export const Art = ({ name }) => <svg className="art" viewBox="0 0 520 380" aria-hidden="true">{art[name]}</svg>

/* QuadraLabs: a small, simplified picture of the product for the home page */
export function QuadraPreview({ features }) {
  const label = (shot) => features.find((f) => f.shot === shot).title
  return (
    <div className="q-ui" aria-hidden="true">
      <div className="q-main">
        <p>
          <svg viewBox="4 4 112 112">
            <defs><linearGradient id="qlt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1688ad" /><stop offset="1" stopColor="#0a5269" /></linearGradient></defs>
            <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#qlt)" />
            <circle cx="59" cy="58" r="27" fill="none" stroke="#fff" strokeWidth="13" />
            <path d="M67 67l23 23" stroke="#0a5269" strokeWidth="22" strokeLinecap="round" />
            <path d="M68 68l21 21" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
          </svg>
          {label('cost')}
        </p>
        <svg className="q-chart" viewBox="0 0 320 120">
          <path d="M0 30h320M0 60h320M0 90h320" stroke="#e6eaf2" strokeWidth="1.5" />
          <path d="M0 14h320" stroke="#14285a" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M0 114C70 106 96 88 140 66V118H0z" fill="#d6e4ff" />
          <path d="M140 66C190 42 240 26 320 20" fill="none" stroke="#2f66dc" strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
          <path d="M2 114C70 106 96 88 140 66" fill="none" stroke="#2f66dc" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="66" r="8" fill="#fdc300" stroke="#fff" strokeWidth="3" />
        </svg>
      </div>
      <div className="q-side">
        <p>{label('people')}</p>
        {[82, 64, 45].map((w, i) => <span key={w}><i style={{ background: ['#fdc300', '#78ac1c', '#f39200'][i] }} /><b><u style={{ width: w + '%' }} /></b></span>)}
      </div>
    </div>
  )
}
