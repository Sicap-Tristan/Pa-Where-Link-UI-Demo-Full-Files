/* User actions: sign-up, verify, book, pay, accept, release, return, review */
const A = {
  go: (i, t) => go(t.dataset.s),
  back: () => {
    const pv = H.pop();
    if (pv) {
      S.ui = pv;
      render();
    } else {
      const u = S.me && U(S.me);
      go(u ? "home" : "landing");
    }
  },
  login: (i) => {
    S.me = i;
    H = [];
    go("home");
  },
  home: () => {
    H = [];
    go(S.me ? "home" : "landing");
  },
  catgo: (i) => {
    S.cat = i;
    S.ev = "list";
    go("search");
  },
  mapgo: () => {
    S.ev = "map";
    go("search");
  },
  logout: () => {
    S.me = null;
    H = [];
    go("landing");
  },
  cat: (i) => {
    S.cat = i;
    $$(".ch[data-a=cat]").forEach((c) => c.classList.toggle("on", c.dataset.i === i));
    $("#res").innerHTML = results();
  },
  detail: (i) => go("detail", { id: i }),
  book: (i) => {
    T.bk = null;
    T.ag = 0;
    go("book", { id: i });
  },
  pm: (i) => {
    T.pm = i;
    render();
  },
  dlv: (i) => {
    T.bk.del = +i;
    render();
  },
  pick: (i, t) => pick(t.dataset.k, t.dataset.m === "1", t.dataset.c),
  user: (i) => go("user", { id: i }),
  ev: (i) => {
    S.ev = i;
    $$(".seg button").forEach((b) => b.classList.toggle("on", b.dataset.i === i));
    $("#res").innerHTML = results();
    save();
  },
  sel: (i) => {
    S.sel = i;
    const r = $("#res");
    if (r) r.innerHTML = results();
    else {
      S.ev = "map";
      go("search");
    }
  },
  agree: (i, t) => go("agree", { id: i, b: t.dataset.b }),
  agt: (i) => {
    S.ui.p.id = i;
    render();
  },
  agsheet: (i) => modal(`${agHTML(i)}<button class="b" data-a="mc">Close</button>`),
  avatar: () =>
    pick("av", 0, "", () => {
      const u = U(S.me);
      u.av = T.av[0];
      T.av = [];
      toast("Profile photo updated");
      render();
    }),
  otp: () => {
    const v = T.v,
      p = $("#v-ph").value.trim();
    if (p.replace(/\D/g, "").length < 10) return toast("Enter your 11-digit mobile number");
    v.phone = p;
    v.sent = 1;
    render();
    toast("Demo: your code is 123456");
  },
  otpOk: () => {
    if ($("#v-otp").value.trim() !== "123456")
      return toast("That code doesn’t match. Demo code: 123456");
    T.v.n = 2;
    T.v.ok = 1;
    render();
  },
  vNext: (i) => {
    if (!(T[i] || [])[0]) return toast("Add the photo first");
    if (i === "vid") T.v.idt = $("#v-idt").value;
    T.v.n++;
    render();
  },
  vBack: () => {
    T.v.n = Math.max(1, T.v.n - 1);
    render();
  },
  vSub: () => {
    if (!$("#v-ag").checked) return toast("Please give your consent first");
    const u = U(S.me),
      v = T.v;
    u.phone = v.phone;
    u.addr = { br: $("#v-br").value, st: $("#v-st").value.trim() };
    u.ver = {
      idt: v.idt,
      phone: 1,
      id: (T.vid || [])[0],
      self: (T.vself || [])[0],
      at: new Date().toISOString().slice(0, 10),
    };
    u.st = "pending";
    T.v = null;
    T.vid = [];
    T.vself = [];
    H = [];
    toast("Submitted. Our admin will review it.");
    go("profile");
  },
  mc: () => modal(""),
  mb: () => {
    modal("");
    H = [];
    go("bookings");
  },
  signup: () => {
    const n = $("#f-name").value.trim(),
      e = $("#f-email").value.trim();
    if (!n || !e) return toast("Enter your name and email");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return toast("Enter a valid email address");
    if (S.users.some((x) => x.email.toLowerCase() === e.toLowerCase()))
      return toast("That email already has an account. Log in instead.");
    if (!$("#f-ag").checked) return toast("Please agree to the terms first");
    const u = {
      id: "u" + S.seq++,
      name: n,
      email: e,
      role: $("#f-role").value,
      st: "unverified",
      since: "Dec 2026",
    };
    S.users.push(u);
    S.me = u.id;
    H = [];
    T.v = null;
    S.ui = { s: "home", p: {} };
    go("verify");
    toast("Account created. Now verify your ID.");
  },
  pay: (i) => {
    if (!T.ag) return toast("Please agree to the rental agreement first");
    const b = T.bk,
      lx = L(i);
    if (lx && lx.dl === false) b.del = 0;
    if (lx && !(isGen(lx) && lx.fp !== false)) b.fuel = 0;
    if (!b || !b.s || !b.e || b.e < b.s)
      return toast("The return date must be on or after the pick-up date");
    if (b.s < TODAY) return toast("Pick-up can’t be in the past");
    if (nd(b) > 30) return toast("Bookings can be up to 30 days");
    if (clash(i, b.s, b.e))
      return toast("Those dates are already booked. Pick days that aren’t red on the calendar.");
    S.bookings.push({
      id: "b" + S.seq++,
      l: i,
      r: S.me,
      s: b.s,
      e: b.e,
      del: b.del ? 1 : 0,
      fuel: b.fuel ? 1 : 0,
      st: "requested",
      pre: [],
      post: [],
    });
    modal(
      `<div class="ok">${ic("check")}</div><h2 style="text-align:center">Booking sent</h2><p class="m" style="text-align:center">Paid with ${T.pm || "GCash"}. The owner will confirm shortly. Your ${M(DEP)} deposit comes back within 3 days of a clean return.</p><button class="b" data-a="mb">View my bookings</button>`,
    );
    T.bk = null;
    save();
  },
  accept: (i) => {
    const b = B(i);
    if (
      S.bookings.some(
        (x) =>
          x.id !== i &&
          x.l === b.l &&
          ["confirmed", "active"].includes(x.st) &&
          b.s <= x.e &&
          b.e >= x.s,
      )
    )
      return toast("You already accepted a booking for those dates. Decline this one.");
    b.st = "confirmed";
    toast("Booking accepted");
    render();
  },
  decline: (i) => {
    B(i).st = "declined";
    toast("Request declined. The renter is refunded in full.");
    render();
  },
  release: (i) => {
    T.pre = [];
    modal(
      `<h2>Release equipment</h2><p class="m">Add pre-rental condition photos.</p>${up("pre", "Add photos", 1)}<button class="b" data-a="doRel" data-i="${i}">Confirm handover</button><button class="b g" data-a="mc">Cancel</button>`,
    );
  },
  doRel: (i) => {
    if (!(T.pre || []).length) return toast("Add at least one photo");
    const b = B(i);
    b.pre = T.pre;
    T.pre = [];
    b.st = "active";
    modal("");
    toast("Equipment released");
    render();
  },
  ret: (i) => {
    T.post = [];
    modal(
      `<h2>Confirm return</h2><p class="m">Add post-rental photos after inspection.</p>${up("post", "Add photos", 1)}<button class="b" data-a="doRet" data-i="${i}">Complete rental</button><button class="b g" data-a="mc">Cancel</button>`,
    );
  },
  doRet: (i) => {
    if (!(T.post || []).length) return toast("Add at least one photo");
    const b = B(i);
    b.post = T.post;
    T.post = [];
    b.st = "completed";
    b.done = TODAY;
    modal("");
    toast(
      "Rental completed. Payout added. The deposit is refunded within 3 days unless an issue is reported within 24 hours.",
    );
    render();
  },
  review: (i) => {
    T.star = 5;
    T.rb = i;
    modal(
      `<h2>Leave a review</h2><div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button class="on" data-a="star" data-i="${n}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}</div><label>Your experience<textarea class="in" id="r-t" placeholder="Was the unit as described?"></textarea></label><button class="b" data-a="doRev">Submit review</button><button class="b g" data-a="mc">Cancel</button>`,
    );
  },
  star: (i) => {
    T.star = +i;
    $$(".stars button").forEach((s) => s.classList.toggle("on", +s.dataset.i <= T.star));
  },
  doRev: () => {
    const b = B(T.rb);
    S.reviews.push({
      id: "r" + S.seq++,
      l: b.l,
      b: b.id,
      u: S.me,
      n: T.star || 5,
      t: $("#r-t").value.trim() || "Great rental.",
      d: new Date().toISOString().slice(0, 10),
    });
    modal("");
    toast("Thanks for your review");
    render();
  },
  saveL: () => {
    const n = $("#n-name").value.trim(),
      r = +$("#n-rate").value,
      sn = $("#n-sn").value.trim();
    if (!n || !r) return toast("Add a model name and a daily rate");
    if (n.length > 60) return toast("Keep the model name under 60 characters");
    if (r < 100 || r > 50000) return toast("Set a daily rate between ₱100 and ₱50,000");
    if (!sn) return toast("Add the serial number");
    if (!(T.ph || []).length) return toast("Add at least one photo");
    if (!$("#n-ag").checked) return toast("Please agree to the Owner Listing Agreement");
    const br = $("#n-br").value,
      g = GEO[br] || [13.6236, 123.1866],
      c = $("#n-cat").value;
    S.listings.push({
      id: "l" + S.seq++,
      o: S.me,
      name: n,
      cat: c,
      cap: $("#n-cap").value || "—",
      fuel: c === "Generators" ? "Gasoline" : c === "Solar" ? "Solar" : "Battery",
      cond: ["Like new", "Good", "Fair"].includes($("#n-cond").value) ? $("#n-cond").value : "Good",
      rate: r,
      br,
      pk: $("#n-pk").value.trim(),
      sn,
      ll: [g[0] + (Math.random() - 0.5) * 0.002, g[1] + (Math.random() - 0.5) * 0.002],
      st: "pending",
      dl: $("#n-dl").checked,
      fp: $("#n-fp").checked,
      kind: c === "Solar" ? "solar" : "box",
      ph: T.ph,
    });
    T.ph = [];
    {
      const me = U(S.me);
      if (me && me.role === "renter") me.role = "owner";
    }
    toast("Submitted. An admin will verify it.");
    H = [];
    go("equip");
  },
  apU: (i) => {
    U(i).st = "verified";
    toast("ID approved");
    render();
  },
  rjU: (i) => {
    U(i).st = "unverified";
    toast("Verification rejected. The user can try again.");
    render();
  },
  apL: (i) => {
    L(i).st = "active";
    toast("Listing approved");
    render();
  },
  rjL: (i) => {
    L(i).st = "rejected";
    toast("Listing rejected");
    render();
  },
  wd: () => {
    const n = bal();
    if (n <= 0) return toast("No balance to withdraw");
    S.pay.push({ u: S.me, n, d: new Date().toISOString().slice(0, 10) });
    toast(M(n) + " sent to GCash (demo)");
    render();
  },
  emailLogin: () => {
    const e = $("#l-email").value.trim().toLowerCase(),
      u = S.users.find((x) => x.email.toLowerCase() === e);
    if (!u) return toast("No account with that email. Try a demo account.");
    A.login(u.id);
  },
  cancel: (i) => {
    B(i).st = "cancelled";
    toast("Booking cancelled. Your payment is refunded.");
    render();
  },
  fav: (i) => {
    const k = S.fav.indexOf(i);
    k < 0 ? S.fav.push(i) : S.fav.splice(k, 1);
    toast(k < 0 ? "Saved" : "Removed from saved");
    render();
  },
  chat: (i) => go("chat", { id: i }),
  send: (i) => {
    const v = $("#c-t").value.trim();
    if (!v) return;
    S.msgs.push({ k: i, f: S.me, t: v, d: Date.now() });
    render();
    $("#c-t").focus();
  },
  report: (i) => {
    T.rp = [];
    T.rb = i;
    modal(
      `<h2>Report an issue</h2><label>What happened?<textarea class="in" id="rp-t" placeholder="Describe the problem"></textarea></label>${up("rp", "Add photos as evidence", 1)}<button class="b" data-a="doRep">Send report</button><button class="b g" data-a="mc">Cancel</button>`,
    );
  },
  doRep: () => {
    const v = $("#rp-t").value.trim();
    if (!v) return toast("Describe the issue first");
    S.disp.push({ id: "d" + S.seq++, b: T.rb, u: S.me, t: v, ph: T.rp || [] });
    T.rp = [];
    modal("");
    toast("Report sent to the admin");
    render();
  },
  resolve: (i) => {
    S.disp = S.disp.filter((d) => d.id !== i);
    toast("Marked resolved");
    render();
  },
  rateR: (i) => {
    T.star = 5;
    T.rb = i;
    modal(
      `<h2>Rate this renter</h2><div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button class="on" data-a="star" data-i="${n}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}</div><button class="b" data-a="doRR">Submit rating</button><button class="b g" data-a="mc">Cancel</button>`,
    );
  },
  doRR: () => {
    S.rr.push(T.rb);
    modal("");
    toast("Thanks, rating saved");
    render();
  },
  saveP: () => {
    const u = U(S.me);
    u.name = $("#p-n").value.trim() || u.name;
    u.phone = $("#p-ph").value.trim();
    u.bio = $("#p-bio").value.trim();
    u.addr = { br: $("#p-br").value, st: $("#p-st").value.trim() };
    toast("Profile saved");
    render();
  },
  reset: () => {
    S = seed();
    H = [];
    Object.keys(T).forEach((k) => delete T[k]);
    toast("Demo data reset");
    render();
  },
  view: (i) => {
    VIEW = i;
    ls.set("pw4-view", i);
    layout();
    render();
  },
};
