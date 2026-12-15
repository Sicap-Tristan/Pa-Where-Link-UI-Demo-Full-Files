/* Chat threads, availability, notifications, earnings, deposit status */
const part = (k) => {
  try {
    const p = String(k).split(":");
    if (p[0] === "b") {
      const b = B(p[1]);
      return b && L(b.l) ? [b.r, L(b.l).o, L(b.l).name] : null;
    }
    const l = L(p[1]);
    return l && p[2] ? [p[2], l.o, l.name] : null;
  } catch (e) {
    return null;
  }
};
const cal = (id) => {
  const bk = S.bookings.filter((b) => b.l === id && !["declined", "cancelled"].includes(b.st));
  let h = "";
  for (let i = 0; i < 14; i++) {
    const s = "2026-12-" + String(15 + i).padStart(2, "0"),
      x = bk.some((b) => s >= b.s && s <= b.e);
    h += `<div class="cd ${x ? "x" : ""}"><span>${["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][new Date(2026, 11, 15 + i).getDay()]}</span><b>${15 + i}</b></div>`;
  }
  return `<div class="card"><b>Availability</b> <span class="m">from Dec 15 · red days are booked</span><div class="cal">${h}</div></div>`;
};
const ntf = () => {
  const u = S.me && U(S.me),
    o = [];
  if (!u) return o;
  if (u.role !== "admin")
    S.bookings
      .filter((b) => b.r === S.me)
      .forEach((b) =>
        o.push([
          {
            requested: "Your request for " + L(b.l).name + " is waiting for the owner.",
            confirmed: L(b.l).name + " is confirmed for " + b.s + ".",
            active: "You are renting " + L(b.l).name + ". Return it by " + b.e + ".",
            completed: "Rental of " + L(b.l).name + " complete. Deposit: " + depInfo(b) + ".",
            declined:
              "The owner declined " +
              L(b.l).name +
              ". You were refunded in full, including the booking fee.",
            cancelled:
              b.by === "owner"
                ? "The owner cancelled " +
                  L(b.l).name +
                  ". You were refunded in full, including the booking fee."
                : "You cancelled " + L(b.l).name + ". Deposit and payment: " + depInfo(b) + ".",
          }[b.st],
          b.s,
        ]),
      );
  if (u.st === "unverified") o.push(["Verify your ID to start booking or listing.", "Now"]);
  if (u.role === "owner")
    obs().forEach((b) => {
      if (b.st === "requested") o.push([U(b.r).name + " requested " + L(b.l).name + ".", b.s]);
      if (b.st === "cancelled" && b.by !== "owner")
        o.push([
          U(b.r).name +
            " cancelled " +
            L(b.l).name +
            "." +
            (b.kept ? " You keep " + M(b.kept * 0.9) + "." : ""),
          b.s,
        ]);
      if (b.res && b.res.ded)
        o.push([
          "Issue on " +
            L(b.l).name +
            " settled: " +
            M(b.res.ded) +
            " from the deposit added to your balance.",
          b.res.d,
        ]);
      if (S.disp.some((d) => d.b === b.id))
        o.push(["An issue on " + L(b.l).name + " is with our admin.", b.e]);
    });
  if (u.role === "admin") {
    const n = pend();
    if (n) o.push([n + " item" + (n > 1 ? "s" : "") + " waiting for verification.", "Today"]);
    if (S.disp.length)
      o.push([S.disp.length + " reported issue" + (S.disp.length > 1 ? "s" : "") + ".", "Today"]);
  }
  return o;
};
const pend = () =>
  S.users.filter((x) => x.st === "pending").length +
  S.listings.filter((l) => l.st === "pending").length;
const canBook = (id) => {
  const u = S.me && U(S.me),
    l = id && L(id);
  return !!(u && u.role !== "admin" && u.st === "verified" && (!l || l.o !== S.me));
};
const bookMsg = (id) => {
  const u = S.me && U(S.me),
    l = id && L(id);
  return !u
    ? `<button class="b sm" data-a="go" data-s="login">Log in to book</button>`
    : u.role === "admin"
      ? "Admins can’t book"
      : l && l.o === S.me
        ? "This is your listing"
        : u.st === "pending"
          ? "Verification in review"
          : `<button class="b sm" data-a="go" data-s="verify">Get verified to book</button>`;
};
const vbadge = (u) =>
  u.st === "verified"
    ? bd("ID Verified", "t", "shield")
    : u.st === "pending"
      ? bd("Verification in review", "a")
      : bd("Not verified yet", "a");
const mine = () => S.listings.filter((l) => l.o === S.me),
  obs = () => S.bookings.filter((b) => mine().some((l) => l.id === b.l)),
  done = () => obs().filter((b) => b.st === "completed");
const earn = () =>
    done().reduce(
      (a, b) =>
        a +
        (rent(b) + (b.del ? DELF : 0) + (b.fuel ? FUELF * nd(b) : 0)) * 0.9 +
        (b.res ? b.res.ded : 0),
      0,
    ) +
    obs()
      .filter((b) => b.st === "cancelled" && b.kept)
      .reduce((a, b) => a + b.kept * 0.9, 0),
  bal = () => earn() - S.pay.filter((p) => p.u === S.me).reduce((a, p) => a + p.n, 0);
const cnt = (s) => {
  if (s === "dash" || (s === "home" && S.me && U(S.me).role === "owner"))
    return obs().filter((b) => b.st === "requested").length;
  if (s === "admin") return pend();
  if (s === "disp") return S.disp.length;
  return 0;
};
const depInfo = (b) => {
  if (["requested", "confirmed", "active"].includes(b.st)) return "held by Pa-Where Link";
  if (b.st === "declined") return "refunded in full, with the booking fee";
  if (b.st === "cancelled")
    return b.by === "owner"
      ? "refunded in full, with the booking fee"
      : b.refund != null
        ? M(b.refund) + " refunded" + (b.kept ? " (one day’s fee kept)" : "")
        : "refunded";
  if (S.disp.some((d) => d.b === b.id)) return "on hold while the issue is reviewed";
  if (b.res)
    return b.res.ded
      ? M(b.res.ded) + " deducted, " + M(DEP - b.res.ded) + " refunded"
      : "refunded in full";
  const due = addD(b.e, 3);
  return due < TODAY
    ? "refunded in full"
    : "refund due by " + due + " unless an issue is reported within 24 hours of return";
};
