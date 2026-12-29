// バナー用のイラスト。a: カテゴリの色、w: 白、n: 背景色
const n = "#000319";
const w = "#FFFFFF";

const motifs = {
  scout: (a) => (
    <>
      <circle cx="30" cy="34" r="11" fill={w} />
      <path d="M10 72a20 20 0 0 1 40 0Z" fill={w} />
      <path d="M92 18 48 42l15 6 5 17Z" fill={a} />
      <path d="M92 18 63 48l5 17Z" fill={w} opacity=".55" />
      <path d="M56 78h30M64 88h22" stroke={a} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  movie: (a) => (
    <>
      <rect x="10" y="20" width="80" height="50" rx="8" fill={w} />
      <rect x="16" y="26" width="68" height="38" rx="4" fill={n} />
      <path d="M43 34v22l19-11Z" fill={a} />
      <path d="M10 82h80" stroke={w} strokeWidth="4" strokeLinecap="round" opacity=".4" />
      <path d="M10 82h34" stroke={a} strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="82" r="6" fill={a} />
    </>
  ),
  web: (a) => (
    <>
      <rect x="8" y="18" width="84" height="64" rx="8" fill={w} />
      <path d="M8 34V26a8 8 0 0 1 8-8h68a8 8 0 0 1 8 8v8Z" fill={a} />
      <circle cx="18" cy="26" r="2.5" fill={n} />
      <circle cx="26" cy="26" r="2.5" fill={n} />
      <rect x="16" y="42" width="34" height="30" rx="3" fill={n} />
      <path d="M58 46h26M58 56h26M58 66h16" stroke={n} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  code: (a) => (
    <>
      <path d="M32 28 10 50l22 22" fill="none" stroke={w} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m68 28 22 22-22 22" fill="none" stroke={w} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M57 20 43 80" stroke={a} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  system: (a) => (
    <>
      <path d="M50 38v14M22 66V52h56v14" fill="none" stroke={w} strokeWidth="4" />
      <rect x="34" y="14" width="32" height="24" rx="5" fill={a} />
      <rect x="8" y="64" width="28" height="22" rx="5" fill={w} />
      <rect x="64" y="64" width="28" height="22" rx="5" fill={w} />
      <path d="M50 52v14" stroke={w} strokeWidth="4" />
      <circle cx="50" cy="75" r="9" fill={a} />
    </>
  ),
  research: (a) => (
    <>
      <path d="M12 84h76" stroke={w} strokeWidth="4" strokeLinecap="round" />
      <rect x="16" y="56" width="14" height="22" rx="3" fill={w} />
      <rect x="37" y="42" width="14" height="36" rx="3" fill={w} />
      <circle cx="64" cy="36" r="19" fill={n} stroke={a} strokeWidth="7" />
      <path d="m78 50 13 14" stroke={a} strokeWidth="8" strokeLinecap="round" />
      <path d="m55 38 7 7 11-15" fill="none" stroke={w} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  design: (a) => (
    <>
      <path d="M22 74C22 34 78 66 78 26" fill="none" stroke={w} strokeWidth="5" />
      <path d="M22 74h34M44 26h34" stroke={a} strokeWidth="3" />
      <rect x="14" y="66" width="16" height="16" rx="2" fill={w} />
      <rect x="70" y="18" width="16" height="16" rx="2" fill={w} />
      <circle cx="58" cy="74" r="6" fill={a} />
      <circle cx="42" cy="26" r="6" fill={a} />
    </>
  ),
};

function ServiceMotif({ name, accent, className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {motifs[name](accent)}
    </svg>
  );
}

export default ServiceMotif;
