/* Cancellation refunds and admin issue decisions */
A.book = (i) => {
  const l = L(i);
  if (!l || l.st !== "active") return toast("This listing isn’t available");
  if (!canBook(i)) return toast("Get verified first");
  T.bk = null;
  T.ag = 0;
  go("book", { id: i });
};
A.cancel = (i) => {
  const b = B(i),
    late = b.st === "confirmed" && b.s <= addD(TODAY, 1),
    keep = late ? L(b.l).rate : 0,
    back = bkTotal(b) + DEP - keep;
  T.cx = { i, keep, back };
  modal(
    `<h2>Cancel this booking?</h2><div class="kv"><span>Refund to you</span><b>${M(back)}</b><span>Kept for the owner</span><b>${keep ? M(keep) + " (one day, pickup is within 24 hours)" : "₱0"}</b><span>Booking fee</span><b>${M(BKF)}, not refunded</b></div><p class="m">This follows the Cancellation clause of the Equipment Rental Agreement.</p><button class="b" data-a="doCancel" data-i="${i}">Cancel booking</button><button class="b g" data-a="mc">Keep my booking</button>`,
  );
};
A.doCancel = (i) => {
  const b = B(i),
    c = T.cx && T.cx.i === i ? T.cx : { keep: 0, back: bkTotal(b) + DEP };
  b.st = "cancelled";
  b.refund = c.back;
  b.kept = c.keep || 0;
  T.cx = null;
  modal("");
  toast("Booking cancelled. " + M(c.back) + " is refunded to your original payment method.");
  render();
};
A.ocancel = (i) => {
  const b = B(i);
  modal(
    `<h2>Cancel this confirmed booking?</h2><p class="m">${esc(U(b.r).name)} is refunded in full, ${M(bkTotal(b) + BKF + DEP)}, including the booking fee. Repeated owner cancellations can lead to suspension under the Owner Listing Agreement.</p><button class="b" data-a="doOcancel" data-i="${i}">Cancel and refund the renter</button><button class="b g" data-a="mc">Keep booking</button>`,
  );
};
A.doOcancel = (i) => {
  const b = B(i);
  b.st = "cancelled";
  b.by = "owner";
  b.refund = bkTotal(b) + BKF + DEP;
  b.kept = 0;
  modal("");
  toast("Booking cancelled. The renter is refunded in full.");
  render();
};
A.resolve = (i) => {
  const d = S.disp.find((x) => x.id === i);
  if (!d) return;
  const b = B(d.b),
    th = (x) => (x || []).map((s) => `<img class="th" src="${s}" alt="Photo">`).join("");
  T.rs = i;
  modal(
    `<h2>Decide on this issue</h2><div class="m">${esc(L(b.l).name)} · ${esc(U(b.r).name)} · ${b.s} to ${b.e} · reported by ${esc(U(d.u).name)}</div><p>${esc(d.t)}</p>${(d.ph || []).length ? `<b>Report photos</b><div class="pv">${th(d.ph)}</div>` : ""}${b.pre.length ? `<b>Release photos</b><div class="pv">${th(b.pre)}</div>` : ""}${b.post.length ? `<b>Return photos</b><div class="pv">${th(b.post)}</div>` : ""}<label>Deduct from the ${M(DEP)} deposit (₱)<input class="in" id="rs-n" type="number" inputmode="numeric" min="0" max="${DEP}" step="50" value="0"></label><p class="m">Deductions are only for damage, missing parts, missing fuel or late fees that the photos show. Enter 0 to refund the deposit in full. Either side can still go to barangay conciliation or small claims court.</p><button class="b" data-a="doRes">Save decision</button><button class="b g" data-a="mc">Cancel</button>`,
  );
};
A.doRes = () => {
  const d = S.disp.find((x) => x.id === T.rs);
  if (!d) return modal("");
  const v = $("#rs-n").value,
    n = Math.round(+v);
  if (v === "" || !(n >= 0 && n <= DEP)) return toast("Enter an amount from ₱0 to " + M(DEP));
  const b = B(d.b);
  b.res = { ded: n, d: TODAY };
  S.disp = S.disp.filter((x) => x.id !== d.id);
  T.rs = null;
  modal("");
  toast(
    n
      ? M(n) + " goes to the owner, " + M(DEP - n) + " is refunded to the renter"
      : "Deposit refunded to the renter in full",
  );
  render();
};
