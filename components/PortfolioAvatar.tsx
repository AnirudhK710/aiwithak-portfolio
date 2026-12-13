import { useId } from "react";

export default function PortfolioAvatar() {
  const id = useId();
  const skin = `${id}-skin`;
  const hair = `${id}-hair`;
  const jacket = `${id}-jacket`;
  const backdrop = `${id}-backdrop`;
  return (
    <svg className="ak-avatar" width="52" height="52" viewBox="0 0 64 64"
      aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={backdrop} cx=".35" cy=".2" r=".9"><stop stopColor="#263f53"/><stop offset="1" stopColor="#101d2a"/></radialGradient>
        <radialGradient id={skin} cx=".32" cy=".25" r=".83"><stop stopColor="#f6b683"/><stop offset=".7" stopColor="#b86842"/><stop offset="1" stopColor="#8e482e"/></radialGradient>
        <linearGradient id={hair} x2="1" y2="1"><stop stopColor="#3e2d28"/><stop offset="1" stopColor="#161521"/></linearGradient>
        <linearGradient id={jacket} x2="1" y2="1"><stop stopColor="#51d3be"/><stop offset="1" stopColor="#1b5965"/></linearGradient>
      </defs>
      <rect x="1" y="1" width="62" height="62" rx="20" fill={`url(#${backdrop})`} stroke="#53718c"/>
      <ellipse cx="31" cy="56" rx="21" ry="5" fill="#091420" opacity=".65"/>
      <path d="M13 55c1-8 8-13 18-13s18 5 19 13c-7 6-31 6-37 0Z" fill={`url(#${jacket})`}/>
      <path d="M26 43l5 7 6-7" fill="#ccdedd"/>
      <rect x="27" y="35" width="9" height="10" rx="4" fill="#a45c39"/>
      <g className="ak-avatar-head">
        <ellipse cx="18" cy="28" rx="3" ry="4.3" fill="#ad613d"/>
        <ellipse cx="44" cy="28" rx="3" ry="4.3" fill="#a45938"/>
        <rect x="19" y="13" width="24" height="28" rx="12" fill={`url(#${skin})`}/>
        <path d="M18 27c-3-4-4-11 1-15 3-7 16-8 22-2 5 3 6 10 3 16l-3-7c-7 3-16 1-18-1l-2 10Z" fill={`url(#${hair})`}/>
        <path d="M20 16c4-7 15-8 21-2" fill="none" stroke="#654940" strokeOpacity=".65" strokeWidth="1.1" strokeLinecap="round"/>
        <path className="ak-avatar-eyes" d="M25 28h1m10 0h1" stroke="#24202d" strokeWidth="2.7" strokeLinecap="round"/>
        <path d="M28 34q3 3 7 0" fill="none" stroke="#69332a" strokeWidth="1.1" strokeLinecap="round"/>
      </g>
      <circle cx="49.5" cy="48.5" r="10" fill="#102637" stroke="#78e9d1" strokeWidth="1"/>
      <text x="49.5" y="51" fill="#e1fff8" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="system-ui,sans-serif">AK</text>
    </svg>
  );
}
