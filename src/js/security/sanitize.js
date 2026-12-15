/* Cleans saved data: photos, allowed values, dates, lengths */
const isImg = (x) => typeof x === "string" && x.startsWith("data:image/") && !/["'<>\s]/.test(x);
function clean() {
  const okD = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d),
    cut = (v, n) => String(v ?? "").slice(0, n),
    ck = (o, k, n) => {
      if (o[k] !== undefined && o[k] !== null) o[k] = String(o[k]).slice(0, n);
    },
    img = (a) => (Array.isArray(a) ? a.filter(isImg).slice(0, 8) : []);
  S.listings.forEach((l) => {
    l.ph = img(l.ph);
    if (!BR.includes(l.br)) l.br = BR[0];
    if (!CT.includes(l.cat)) l.cat = CT[0];
    if (!["Gasoline", "Fuel", "Diesel", "Solar", "Battery"].includes(l.fuel))
      l.fuel = l.cat === "Generators" ? "Gasoline" : l.cat === "Solar" ? "Solar" : "Battery";
    if (!ART[l.kind]) l.kind = "box";
    if (l.cond !== undefined && !["Like new", "Good", "Fair"].includes(l.cond)) l.cond = "Good";
    l.rate = Math.min(50000, Math.max(100, Math.round(+l.rate) || 100));
    if (!["active", "pending", "rejected"].includes(l.st)) l.st = "pending";
    l.name = cut(l.name, 60);
    ck(l, "cap", 60);
    ck(l, "sn", 40);
    ck(l, "pk", 160);
    if (!(
      Array.isArray(l.ll) &&
      l.ll.length === 2 &&
      l.ll.every((x) => typeof x === "number" && isFinite(x))
    ))
      l.ll = GEO[l.br] || [13.6236, 123.1866];
  });
  S.users.forEach((u) => {
    if (u.av !== undefined && !isImg(u.av)) delete u.av;
    if (u.ver) {
      if (u.ver.id && !isImg(u.ver.id)) u.ver.id = "";
      if (u.ver.self && !isImg(u.ver.self)) u.ver.self = "";
      if (u.ver.at && !okD(u.ver.at)) u.ver.at = "";
    }
    if (u.addr && u.addr.br && !BR.includes(u.addr.br)) u.addr.br = BR[0];
    if (u.addr) ck(u.addr, "st", 120);
    if (!["renter", "owner", "admin"].includes(u.role)) u.role = "renter";
    if (!["verified", "pending", "unverified"].includes(u.st)) u.st = "unverified";
    if (!/^([A-Z][a-z]{2} )?\d{4}$/.test(u.since || "")) u.since = "2026";
    u.name = cut(u.name, 60) || "User";
    ck(u, "bio", 300);
    ck(u, "phone", 20);
    ck(u, "email", 120);
  });
  S.bookings.forEach((b) => {
    b.pre = img(b.pre);
    b.post = img(b.post);
    if (!okD(b.s) || !okD(b.e)) {
      b.s = b.e = TODAY;
    }
    if (b.done !== undefined && !okD(b.done)) delete b.done;
    if (!["requested", "confirmed", "active", "completed", "declined", "cancelled"].includes(b.st))
      b.st = "cancelled";
  });
  S.reviews.forEach((r) => {
    r.n = Math.min(5, Math.max(1, Math.round(+r.n) || 5));
    if (!okD(r.d)) r.d = TODAY;
    ck(r, "t", 500);
  });
  S.disp.forEach((d) => {
    d.ph = img(d.ph);
    ck(d, "t", 1000);
  });
  S.pay.forEach((p) => {
    p.n = +p.n || 0;
    if (!okD(p.d)) p.d = TODAY;
  });
  S.msgs.forEach((m) => {
    ck(m, "t", 500);
  });
}
