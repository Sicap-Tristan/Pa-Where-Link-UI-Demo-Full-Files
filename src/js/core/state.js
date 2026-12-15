/* App state, saving, lookups, money and text formatting */
let S = (() => {
  try {
    return JSON.parse(ls.get(KEY)) || seed();
  } catch (e) {
    return seed();
  }
})();
const T = {};
const save = () => {
  try {
    clean();
  } catch (e) {}
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    if (e && e.name === "QuotaExceededError")
      toast("Storage is full, so some photos may not be saved");
  }
};
const U = (i) => S.users.find((x) => x.id === i),
  L = (i) => S.listings.find((x) => x.id === i),
  B = (i) => S.bookings.find((x) => x.id === i);
const M = (n) => "₱" + Math.round(n).toLocaleString("en-PH"),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
const nd = (b) => Math.max(1, Math.round((new Date(b.e) - new Date(b.s)) / 864e5)),
  rent = (b) => L(b.l).rate * nd(b);
const avg = (i) => {
    const r = S.reviews.filter((x) => x.l === i);
    return r.length ? (r.reduce((a, x) => a + x.n, 0) / r.length).toFixed(1) : null;
  },
  stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);
const bd = (t, k = "t", i = "") =>
  `<span class="bd ${k === "t" ? "" : k}">${i ? ic(i) : ""}${t}</span>`;
const pic = (l, h = 170, c = "") =>
  `<div class="pic ${c}" style="height:${h}px">${l.ph && l.ph[0] ? `<img src="${l.ph[0]}" alt="${esc(l.name)} photo">` : `<svg viewBox="0 0 220 160" role="img" aria-label="${esc(l.name)} illustration">${ART[l.kind || "box"]}</svg>`}</div>`;
