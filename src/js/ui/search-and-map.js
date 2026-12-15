/* Search results and the Naga City map */
const results = () => {
  try {
    clean();
  } catch (e) {}
  const q = String(S.q || "").toLowerCase(),
    r = S.listings.filter(
      (l) =>
        l.st === "active" &&
        (S.cat === "All" || (S.cat === "Saved" ? S.fav.includes(l.id) : l.cat === S.cat)) &&
        (l.name + l.br + l.cap).toLowerCase().includes(q),
    );
  return S.ev === "map"
    ? mapView(r)
    : `<div class="grid">${r.map(lcard).join("") || '<p class="m">Nothing matches your search.</p>'}</div>`;
};
const pos = (l) => XY(...(l.ll || GEO[l.br] || [13.6236, 123.1866]));
const MAPBASE = (() => {
  const c = XY(13.6236, 123.1866),
    rd = (a, b, m) =>
      `<path d="M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}" fill="none" stroke="#D9D2BE" stroke-width="7" stroke-linecap="round"/><path d="M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`;
  let h = `<rect x="-200" y="-200" width="760" height="700" fill="#EEF1E6"/><path d="M230 -10C290 -6 350 20 372 70V-10z" fill="#DCE8D2"/><path d="M-10 300C40 280 70 290 120 310H-10z" fill="#DCE8D2"/>`;
  h += `<path d="M-10 238C50 233 82 226 112 218S172 202 212 207 300 232 372 226" fill="none" stroke="#9CC8E8" stroke-width="9" stroke-linecap="round"/><text x="34" y="252" font-size="8" fill="#5D8FB5" font-style="italic">Naga River</text>`;
  h +=
    rd(c, XY(...GEO["Pacol"]), [250, 140]) +
    rd(c, XY(...GEO["Balatas"]), [80, 140]) +
    rd(c, XY(...GEO["San Felipe"]), [140, 110]) +
    rd(c, XY(...GEO["Del Rosario"]), [170, 230]) +
    rd([-10, 168], [372, 186], [180, 150]);
  h += `<circle cx="${c[0]}" cy="${c[1]}" r="5" fill="#1A6F6A" stroke="#fff" stroke-width="2"/><text x="${c[0] + 8}" y="${c[1] + 3}" font-size="8.5" font-weight="700" fill="#1A6F6A">City center</text>`;
  h += Object.entries(GEO)
    .map(([n, g]) => {
      const p = XY(...g);
      return `<text x="${p[0]}" y="${p[1] + 14}" font-size="8" fill="#7A8090" text-anchor="middle">${n}</text>`;
    })
    .join("");
  h += `<g transform="translate(16 18)"><path d="M0 10 6 -4 12 10 6 6z" fill="#1B2A4E"/><text x="6" y="22" font-size="8" font-weight="700" fill="#1B2A4E" text-anchor="middle">N</text></g>`;
  return h;
})();
const pinG = (l, on) => {
  const [x, y] = pos(l),
    z = on ? 40 : 30;
  return `<g class="pg" data-a="sel" data-i="${l.id}" role="button" tabindex="0" aria-label="${esc(l.name)}, ${M(l.rate)} a day"><use href="#pwpin" x="${x - z / 2}" y="${y - z * 0.91}" width="${z}" height="${z}"/><g transform="translate(${x} ${y - z - 7})"><rect x="-26" y="-10" width="52" height="19" rx="9.5" fill="${on ? "#1B2A4E" : "#fff"}" stroke="#1B2A4E" stroke-opacity=".2"/><text y="3.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${on ? "#FFF8E7" : "#1B2A4E"}">${M(l.rate)}</text></g></g>`;
};
const mapSVG = (ls, sel, mini) => {
  let vb = "0 0 360 300";
  if (mini) {
    const [x, y] = pos(L(sel));
    vb = `${x - 95} ${y - 70} 190 120`;
  } else if (ls.length) {
    const P = ls.map(pos),
      xs = P.map((p) => p[0]),
      ys = P.map((p) => p[1]);
    let x0 = Math.min(...xs) - 50,
      x1 = Math.max(...xs) + 50,
      y0 = Math.min(...ys) - 62,
      y1 = Math.max(...ys) + 34;
    let w = Math.max(x1 - x0, PH() ? 220 : 330),
      h = Math.max(y1 - y0, w / 1.2);
    w = Math.max(w, h * 1.2);
    const cx = (x0 + x1) / 2,
      cy = (y0 + y1) / 2;
    vb = `${cx - w / 2} ${cy - h / 2} ${w} ${h}`;
  }
  return `<svg class="map" viewBox="${vb}" role="img" aria-label="Map of Naga City showing where equipment can be picked up"><defs><symbol id="pwpin" viewBox="0 0 200 200"><defs>
<linearGradient id="mpf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B5190"/><stop offset=".55" stop-color="#22356A"/><stop offset="1" stop-color="#1B2A4E"/></linearGradient>
<linearGradient id="mpb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset=".5" stop-color="#FFC94F"/><stop offset="1" stop-color="#F4B63A"/></linearGradient>
<radialGradient id="mps" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0F1A36" stop-opacity=".45"/><stop offset="1" stop-color="#0F1A36" stop-opacity="0"/></radialGradient>
<linearGradient id="mph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs><g transform="translate(-5 0)">
<ellipse cx="108" cy="188" rx="44" ry="8" fill="url(#mps)"/>
<path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(8.00,8.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(7.00,7.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(6.00,6.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(5.00,5.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(4.00,4.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(3.00,3.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(2.00,2.00)"/><path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="#0F1A36" transform="translate(1.00,1.00)"/>
<path d="M100 18C64 18 36 45 36 80c0 45 64 102 64 102s64-57 64-102c0-35-28-62-64-62z" fill="url(#mpf)"/>
<path d="M60 52c10-18 28-26 46-26-24 6-38 22-42 40-3 4-6-6-4-14z" fill="url(#mph)"/>
<path d="M108 40 72 96h26l-10 48 42-62h-27z" fill="#B07A12" transform="translate(5.00,5.00)"/><path d="M108 40 72 96h26l-10 48 42-62h-27z" fill="#B07A12" transform="translate(4.00,4.00)"/><path d="M108 40 72 96h26l-10 48 42-62h-27z" fill="#B07A12" transform="translate(3.00,3.00)"/><path d="M108 40 72 96h26l-10 48 42-62h-27z" fill="#B07A12" transform="translate(2.00,2.00)"/><path d="M108 40 72 96h26l-10 48 42-62h-27z" fill="#B07A12" transform="translate(1.00,1.00)"/>
<path d="M108 40 72 96h26l-10 48 42-62h-27z" fill="url(#mpb)"/>
<path d="M108 40 72 96h6l30-48z" fill="#fff" opacity=".35"/></g></symbol></defs>${MAPBASE}${ls
    .filter((l) => l.id !== sel)
    .map((l) => pinG(l, 0))
    .join("")}${sel && ls.some((l) => l.id === sel) ? pinG(L(sel), 1) : ""}</svg>`;
};
