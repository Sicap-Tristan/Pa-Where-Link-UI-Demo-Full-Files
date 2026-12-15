/* Booking card and listing card components */
function bcard(b, as) {
  const l = L(b.l),
    st = {
      requested: ["Awaiting owner", "a"],
      confirmed: ["Confirmed", "t"],
      active: ["In use", "n"],
      completed: ["Completed", "n"],
      declined: ["Declined", "a"],
      cancelled: ["Cancelled", "a"],
    }[b.st];
  let a = "";
  if (as === "r" && b.st === "completed" && !S.reviews.some((r) => r.b === b.id))
    a = `<button class="b sm" data-a="review" data-i="${b.id}">Leave a review</button>`;
  if (as === "o" && b.st === "requested")
    a = `<button class="b sm t2" data-a="accept" data-i="${b.id}">Accept</button><button class="b sm g" data-a="decline" data-i="${b.id}">Decline</button>`;
  if (as === "o" && b.st === "confirmed")
    a = `<button class="b sm" data-a="release" data-i="${b.id}">Release equipment</button><button class="b sm g" data-a="ocancel" data-i="${b.id}">Cancel</button>`;
  if (as === "o" && b.st === "active")
    a = `<button class="b sm" data-a="ret" data-i="${b.id}">Confirm return</button>`;
  if (as === "r" && ["requested", "confirmed"].includes(b.st))
    a += `<button class="b sm g" data-a="cancel" data-i="${b.id}">Cancel</button>`;
  if (as !== "a" && !["declined", "cancelled"].includes(b.st))
    a += `<button class="b sm g" data-a="chat" data-i="b:${b.id}">Message</button>`;
  if (!["declined", "cancelled"].includes(b.st))
    a += `<button class="b sm g" data-a="agree" data-i="renter" data-b="${b.id}">Agreement</button>`;
  if (as !== "a" && canReport(b) && !S.disp.some((d) => d.b === b.id) && !b.res)
    a += `<button class="b sm g" data-a="report" data-i="${b.id}">Report issue</button>`;
  if (as === "o" && b.st === "completed" && !S.rr.includes(b.id))
    a += `<button class="b sm" data-a="rateR" data-i="${b.id}">Rate renter</button>`;
  const ph = [...b.pre, ...b.post]
    .map((s) => `<img class="th" src="${s}" alt="Condition photo">`)
    .join("");
  const ra = U(b.r).addr || {},
    pk =
      b.del && ["confirmed", "active"].includes(b.st) && as !== "a"
        ? `<div class="note" style="margin-top:10px"><b>Delivery to:</b> ${esc((ra.st ? ra.st + ", " : "") + (ra.br || ""))}, Naga City · Owner ${esc(U(l.o).name)}, ${esc(U(l.o).phone || "")}</div>`
        : as === "r" && ["confirmed", "active"].includes(b.st)
          ? `<div class="note" style="margin-top:10px"><b>Pickup:</b> ${esc(l.pk || "")}, ${esc(l.br)}, Naga City · Owner ${esc(U(l.o).name)}, ${esc(U(l.o).phone || "")} · <a href="${gm(l.ll || GEO[l.br] || [13.6236, 123.1866])}" target="_blank" rel="noopener">Open in Maps</a></div>`
          : "";
  return `<div class="card"><div class="row">${pic(l, 72, "sm")}<div style="flex:1;min-width:0"><b>${esc(l.name)}</b><div class="m">${as !== "r" ? esc(U(b.r).name) + " · " : ""}${b.s} to ${b.e} · ${M(bkTotal(b))}</div><div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap">${bd(st[0], st[1])}${bd(b.del ? "Delivery" : "Pickup", "n")}${b.fuel ? bd("Fuel package", "n") : ""}${S.disp.some((d) => d.b === b.id) ? bd("Issue reported", "a") : ""}</div><div class="m" style="margin-top:6px">Deposit ${M(DEP)}: ${depInfo(b)}</div></div></div>${pk}${ph ? `<div class="pv">${ph}</div>` : ""}${a ? `<div class="acts">${a}</div>` : ""}</div>`;
}
const hi = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};
const lcard = (l) =>
  `<div class="card lc" data-a="detail" data-i="${l.id}"><div style="position:relative">${pic(l, PH() ? 180 : 170)}<span class="ov">${bd("Verified owner", "t", "shield")}</span><button class="hrt ${S.fav.includes(l.id) ? "on" : ""}" data-a="fav" data-i="${l.id}" aria-label="${S.fav.includes(l.id) ? "Remove from saved" : "Save"}">${ic("heart")}</button></div><div class="meta"><div class="sp"><h3>${esc(l.name)}</h3><span style="white-space:nowrap;font-weight:600">${avg(l.id) ? "★ " + avg(l.id) : "★ New"}</span></div><div class="m loc">${ic("pin")}${esc(l.br)} · ${KM[l.br] || 2} km · ${esc(l.cap)}</div><div style="margin-top:4px"><b style="font-size:17px;color:var(--navy)">${M(l.rate)}</b> <span class="m">/ day</span></div><div class="m" style="color:var(--teal);font-weight:600">${isGen(l) ? `All-in with fuel and delivery: ${M(allIn(l))} for 1 day` : l.dl !== false ? `Delivery and setup available, +${M(DELF)}` : "Pickup only"}</div></div></div>`;
