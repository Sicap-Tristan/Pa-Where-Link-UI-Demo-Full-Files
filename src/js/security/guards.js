/* Permission checks for every action and screen */
const ME = () => S.me && U(S.me),
  ADM = () => !!(ME() && ME().role === "admin"),
  OWN = (i) => {
    const b = B(i);
    return !!(b && L(b.l) && L(b.l).o === S.me);
  },
  REN = (i) => {
    const b = B(i);
    return !!(b && b.r === S.me);
  },
  BST = (i, ...a) => {
    const b = B(i);
    return !!(b && a.includes(b.st));
  };
const canChat = (k) => {
  const p = part(k);
  return !!(p && S.me && (p[0] === S.me || p[1] === S.me));
};
const GU = {
  accept: (i) => OWN(i) && BST(i, "requested"),
  decline: (i) => OWN(i) && BST(i, "requested"),
  release: (i) => OWN(i) && BST(i, "confirmed"),
  doRel: (i) => OWN(i) && BST(i, "confirmed"),
  ret: (i) => OWN(i) && BST(i, "active"),
  doRet: (i) => OWN(i) && BST(i, "active"),
  cancel: (i) => REN(i) && BST(i, "requested", "confirmed"),
  doCancel: (i) => REN(i) && BST(i, "requested", "confirmed"),
  ocancel: (i) => OWN(i) && BST(i, "confirmed"),
  doOcancel: (i) => OWN(i) && BST(i, "confirmed"),
  review: (i) => REN(i) && BST(i, "completed") && !S.reviews.some((r) => r.b === i),
  doRev: () => GU.review(T.rb),
  rateR: (i) => OWN(i) && BST(i, "completed") && !S.rr.includes(i),
  doRR: () => GU.rateR(T.rb),
  report: (i) =>
    (OWN(i) || REN(i)) &&
    BST(i, "active", "completed") &&
    canReport(B(i)) &&
    !S.disp.some((d) => d.b === i) &&
    !B(i).res,
  doRep: () => GU.report(T.rb),
  apU: (i) => ADM() && !!U(i),
  rjU: (i) => ADM() && !!U(i),
  apL: (i) => ADM() && !!L(i),
  rjL: (i) => ADM() && !!L(i),
  resolve: () => ADM(),
  doRes: () => ADM(),
  wd: () => !!(ME() && ME().role === "owner"),
  send: (k) => canChat(k),
  chat: (k) => canChat(k),
  pay: (i) => !!(L(i) && L(i).st === "active" && canBook(i)),
};
for (const k in GU) {
  const f = A[k];
  if (f)
    A[k] = (i, t) => (GU[k](i) ? f(i, t) : toast("That action isn’t available for this account"));
}
function routeOK() {
  const R = S.ui,
    u0 = S.me && U(S.me),
    id = R.p && R.p.id,
    l0 = id && L(id);
  switch (R.s) {
    case "book":
      return !!(l0 && l0.st === "active" && canBook(id));
    case "admin":
    case "abook":
    case "disp":
      return !!(u0 && u0.role === "admin");
    case "payouts":
    case "equip":
    case "dash":
      return !!(u0 && u0.role === "owner");
    case "newl":
      return !!(u0 && u0.role !== "admin" && u0.st === "verified");
    case "verify":
      return !!(u0 && u0.role !== "admin");
    case "detail":
      return !!(l0 && (l0.st === "active" || l0.o === S.me || (u0 && u0.role === "admin")));
    case "user":
      return !!U(id);
    case "chat":
      return canChat(id);
    default:
      return true;
  }
}
