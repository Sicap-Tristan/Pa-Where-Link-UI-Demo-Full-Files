/* Dates, double-booking check, default dates, totals */
const TODAY = (() => {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
})();
const addD = (d, n) => {
  const x = new Date(d + "T00:00:00");
  x.setDate(x.getDate() + n);
  return (
    x.getFullYear() +
    "-" +
    String(x.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(x.getDate()).padStart(2, "0")
  );
};
const clash = (lid, s, e, skip) =>
  S.bookings.some(
    (b) =>
      b.l === lid &&
      b.id !== skip &&
      ["requested", "confirmed", "active"].includes(b.st) &&
      s <= b.e &&
      e >= b.s,
  );
const defBk = (lid) => {
  let s = "2026-12-18";
  if (s < TODAY) s = addD(TODAY, 1);
  for (let k = 0; k < 90 && clash(lid, s, addD(s, 2)); k++) s = addD(s, 1);
  return { s, e: addD(s, 2), del: 0, fuel: 0 };
};
// Issues can be reported while in use, or up to 24 hours after the return.
const canReport = (b) =>
  b.st === "active" || (b.st === "completed" && addD(b.done || b.e, 1) >= TODAY);
const bkTotal = (b) => {
  const l = L(b.l);
  return rent(b) + (b.del ? DELF : 0) + (b.fuel ? FUELF * nd(b) : 0);
};
