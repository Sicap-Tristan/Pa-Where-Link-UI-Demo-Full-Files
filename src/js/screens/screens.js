/* All other screens (22 in total) */
const SC = {
  landing:
    () => `<div class="heroL">${LOGO.replace("<svg ", '<svg class="lg" ')}<p class="m2" style="font-weight:600;color:#F4B63A;letter-spacing:.04em">NAGA CITY’S BACKUP POWER MARKETPLACE</p><h1>Let’s make Naga outage-proof.</h1><p style="opacity:.9">Connecting Naga City to reliable backup power. Rent an inverter generator or a power station from a verified neighbor by the day, picked up or delivered and set up at your home or shop.</p><div class="row" style="gap:12px"><button class="b" data-a="go" data-s="search">${ic("search")}Find equipment</button><button class="b cr" data-a="go" data-s="signup">${ic("user")}Create account</button></div></div>
<div class="sec"><h2>Available now</h2><button class="lnk" data-a="go" data-s="search">See all</button></div><div class="hs">${live().map(lcard).join("")}</div>
<h2>How it works</h2><div class="steps2">${[
      ["Find", "Search by type or on the map, and check the owner’s verified badge and reviews."],
      ["Book and pay", "Pick your dates and pay with GCash or Maya, plus a refundable deposit."],
      [
        "Pick up or get it delivered",
        "Collect it, or have the owner deliver and set it up. Sign the agreement and take photos together.",
      ],
      ["Return", "Bring it back, confirm with photos, and get your deposit back."],
    ]
      .map(
        (x, i) =>
          `<div class="card s2"><b class="n">${i + 1}</b><div><b style="color:var(--navy)">${x[0]}</b><div class="m">${x[1]}</div></div></div>`,
      )
      .join("")}</div>
<h2>Safe by design</h2><div class="safe">${[
      ["shield", "Every owner and renter is ID-verified"],
      ["wallet", "A refundable GCash deposit on every rental"],
      ["doc", "A signed rental agreement"],
      ["cam", "Door-to-door delivery and setup"],
    ]
      .map((x) => `<div class="card">${ic(x[0])}<b style="font-size:14px">${x[1]}</b></div>`)
      .join("")}</div>
<div class="card f"><h2>Own a generator? Keep 90% of every rental.</h2><p>Most generators sit idle 15 to 20 days a month. A 2-day rental at ${M(1500)} a day earns you ${M(2700)} after our 10% fee.</p><button class="b" data-a="go" data-s="signup">List your equipment</button></div>
<div class="card f"><h2>Try the demo</h2><p class="m">Log in as a renter, an owner or the admin to see each side of the app.</p><button class="b g" data-a="go" data-s="login">Log in with a demo account</button></div>
<div class="foot"><button type="button" class="lnk" data-a="agsheet" data-i="terms">Terms of Use</button> · <button type="button" class="lnk" data-a="agsheet" data-i="privacy">Privacy Notice</button> · <button type="button" class="lnk" data-a="agsheet" data-i="renter">Rental Agreement</button> · <button type="button" class="lnk" data-a="agsheet" data-i="owner">Owner Agreement</button><br>Pa-Where Link · Group 4 (TwoTimesTwo) · Supports SDG 7: Affordable and Clean Energy</div>`,
  home: () => {
    const r = U(S.me).role;
    return r === "owner" ? homeO() : r === "admin" ? homeA() : homeR();
  },
  login: () =>
    `<div class="hero">${LOGO}<h1>Pa-Where Link</h1><p class="m" style="max-width:300px">Backup power from verified neighbors in Naga City.</p></div><div class="card f"><label>Email<input class="in" id="l-email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></label><label>Password<input class="in" id="l-pw" type="password" placeholder="Demo: any password"></label><button class="b" data-a="emailLogin">Log in</button><button class="b g" data-a="go" data-s="signup">Create account</button></div><div class="sec"><h2>Demo accounts</h2><span class="m">Tap to sign in</span></div><div class="f" style="gap:10px">${S.users.map((u) => `<button class="card acc" data-a="login" data-i="${u.id}"><span class="av">${avt(u)}</span><span><b style="display:block;color:var(--navy)">${esc(u.name)}</b><span class="m">${u.role[0].toUpperCase() + u.role.slice(1)}${u.st === "pending" ? " · Verification in review" : u.st === "unverified" ? " · Not verified" : ""}</span></span><span class="go">${ic("fwd")}</span></button>`).join("")}</div>`,
  signup: () =>
    `<h1>Create account</h1><p class="m">Next, you’ll verify your ID. It takes about 2 minutes.</p><div class="card f"><label>Full name<input class="in" id="f-name" autocomplete="name"></label><label>Email<input class="in" id="f-email" type="email" inputmode="email" autocomplete="email"></label><label>Password<input class="in" id="f-pw" type="password" autocomplete="new-password"></label><label>I mainly want to<select class="in" id="f-role"><option value="renter">Rent equipment</option><option value="owner">List my equipment</option></select><span class="m" style="display:block;margin-top:4px">Every account can rent and list equipment. This only sets your Home page.</span></label><label class="ck"><input type="checkbox" id="f-ag"> <span>I agree to the <button type="button" class="lnk" data-a="agsheet" data-i="terms">Terms of Use</button> and the <button type="button" class="lnk" data-a="agsheet" data-i="privacy">Privacy Notice</button>, and to Pa-Where Link using my data to run my account, under the Data Privacy Act.</span></label>${PH() ? "" : '<button class="b" data-a="signup">Create account</button>'}</div>`,
  search: () =>
    `<div class="sp" style="align-items:flex-end"><div><p class="m">${S.me ? hi() + ", " + esc(U(S.me).name.split(" ")[0]) : "Naga City"}</p><h1>Backup power near you</h1></div><div class="seg"><button class="${S.ev !== "map" ? "on" : ""}" data-a="ev" data-i="list" aria-label="List view">${ic("grid")}${PH() ? "" : "List"}</button><button class="${S.ev === "map" ? "on" : ""}" data-a="ev" data-i="map" aria-label="Map view">${ic("map")}${PH() ? "" : "Map"}</button></div></div><div class="srch">${ic("search")}<input class="in" id="q" type="search" placeholder="Search a model or barangay" value="${esc(S.q)}" data-in="q" aria-label="Search"></div><div class="chips">${["All", "Saved", ...CT].map((c) => `<button class="ch ${S.cat === c ? "on" : ""}" data-a="cat" data-i="${c}">${c === "Saved" ? "♥ Saved" : c}</button>`).join("")}</div><div id="res">${results()}</div>`,
  detail: (id) => {
    const l = L(id),
      o = U(l.o),
      rv = S.reviews.filter((x) => x.l === id);
    return `<div class="two"><div>${pic(l, PH() ? 240 : 300)}${
      l.ph.length > 1
        ? `<div class="pv">${l.ph
            .slice(1)
            .map((s) => `<img class="th" src="${s}" alt="More photos">`)
            .join("")}</div>`
        : ""
    }${PH() ? "" : `<div style="height:16px"></div>` + mcard(l)}</div><div class="f"><div><h1>${esc(l.name)}</h1><div class="m loc">${ic("pin")}${esc(l.br)}, Naga City · ${KM[l.br] || 2} km away</div></div><button class="card row own" data-a="user" data-i="${o.id}"><span class="av" style="width:52px;height:52px">${avt(o)}</span><span style="flex:1;min-width:0"><b style="display:block">${esc(o.name)}</b><span class="m">${avg(id) ? "★ " + avg(id) + " (" + rv.length + " review" + (rv.length > 1 ? "s" : "") + ")" : "New on Pa-Where Link"} · View profile</span></span>${vbadge(o)}</button><div class="chips"><span class="ch">${esc(l.fuel)}</span><span class="ch">${esc(l.cat)}</span><span class="ch">${esc(l.cap)}</span><span class="ch">${esc(l.cond || "Good")} condition</span></div><div class="card"><b>Pickup or delivery</b><div class="m" style="margin-top:6px">Pick it up for free, or get door-to-door delivery and setup anywhere in Naga City for ${M(DELF)}.${isGen(l) ? ` Add the fuel package for ${M(FUELF)} a day: the unit comes with a full tank and you don’t need to refuel.` : ""}</div></div><div class="card"><b>What is covered</b><div class="m" style="margin-top:6px">ID-checked owner · Refundable ${M(DEP)} deposit · <button class="lnk" data-a="agsheet" data-i="renter">Rental agreement</button> · Photo log at release and return · Serial no. ${esc(l.sn || "recorded at pickup")}</div></div>${cal(id)}${PH() ? mcard(l) : ""}${PH() ? "" : ctaDetail(id)}</div></div><h2>Reviews</h2>${rv.map((r) => `<div class="card"><b style="color:#B07A12">${stars(r.n)}</b> <span class="m">${esc(U(r.u) ? U(r.u).name : "Renter")} · ${esc(r.d)}</span><div>${esc(r.t)}</div></div>`).join("") || '<p class="m">No reviews yet.</p>'}`;
  },
  book: (id) => {
    const l = L(id),
      b = T.bk || (T.bk = defBk(id)),
      n = nd(b),
      r = l.rate * n,
      df = b.del ? DELF : 0,
      ff = b.fuel ? FUELF * n : 0,
      me = U(S.me),
      ad = me.addr || {};
    return `<h1>Confirm and pay</h1><div class="two"><div class="f"><div class="card row">${pic(l, 72, "sm")}<div><b>${esc(l.name)}</b><div class="m">${esc(l.br)} · Owner ${esc(U(l.o).name)}</div></div></div>${cal(id)}</div><div class="card f"><div class="row" style="gap:10px;align-items:stretch"><label style="flex:1;min-width:0">Pick-up<input class="in" type="date" id="d-s" value="${b.s}" min="${TODAY}" data-in="dates"></label><label style="flex:1;min-width:0">Return<input class="in" type="date" id="d-e" value="${b.e}" min="${b.s}" data-in="dates"></label></div>${clash(id, b.s, b.e) ? `<div class="m" style="color:#C62828">Those dates overlap another booking (red on the calendar). Pick other days.</div>` : ""}<b>How do you want it?</b><div class="chips" style="margin:0;padding:0"><button class="ch ${!b.del ? "on" : ""}" data-a="dlv" data-i="0">Pick up (free)</button><button class="ch ${b.del ? "on" : ""}" data-a="dlv" data-i="1">Delivery +${M(DELF)}</button></div>${b.del ? `<div class="m">Delivered to ${esc((ad.st ? ad.st + ", " : "") + (ad.br || "your address"))}, Naga City. The owner sets it up and shows you how to run it.</div>` : `<div class="m">Pick up at ${esc(l.br)}, Naga City. The exact address appears once the owner confirms.</div>`}${isGen(l) ? `<label class="ck"><input type="checkbox" data-in="fuel" ${b.fuel ? "checked" : ""}> <span>Add the fuel package, +${M(FUELF)} a day: comes with a full tank, no refueling needed.</span></label>` : ""}<b>Pay with</b><div class="chips" style="margin:0;padding:0"><button class="ch ${T.pm !== "Maya" ? "on" : ""}" data-a="pm" data-i="GCash">GCash</button><button class="ch ${T.pm === "Maya" ? "on" : ""}" data-a="pm" data-i="Maya">Maya</button></div><div class="sp"><span>${M(l.rate)} × ${n} day${n > 1 ? "s" : ""}</span><b>${M(r)}</b></div>${b.del ? `<div class="sp"><span>Delivery and setup</span><b>${M(df)}</b></div>` : ""}${b.fuel ? `<div class="sp"><span>Fuel package × ${n} day${n > 1 ? "s" : ""}</span><b>${M(ff)}</b></div>` : ""}<div class="sp"><span>Booking fee <span class="m">(non-refundable, covers payment fees)</span></span><b>${M(BKF)}</b></div><div class="sp"><span>Refundable deposit <span class="m">(back within 3 days of a clean return)</span></span><b>${M(DEP)}</b></div><div class="sp big" style="border-top:1px solid #EEE6D2;padding-top:10px"><b>Total due</b><b>${M(r + df + ff + BKF + DEP)}</b></div><label class="ck"><input type="checkbox" id="agree" data-in="ag" ${T.ag ? "checked" : ""}> <span>I have read and agree to the <button type="button" class="lnk" data-a="agsheet" data-i="renter">Equipment Rental Agreement</button>, including the deposit, damage and safety terms.</span></label>${PH() ? "" : `<button class="b" data-a="pay" data-i="${id}">Pay ${M(r + df + ff + BKF + DEP)} and confirm</button>`}</div></div>`;
  },
  bookings: () =>
    `<h1>My bookings</h1><div class="grid">${
      S.bookings
        .filter((b) => b.r === S.me)
        .map((b) => bcard(b, "r"))
        .join("") || '<p class="m">No bookings yet.</p>'
    }</div>`,
  dash: () =>
    `<div><p class="m">${hi()}</p><h1>Hi, ${esc(U(S.me).name.split(" ")[0])}</h1></div><div class="stats"><div class="card"><div class="m">Listings</div><h2>${mine().length}</h2></div><div class="card"><div class="m">Requests</div><h2>${obs().filter((b) => b.st === "requested").length}</h2></div><div class="card"><div class="m">Earned</div><h2>${M(earn())}</h2></div></div><button class="card sp own" data-a="go" data-s="payouts"><span><span class="m" style="display:block">Available balance</span><b style="font-size:22px;color:var(--navy)">${M(bal())}</b></span><span class="bd n">${ic("wallet")}Payouts</span></button>${S.bookings.some((b) => b.r === S.me) ? `<button class="card sp own" data-a="go" data-s="bookings"><b>My rentals</b><span class="go">${ic("fwd")}</span></button>` : ""}<h2>Bookings on your equipment</h2><div class="grid">${
      obs()
        .map((b) => bcard(b, "o"))
        .join("") || '<p class="m">No bookings yet.</p>'
    }</div>`,
  equip: () =>
    `<div class="sp"><h1>My equipment</h1><button class="b sm" data-a="go" data-s="${U(S.me).st === "verified" ? "newl" : "verify"}">${ic("plus")}List</button></div><div class="grid">${mine()
      .map(
        (l) =>
          `<div class="card lc">${pic(l, 140)}<div class="meta"><h3>${esc(l.name)}</h3><div class="m">${esc(l.cap)} · ${M(l.rate)} / day · ${esc(l.br)}</div><div class="m">Serial no. ${esc(l.sn || "—")}</div><div style="margin-top:6px">${bd(l.st === "active" ? "Active" : l.st === "pending" ? "Pending verification" : "Rejected", l.st === "active" ? "t" : "a")}</div></div></div>`,
      )
      .join("")}</div>`,
  newl: () =>
    `<h1>List equipment</h1><div class="card f"><label>Model name<input class="in" id="n-name" placeholder="e.g. Honda EU22i"></label><label>Category<select class="in" id="n-cat">${CT.map((c) => `<option>${c}</option>`).join("")}</select></label><label>Capacity<input class="in" id="n-cap" placeholder="e.g. 2.2 kVA"></label><label>Condition<select class="in" id="n-cond"><option>Like new</option><option selected>Good</option><option>Fair</option></select></label><label>Daily rate (₱)<input class="in" id="n-rate" type="number" inputmode="numeric" min="100" placeholder="1500"></label><label class="ck"><input type="checkbox" id="n-dl" checked> <span>I can deliver and set up within Naga City (${M(DELF)} delivery fee)</span></label><label class="ck"><input type="checkbox" id="n-fp" checked> <span>For generators: offer the fuel package (${M(FUELF)} a day)</span></label><label>Serial number<input class="in" id="n-sn" placeholder="From the unit’s rating plate"></label><label>Pickup barangay${brSel("n-br", (U(S.me).addr || {}).br)}</label><label>Pickup street, purok or landmark<input class="in" id="n-pk" value="${esc((U(S.me).addr || {}).st || "")}"></label>${up("ph", "Add photos of your unit (up to 4)", 1)}<div class="m">Include a photo of the serial number plate. An admin reviews every listing.</div><label class="ck"><input type="checkbox" id="n-ag"> <span>I agree to the <button type="button" class="lnk" data-a="agsheet" data-i="owner">Owner Listing Agreement</button>.</span></label>${PH() ? "" : `<button class="b" data-a="saveL">Submit for verification</button>`}</div>`,
  payouts: () =>
    `<h1>Payouts</h1><div class="bal"><div class="m2">Available balance</div><h1>${M(bal())}</h1><button class="b" data-a="wd">Withdraw to GCash</button></div><p class="m">You keep 90% of every rental, delivery and fuel package. Earnings reach your GCash within 3 business days after each return is confirmed.</p><h2>History</h2>${done()
      .map(
        (b) =>
          `<div class="card sp"><div><b>${esc(L(b.l).name)}</b><div class="m">${b.e} · ${M(bkTotal(b))} less 10% fee${b.res && b.res.ded ? " + " + M(b.res.ded) + " from the deposit" : ""}</div></div><b>${M(bkTotal(b) * 0.9 + (b.res ? b.res.ded : 0))}</b></div>`,
      )
      .join("")}${S.pay
      .filter((p) => p.u === S.me)
      .map(
        (p) =>
          `<div class="card sp"><div><b>Withdrawal to GCash</b><div class="m">${esc(p.d)}</div></div><b>−${M(p.n)}</b></div>`,
      )
      .join("")}`,
  admin: () => {
    const us = S.users.filter((u) => u.st === "pending"),
      ls = S.listings.filter((l) => l.st === "pending");
    return `<h1>Verification queue</h1><div class="grid">${us
      .map((u) => {
        const v = u.ver || {},
          a = u.addr || {};
        return `<div class="card"><div class="row"><div class="av">${avt(u)}</div><div><b>${esc(u.name)}</b><div class="m">${u.role} · submitted ${v.at || "today"}</div></div></div><div class="kv" style="margin-top:10px"><span>Mobile</span><b>${esc(u.phone || "—")} ${v.phone ? "✓ code confirmed" : ""}</b><span>ID type</span><b>${esc(v.idt || "—")}</b><span>Address</span><b>${esc((a.st ? a.st + ", " : "") + (a.br || "—"))}</b></div><div class="vimg"><div>${v.id ? `<img src="${v.id}" alt="ID photo">` : "ID photo"}</div><div>${v.self ? `<img src="${v.self}" alt="Selfie with ID">` : "Selfie with ID"}</div></div><p class="m" style="margin-top:8px">Check that the name matches the ID and the selfie matches the ID photo.</p><div class="acts"><button class="b sm t2" data-a="apU" data-i="${u.id}">Approve</button><button class="b sm g" data-a="rjU" data-i="${u.id}">Reject</button></div></div>`;
      })
      .join(
        "",
      )}${ls.map((l) => `<div class="card">${pic(l, 130)}<h3 style="margin-top:10px">${esc(l.name)}</h3><div class="m">Listing by ${esc(U(l.o).name)} · ${M(l.rate)} / day · Serial no. ${esc(l.sn || "—")} · ${esc(l.br)}</div><div class="acts"><button class="b sm t2" data-a="apL" data-i="${l.id}">Approve</button><button class="b sm g" data-a="rjL" data-i="${l.id}">Reject</button></div></div>`).join("")}</div>${us.length + ls.length ? "" : '<p class="m">Nothing waiting.</p>'}`;
  },
  abook: () =>
    `<h1>All bookings</h1><div class="grid">${S.bookings.map((b) => bcard(b, "a")).join("")}</div>`,
  profile: () => {
    const u = U(S.me),
      a = u.addr || {};
    return `<div class="pf"><button class="pfav" data-a="avatar" aria-label="Change profile photo"><span class="av big">${avt(u)}</span><span class="cam">${ic("cam")}</span></button><h1 style="margin-top:6px">${esc(u.name)}</h1><div class="m">${u.role[0].toUpperCase() + u.role.slice(1)} · ${a.br ? esc(a.br) + ", Naga City" : "No address yet"}</div>${vbadge(u)}<span class="m">Tap your photo to change it. Renters and owners see it on listings and bookings.</span></div>
${u.st === "unverified" ? `<div class="card f"><div class="row">${ic("shield")}<b>Verify your identity to book or list</b></div><p class="m">Mobile number, a government ID, a selfie and your address. About 2 minutes.</p><button class="b" data-a="go" data-s="verify">Get verified</button></div>` : u.st === "pending" ? `<div class="note">Your verification is with our admin. You’ll get a notification once it’s approved.</div>` : ""}
<div class="card f"><h2>Personal details</h2><label>Full name<input class="in" id="p-n" value="${esc(u.name)}"></label><label>Mobile number<input class="in" id="p-ph" type="tel" inputmode="tel" value="${esc(u.phone || "")}" placeholder="09xx xxx xxxx"></label><label>About you<textarea class="in" id="p-bio" placeholder="A line about you for renters and owners">${esc(u.bio || "")}</textarea></label><h2>Address</h2><label>Barangay${brSel("p-br", a.br)}</label><label>Street, purok or landmark<input class="in" id="p-st" value="${esc(a.st || "")}"></label><p class="m">Others see only your barangay. Your street is shared only for a confirmed booking.</p><button class="b" data-a="saveP">Save changes</button></div>
<div class="card" style="padding:4px 16px"><button class="lk" data-a="user" data-i="${u.id}">${ic("user")}See my public profile<span class="go">${ic("fwd")}</span></button>${u.role === "owner" ? `<button class="lk" data-a="go" data-s="payouts">${ic("wallet")}Payouts<span class="go">${ic("fwd")}</span></button>` : ""}${u.role === "renter" ? `<button class="lk" data-a="go" data-s="${u.st === "verified" ? "newl" : "verify"}">${ic("plus")}List my equipment<span class="go">${ic("fwd")}</span></button>` : ""}${u.role !== "admin" ? `<button class="lk" data-a="go" data-s="bookings">${ic("cal")}My rentals<span class="go">${ic("fwd")}</span></button>` : ""}<button class="lk" data-a="agree" data-i="terms">${ic("doc")}Terms, privacy and agreements<span class="go">${ic("fwd")}</span></button></div>
<button class="b g" data-a="logout">Log out</button><button class="b g" data-a="reset">Reset demo data</button>`;
  },
  user: (id) => {
    const u = U(id),
      a = u.addr || {},
      ls = S.listings.filter((l) => l.o === id && l.st === "active"),
      rv = S.reviews.filter((r) => ls.some((l) => l.id === r.l)),
      av = rv.length ? (rv.reduce((x, r) => x + r.n, 0) / rv.length).toFixed(1) : null;
    return `<div class="pf"><span class="av big">${avt(u)}</span><h1 style="margin-top:6px">${esc(u.name)}</h1>${vbadge(u)}<div class="m">${a.br ? esc(a.br) + ", Naga City" : "Naga City"} · Member since ${u.since || "2026"}</div></div><div class="stats"><div class="card"><div class="m">Listings</div><h2>${ls.length}</h2></div><div class="card"><div class="m">Rating</div><h2>${av ? "★ " + av : "New"}</h2></div><div class="card"><div class="m">Reviews</div><h2>${rv.length}</h2></div></div>${u.bio ? `<div class="card"><b>About</b><div style="margin-top:4px">${esc(u.bio)}</div></div>` : ""}<div class="card"><b>Verified with Pa-Where Link</b><div class="m" style="margin-top:4px">${u.st === "verified" ? "Government ID, selfie, mobile number and address checked by our admin." : "Not verified yet."}</div></div>${ls.length ? `<h2>Equipment</h2><div class="grid">${ls.map(lcard).join("")}</div>` : ""}${rv.length ? `<h2>Reviews</h2>${rv.map((r) => `<div class="card"><b style="color:#B07A12">${stars(r.n)}</b> <span class="m">${esc(U(r.u) ? U(r.u).name : "Renter")} · ${esc(L(r.l).name)}</span><div>${esc(r.t)}</div></div>`).join("")}` : ""}`;
  },
  verify: () => {
    const u = U(S.me),
      v = T.v || (T.v = { n: 1, phone: u.phone || "", sent: 0, idt: "National ID (PhilSys)" });
    let b = "";
    if (v.n === 1)
      b = `<h2>Your mobile number</h2><p class="m">We text a 6-digit code to confirm it’s yours.</p><label>Mobile number<input class="in" id="v-ph" type="tel" inputmode="tel" value="${esc(v.phone)}" placeholder="09xx xxx xxxx"></label>${v.sent ? `<label>6-digit code<input class="in" id="v-otp" inputmode="numeric" maxlength="6" placeholder="Demo code: 123456" autocomplete="one-time-code"></label><button class="b" data-a="otpOk">Confirm number</button><button class="b g" data-a="otp">Send a new code</button>` : `<button class="b" data-a="otp">Send code</button>`}`;
    if (v.n === 2)
      b = `<h2>Your government ID</h2><p class="m">Make sure all four corners and your name are clear.</p><label>ID type<select class="in" id="v-idt">${["National ID (PhilSys)", "Driver’s license", "Passport", "UMID", "Postal ID"].map((x) => `<option ${x === v.idt ? "selected" : ""}>${x}</option>`).join("")}</select></label>${up("vid", "Take or upload a photo of the front of your ID", 0, "environment")}<button class="b" data-a="vNext" data-i="vid">Continue</button>`;
    if (v.n === 3)
      b = `<h2>A selfie with your ID</h2><p class="m">Hold your ID next to your face in good light. Our admin compares it with your ID photo.</p>${up("vself", "Take a selfie holding your ID", 0, "user")}<button class="b" data-a="vNext" data-i="vself">Continue</button>`;
    if (v.n === 4) {
      const a = u.addr || {};
      b = `<h2>Your address</h2><p class="m">Owners use it for pickup, and renters see only the barangay until a booking is confirmed.</p><label>Barangay${brSel("v-br", a.br)}</label><label>Street, purok or landmark<input class="in" id="v-st" value="${esc(a.st || "")}"></label><label class="ck"><input type="checkbox" id="v-ag"> <span>I consent to Pa-Where Link using my ID, selfie and address only to verify me and to run my rentals, under the Data Privacy Act (RA 10173). Read the <button type="button" class="lnk" data-a="agsheet" data-i="privacy">Privacy Notice</button>.</span></label><button class="b" data-a="vSub">Submit for review</button>`;
    }
    return `<h1>Get verified</h1><p class="m">Verified users can book and list. Only our admin sees your ID and selfie.</p>${vsteps(v.n)}<div class="card f">${b}</div>${v.n > 1 ? `<button class="b g" data-a="vBack">Back a step</button>` : ""}`;
  },
  agree: (id, p) => {
    const k = id || "renter";
    return `<div class="chips" style="margin:0;padding:0">${[
      ["renter", "Renter agreement"],
      ["owner", "Owner agreement"],
      ["basis", "Legal basis"],
      ["terms", "Terms of Use"],
      ["privacy", "Privacy Notice"],
    ]
      .map(
        (x) =>
          `<button class="ch ${k === x[0] ? "on" : ""}" data-a="agt" data-i="${x[0]}">${x[1]}</button>`,
      )
      .join("")}</div>${agHTML(k, p && p.b)}`;
  },
  notifs: () =>
    `<h1>Notifications</h1>${
      ntf()
        .map(
          (n) =>
            `<div class="card row"><div class="dot"></div><div style="flex:1">${esc(n[0])}<div class="m">${n[1]}</div></div></div>`,
        )
        .join("") || '<p class="m">You’re all caught up.</p>'
    }`,
  inbox: () => {
    const ks = [...new Set(S.msgs.map((m) => m.k))].filter((k) => {
      const p = part(k);
      return p && (p[0] === S.me || p[1] === S.me);
    });
    return `<h1>Inbox</h1>${
      ks
        .map((k) => {
          const p = part(k),
            m = S.msgs.filter((x) => x.k === k).slice(-1)[0],
            o = p[0] === S.me ? p[1] : p[0];
          return `<button class="card acc" data-a="chat" data-i="${k}"><span class="av">${avt(U(o))}</span><span style="flex:1;min-width:0"><b style="display:block;color:var(--navy)">${esc(U(o).name)}</b><span class="m">${esc(p[2])}</span><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.t)}</span></span></button>`;
        })
        .join("") || '<p class="m">No messages yet. Use Message on a listing or booking.</p>'
    }`;
  },
  chat: (k) => {
    const p = part(k),
      o = p[0] === S.me ? p[1] : p[0];
    return `<div class="row"><div class="av">${avt(U(o))}</div><div><b>${esc(U(o).name)}</b><div class="m">${esc(p[2])}</div></div></div><div class="chat">${
      S.msgs
        .filter((m) => m.k === k)
        .map((m) => `<div class="bub ${m.f === S.me ? "me" : ""}">${esc(m.t)}</div>`)
        .join("") || '<p class="m">Say hello.</p>'
    }</div>${PH() ? "" : composer(k)}`;
  },
  disp: () =>
    `<h1>Reported issues</h1><div class="grid">${S.disp.map((d) => `<div class="card"><b>${esc(L(B(d.b).l).name)}</b><div class="m">Reported by ${esc(U(d.u).name)}</div><div>${esc(d.t)}</div>${d.ph.length ? `<div class="pv">${d.ph.map((s) => `<img class="th" src="${s}" alt="Issue photo">`).join("")}</div>` : ""}<div class="acts"><button class="b sm t2" data-a="resolve" data-i="${d.id}">Review and decide</button></div></div>`).join("") || '<p class="m">No open issues.</p>'}</div>`,
};
