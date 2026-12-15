/* Barangay coordinates, map projection, equipment illustrations */
const GEO = {
  Abella: [13.6268, 123.1832],
  Balatas: [13.6372, 123.1748],
  "Concepcion Pequeña": [13.6262, 123.2068],
  Dayangdang: [13.6326, 123.1892],
  "Del Rosario": [13.6105, 123.2042],
  Pacol: [13.6418, 123.2318],
  Sabang: [13.6188, 123.1828],
  "San Felipe": [13.6428, 123.1958],
  Triangulo: [13.6218, 123.1972],
};
const XY = (la, lo) => [((lo - 123.162) / 0.078) * 360, ((13.652 - la) / 0.048) * 300];
const gm = (ll) => `https://www.google.com/maps/search/?api=1&query=${ll[0]},${ll[1]}`;
const GEN =
  '<ellipse cx="110" cy="150" rx="84" ry="6" fill="#000" opacity=".25"/><rect x="26" y="128" width="168" height="10" rx="5" fill="#23262E"/><rect x="38" y="36" width="144" height="96" rx="16" fill="#C62828"/><rect x="38" y="36" width="144" height="34" rx="16" fill="#E24545"/><path d="M64 36V24q0-9 9-9h74q9 0 9 9v12" fill="none" stroke="#1B1E25" stroke-width="8" stroke-linecap="round"/><rect x="54" y="80" width="112" height="40" rx="9" fill="#1B1E25"/><circle cx="76" cy="100" r="10" fill="#EDEDED"/><circle cx="110" cy="100" r="10" fill="#EDEDED"/><circle cx="144" cy="100" r="7" fill="#F4B63A"/><rect x="58" y="48" width="104" height="5" rx="2.5" fill="#9E1B1B"/><rect x="58" y="58" width="104" height="5" rx="2.5" fill="#9E1B1B"/>';
const WH =
  '<circle cx="48" cy="140" r="11" fill="#23262E"/><circle cx="172" cy="140" r="11" fill="#23262E"/>';
const PS = (b, a) =>
  `<ellipse cx="110" cy="150" rx="76" ry="6" fill="#000" opacity=".25"/><rect x="82" y="22" width="56" height="18" rx="9" fill="#1B1E25"/><rect x="36" y="34" width="148" height="106" rx="18" fill="${b}"/><rect x="36" y="34" width="148" height="32" rx="18" fill="${a}"/><rect x="36" y="52" width="148" height="14" fill="${a}"/><rect x="118" y="82" width="52" height="30" rx="6" fill="#0F1626"/><rect x="124" y="92" width="30" height="5" rx="2.5" fill="#2EC4A0"/><rect x="124" y="101" width="40" height="5" rx="2.5" fill="#F4B63A"/><circle cx="62" cy="96" r="9" fill="#EDEDED"/><circle cx="90" cy="96" r="9" fill="#EDEDED"/><rect x="50" y="116" width="26" height="8" rx="4" fill="#EDEDED"/><rect x="82" y="116" width="26" height="8" rx="4" fill="#EDEDED"/>`;
const SOL =
  '<ellipse cx="110" cy="150" rx="80" ry="6" fill="#000" opacity=".25"/><rect x="102" y="112" width="16" height="34" fill="#59616F"/><path d="M36 30h148l-14 86H50z" fill="#1E3A6B" stroke="#C9D3E6" stroke-width="4"/><path d="M73 30 68 116M110 30v86M147 30l5 86M42 59h136M46 88h128" stroke="#C9D3E6" stroke-width="3"/><path d="M40 32h40l-4 26H44z" fill="#fff" opacity=".18"/>';
const ART = {
  solar: SOL,
  eu22: GEN,
  eu30: GEN + WH,
  jack: PS("#2B2F38", "#F28C28"),
  river: PS("#59616F", "#2EC4A0"),
  box: PS("#59616F", "#F4B63A"),
};
