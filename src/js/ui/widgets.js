/* Agreement viewer, map card, verification steps, small widgets */
const agHTML = (k, b) => {
  if (k === "basis")
    return `<div class="card f"><h2>Legal basis</h2><p class="m">The Philippine laws each clause is built on.</p>${AG.basis.map((x) => `<div><b style="color:var(--navy)">${x[0]}</b><div style="font-size:14px;margin-top:4px">${x[1]}</div><div class="m" style="margin-top:4px">Used in: ${x[2]}</div></div>`).join("")}<p class="m">${AG.note}</p></div>`;
  const a = AG[k],
    bk = b && k === "renter" && B(b);
  let kv = "";
  if (bk) {
    const l = L(bk.l),
      o = U(l.o),
      r = U(bk.r);
    kv = `<div class="kv"><span>Owner</span><b>${esc(o.name)}</b><span>Renter</span><b>${esc(r.name)}</b><span>Equipment</span><b>${esc(l.name)}</b><span>Serial no.</span><b>${esc(l.sn || "On the unit")}</b><span>Dates</span><b>${bk.s} to ${bk.e}</b><span>Daily rate</span><b>${M(l.rate)}</b><span>Rental fee</span><b>${M(rent(bk))}</b><span>Booking fee</span><b>${M(BKF)}</b><span>Invoice no.</span><b>PWL-2026-${String(bk.id).replace(/\D/g, "").padStart(6, "0")} (demo)</b><span>Deposit</span><b>${M(DEP)}</b><span>Handover</span><b>${bk.del ? "Delivery and setup, " + M(DELF) : "Pickup at " + esc(l.br) + ", Naga City"}</b><span>Fuel package</span><b>${bk.fuel ? "Yes, " + M(FUELF) + " a day" : "No"}</b><span>Signed</span><b>${bk.st === "requested" ? "By the renter; waiting for the owner" : "Electronically by both parties"}</b></div>`;
  }
  return `<div class="card f"><h2>${a.title}</h2>${kv}<p style="font-size:14px">${a.intro}</p><ol class="cl">${a.c.map((x) => `<li><b>${x[0]}.</b> ${x[1]}</li>`).join("")}</ol><p class="m">${AG.note}</p></div>`;
};
const mcard = (l) =>
  `<div class="card mapc"><div style="padding:6px 8px"><b>Pickup area</b> <span class="m">${esc(l.br)}, Naga City · approximate area. The exact pickup spot is shared once the owner confirms.</span></div>${mapSVG([l], l.id, 1)}<div style="padding:10px 6px 4px"><a class="b g sm" href="${gm(l.ll || GEO[l.br] || [13.6236, 123.1866])}" target="_blank" rel="noopener">${ic("ext")}Open in Google Maps</a></div></div>`;
const mapView = (r) => {
  const sel = r.find((l) => l.id === S.sel) || r[0];
  return `<div class="mapw"><div class="card mapc">${mapSVG(r, sel && sel.id)}<div class="m" style="padding:8px 6px 2px">Tap a pin. Pins show the pickup area; the exact address is shared after the owner confirms.</div></div>${sel ? lcard(sel) : '<p class="m">Nothing matches your search.</p>'}</div>`;
};
const vsteps = (n) =>
  `<div class="steps">${["Mobile", "ID", "Selfie", "Address"].map((x, i) => `<div class="st ${n > i + 1 ? "done" : n === i + 1 ? "on" : ""}"><b>${n > i + 1 ? ic("check") : i + 1}</b><span>${x}</span></div>`).join("")}</div>`;
const brSel = (id, v) =>
  `<select class="in" id="${id}">${BR.map((b) => `<option ${b === v ? "selected" : ""}>${b}</option>`).join("")}</select>`;
const live = () => S.listings.filter((l) => l.st === "active");
const mini = (l) =>
  `<button class="card mini own" data-a="detail" data-i="${l.id}">${pic(l, 56, "sm")}<span style="flex:1;min-width:0"><b style="display:block;color:var(--navy)">${esc(l.name)}</b><span class="m">${esc(l.br)} · ${M(l.rate)} / day</span></span>${bd(l.st === "active" ? "Live" : l.st === "pending" ? "In review" : "Rejected", l.st === "active" ? "t" : "a")}</button>`;
const CATI = {
  Generators: ["bolt", "#FDE7B0"],
  "Power stations": ["box", "#D7EEEB"],
  Solar: ["star", "#FFF1C9"],
};
const isGen = (l) => l.cat === "Generators",
  allIn = (l) => l.rate + (l.dl !== false ? DELF : 0) + (isGen(l) && l.fp !== false ? FUELF : 0);
