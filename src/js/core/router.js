/* Bottom bars, page rendering and navigation */
const ctaDetail = (id) => {
  const l = L(id);
  return `<div class="cta"><div class="pr"><b>${M(l.rate)}</b><span class="m">per day</span></div>${canBook(id) ? `<button class="b g sm" data-a="chat" data-i="l:${id}:${S.me}" aria-label="Message owner" style="flex:none;min-height:50px">${ic("chat")}</button><button class="b" data-a="book" data-i="${id}">Book now</button>` : `<span class="m" style="flex:1;text-align:right">${bookMsg(id)}</span>`}</div>`;
};
const composer = (k) =>
  `<div class="cta"><input class="in" id="c-t" placeholder="Write a message" style="flex:1;border-radius:999px" enterkeyhint="send"><button class="b" data-a="send" data-i="${k}" aria-label="Send" style="flex:none;width:50px;padding:0;border-radius:999px">${ic("send")}</button></div>`;
function bottom(s, p) {
  const u = S.me && U(S.me);
  if (s === "detail") return ctaDetail(p.id);
  if (s === "book") {
    const l = L(p.id),
      b = T.bk || defBk(p.id),
      r = l.rate * nd(b) + (b.del ? DELF : 0) + (b.fuel ? FUELF * nd(b) : 0) + BKF + DEP;
    return `<div class="cta"><div class="pr"><b>${M(r)}</b><span class="m">total, incl. deposit</span></div><button class="b" data-a="pay" data-i="${p.id}">Pay and confirm</button></div>`;
  }
  if (s === "chat") return composer(p.id);
  if (s === "newl")
    return `<div class="cta"><button class="b" data-a="saveL">Submit for verification</button></div>`;
  if (s === "signup")
    return `<div class="cta"><button class="b" data-a="signup">Create account</button></div>`;
  if (!u || isSub(s)) return "";
  return `<nav class="tb" aria-label="Main">${NAV[u.role]
    .map((n) => {
      const c = cnt(n[1]);
      return `<button class="t ${s === n[1] ? "on" : ""}" data-a="go" data-s="${n[1]}" aria-current="${s === n[1] ? "page" : "false"}"><span class="ic">${ic(n[2])}${c ? `<span class="cnt">${c}</span>` : ""}</span>${n[0]}</button>`;
    })
    .join("")}</nav>`;
}
let last = "",
  H = [];
function render() {
  try {
    clean();
  } catch (e) {}
  if (S.me && !U(S.me)) S.me = null;
  if (
    !S.me &&
    !["landing", "login", "signup", "search", "detail", "user", "agree"].includes(S.ui.s)
  )
    S.ui = { s: S.ui.s === "home" ? "landing" : "login", p: {} };
  routeOK() || ((S.ui = { s: S.me ? "home" : "landing", p: {} }), (H = []));
  const u = S.me && U(S.me),
    s = S.ui.s,
    p = S.ui.p,
    nav = u ? NAV[u.role] : [],
    ph = PH(),
    sub = isSub(s);
  const right = u
    ? `<button class="ib" data-a="go" data-s="notifs" aria-label="Notifications">${ic("bell")}${ntf().length ? "<i></i>" : ""}</button><button class="av" data-a="go" data-s="profile" aria-label="Profile">${avt(u)}</button>`
    : `<button class="b sm" data-a="go" data-s="login" style="min-height:42px">Log in</button>`;
  let hd;
  if (ph) {
    hd = sub
      ? `<header class="hd"><button class="ib" data-a="back" aria-label="Back">${ic("back")}</button><div class="ttl">${SUB[s]}</div>${s === "detail" && u && u.role !== "admin" ? `<button class="ib" data-a="fav" data-i="${p.id}" aria-label="Save" style="color:#C62828">${ic("heart", S.fav.includes(p.id) ? "on" : "")}</button>` : ""}</header>`
      : `<header class="hd"><button class="brand" data-a="home" aria-label="Pa-Where Link home">${LOGO}<span>Pa-Where Link</span></button>${right}</header>`;
  } else
    hd = `<header class="hd"><button class="brand" data-a="home" aria-label="Pa-Where Link home">${LOGO}<span>Pa-Where Link</span></button><nav>${sub ? `<button class="nv" data-a="back">${ic("back")}Back</button>` : ""}${nav
      .map((n) => {
        const c = cnt(n[1]);
        return `<button class="nv ${s === n[1] ? "on" : ""}" data-a="go" data-s="${n[1]}">${ic(n[2])}${n[0]}${c ? `<span class="cnt">${c}</span>` : ""}</button>`;
      })
      .join("")}</nav>${right}</header>`;
  const key = s + "|" + (p.id || ""),
    bw = $("#bw"),
    keep = bw && key === last ? bw.scrollTop : 0;
  $("#app").innerHTML =
    `${hd}<main class="bodyw" id="bw"><div class="body">${u && u.st === "pending" && s !== "profile" ? '<div class="note">Your verification is waiting for admin review. You can browse now; booking and listing unlock once it’s approved.</div>' : ""}${u && u.st === "unverified" && !["verify", "profile"].includes(s) ? `<div class="note sp"><span>Verify your ID to book or list equipment.</span><button class="b sm" data-a="go" data-s="verify">Get verified</button></div>` : ""}${SC[s](p.id, p)}</div></main>${ph ? bottom(s, p) : ""}`;
  $("#bw").scrollTop = keep;
  if (!ph) scrollTo(0, key === last ? scrollY : 0);
  last = key;
  Object.keys(T).forEach(prev);
  if (s === "chat") {
    const b = $("#bw");
    b.scrollTop = b.scrollHeight;
  }
  save();
}
const go = (s, p = {}) => {
  const c = S.ui;
  if (isSub(s) && c.s !== s) H.push(c);
  else if (!isSub(s)) H = [];
  S.ui = { s, p };
  render();
};
