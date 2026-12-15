/* Home screens for renter, owner and admin */
const homeR = () => {
  const u = U(S.me),
    nx = S.bookings
      .filter((b) => b.r === S.me && ["requested", "confirmed", "active"].includes(b.st))
      .sort((a, b) => (a.s < b.s ? -1 : 1))[0];
  return `<div><p class="m">${hi()}</p><h1>Ready for the next brownout, ${esc(u.name.split(" ")[0])}?</h1></div><button class="fake" data-a="go" data-s="search">${ic("search")}Find a generator or power station<span class="go2">${ic("fwd")}</span></button>
${nx ? `<div class="sec"><h2>Your next rental</h2><button class="lnk" data-a="go" data-s="bookings">All bookings</button></div>${bcard(nx, "r")}` : ""}
<h2>Browse by type</h2><div class="cats">${CT.map((c) => `<button class="card cat" data-a="catgo" data-i="${c}"><span class="ci" style="background:${CATI[c][1]}">${ic(CATI[c][0])}</span><span>${c === "Generators" ? "Inverter generators" : c}<small>${live().filter((l) => l.cat === c).length} available</small></span></button>`).join("")}</div>
<div class="sec"><h2>Available near you</h2><button class="lnk" data-a="go" data-s="search">See all</button></div><div class="hs">${live()
    .filter((l) => l.o !== S.me)
    .map(lcard)
    .join("")}</div>
<div class="sec"><h2>On the map</h2><button class="lnk" data-a="mapgo">Open map</button></div><div class="card mapc">${mapSVG(live(), null)}</div>
<button class="card sp own" data-a="go" data-s="${u.st === "verified" ? "newl" : "verify"}" style="width:100%;text-align:left"><span><b>Have a generator or power station?</b><span class="m" style="display:block">List it and earn when your neighbors need power. You can still rent too.</span></span>${ic("plus")}</button>
<h2>Every rental is protected</h2><div class="safe">${[
    ["shield", "ID-verified owners"],
    ["wallet", "Refundable deposit"],
    ["doc", "Signed agreement"],
    ["cam", "Photo log at pickup and return"],
  ]
    .map((x) => `<div class="card">${ic(x[0])}<b style="font-size:14px">${x[1]}</b></div>`)
    .join("")}</div>`;
};
const homeO = () => {
  const u = U(S.me),
    act = obs().filter((b) => ["requested", "confirmed", "active"].includes(b.st)),
    rv = S.reviews.filter((r) => mine().some((l) => l.id === r.l));
  return `<div><p class="m">${hi()}</p><h1>Hi, ${esc(u.name.split(" ")[0])}</h1></div>
<div class="bal"><div class="m2">Available balance</div><h1>${M(bal())}</h1><div class="m2">Earned so far ${M(earn())} · ${rv.length ? "★ " + (rv.reduce((a, r) => a + r.n, 0) / rv.length).toFixed(1) + " owner rating" : "No ratings yet"}</div><div class="row" style="gap:10px"><button class="b" data-a="go" data-s="payouts" style="flex:1">Payouts</button><button class="b g" data-a="go" data-s="${u.st === "verified" ? "newl" : "verify"}" style="flex:1;background:#FFF8E7">${ic("plus")}List</button></div></div>
<div class="sec"><h2>Needs your action</h2><span class="m">${act.length} booking${act.length === 1 ? "" : "s"}</span></div>${act.map((b) => bcard(b, "o")).join("") || '<div class="card m">You’re all caught up. New requests show up here.</div>'}
<button class="card sp own" data-a="go" data-s="dash"><span><b>All bookings on your equipment</b><span class="m" style="display:block">History, renter ratings and issues</span></span><span class="go">${ic("fwd")}</span></button>
<div class="sec"><h2>Your equipment</h2><button class="lnk" data-a="go" data-s="equip">Manage</button></div><div class="f" style="gap:10px">${mine().map(mini).join("") || '<p class="m">No listings yet.</p>'}</div>
${S.bookings.some((b) => b.r === S.me) ? `<button class="card sp own" data-a="go" data-s="bookings"><b>My rentals</b><span class="go">${ic("fwd")}</span></button>` : ""}
<div class="sec"><h2>Others near you</h2><button class="lnk" data-a="go" data-s="search">Explore</button></div><div class="hs">${live()
    .filter((l) => l.o !== S.me)
    .map(lcard)
    .join("")}</div>`;
};
const homeA = () => {
  const pv = S.users.filter((u) => u.st === "pending").length,
    pl = S.listings.filter((l) => l.st === "pending").length,
    act = S.bookings.filter((b) => ["confirmed", "active"].includes(b.st)).length,
    com = S.bookings.filter((b) => b.st === "completed").reduce((a, b) => a + bkTotal(b) * 0.1, 0);
  return `<div><p class="m">${hi()}</p><h1>Admin overview</h1></div><div class="kpi"><div class="card ${pv ? "warn" : ""}"><div class="m">IDs to verify</div><h2>${pv}</h2></div><div class="card ${pl ? "warn" : ""}"><div class="m">Listings to review</div><h2>${pl}</h2></div><div class="card ${S.disp.length ? "warn" : ""}"><div class="m">Open issues</div><h2>${S.disp.length}</h2></div><div class="card"><div class="m">Active rentals</div><h2>${act}</h2></div><div class="card"><div class="m">Live listings</div><h2>${live().length}</h2></div><div class="card"><div class="m">Commission earned</div><h2>${M(com)}</h2></div></div>
<div class="card" style="padding:4px 16px"><button class="lk" data-a="go" data-s="admin">${ic("shield")}Verification queue${pv + pl ? `<span class="bd a" style="margin-left:auto">${pv + pl}</span>` : `<span class="go">${ic("fwd")}</span>`}</button><button class="lk" data-a="go" data-s="disp">${ic("alert")}Reported issues${S.disp.length ? `<span class="bd a" style="margin-left:auto">${S.disp.length}</span>` : `<span class="go">${ic("fwd")}</span>`}</button><button class="lk" data-a="go" data-s="abook">${ic("list")}All bookings<span class="go">${ic("fwd")}</span></button><button class="lk" data-a="agree" data-i="terms">${ic("doc")}Terms, privacy and agreements<span class="go">${ic("fwd")}</span></button></div>
<div class="sec"><h2>Latest bookings</h2><button class="lnk" data-a="go" data-s="abook">See all</button></div>${S.bookings
    .slice(-3)
    .reverse()
    .map((b) => bcard(b, "a"))
    .join("")}
<div class="sec"><h2>Listings on the map</h2><button class="lnk" data-a="mapgo">Open map</button></div><div class="card mapc">${mapSVG(live(), null)}</div>`;
};
