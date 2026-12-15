/* Toast, bottom sheet, photo upload and compression, navigation */
function toast(t) {
  const e = $("#toast");
  e.textContent = t;
  e.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.classList.remove("on"), 2400);
}
const modal = (h) => {
  const s = $("#sheet");
  s.innerHTML = h ? `<div class="sh" role="dialog" aria-modal="true">${h}</div>` : "";
  s.classList.toggle("on", !!h);
  Object.keys(T).forEach(prev);
};
const shrink = (f) =>
  new Promise((r) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 720 / Math.max(im.width, im.height)),
          c = document.createElement("canvas");
        c.width = im.width * k;
        c.height = im.height * k;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        r(c.toDataURL("image/jpeg", 0.75));
      };
      im.onerror = () => r("");
      im.src = fr.result;
    };
    fr.onerror = () => r("");
    fr.readAsDataURL(f);
  });
function pick(k, multi, cap, cb) {
  const i = document.createElement("input");
  i.type = "file";
  i.accept = "image/*";
  i.multiple = !!multi;
  if (cap) i.setAttribute("capture", cap);
  i.onchange = async () => {
    const a = [];
    for (const f of [...i.files].slice(0, 4)) {
      const d = await shrink(f);
      if (d) a.push(d);
    }
    if (!a.length) return toast("That file isn’t a photo. Choose a JPG or PNG.");
    T[k] = multi ? [...(T[k] || []), ...a].slice(0, 4) : a.slice(0, 1);
    prev(k);
    cb && cb();
  };
  i.click();
}
const prev = (k) => {
  const e = $("#pv-" + k);
  if (e)
    e.innerHTML = (T[k] || [])
      .map((s) => `<img src="${s}" alt="Uploaded photo" class="th">`)
      .join("");
};
const up = (k, t, m, c) =>
  `<button type="button" class="up" data-a="pick" data-k="${k}" data-m="${m ? 1 : 0}" data-c="${c || ""}"><b>${ic("cam")}</b><span>${t}</span></button><div class="pv" id="pv-${k}"></div>`;
const NAV = {
  renter: [
    ["Home", "home", "home"],
    ["Explore", "search", "search"],
    ["Bookings", "bookings", "cal"],
    ["Inbox", "inbox", "chat"],
    ["Profile", "profile", "user"],
  ],
  owner: [
    ["Home", "home", "home"],
    ["Explore", "search", "search"],
    ["Equipment", "equip", "box"],
    ["Inbox", "inbox", "chat"],
    ["Profile", "profile", "user"],
  ],
  admin: [
    ["Home", "home", "home"],
    ["Queue", "admin", "shield"],
    ["Explore", "search", "search"],
    ["Issues", "disp", "alert"],
    ["Profile", "profile", "user"],
  ],
};
const SUB = {
  dash: "Owner dashboard",
  login: "Log in",
  abook: "All bookings",
  detail: "Listing",
  book: "Confirm and pay",
  chat: "Message",
  notifs: "Notifications",
  newl: "List equipment",
  signup: "Create account",
  verify: "Get verified",
  user: "Profile",
  agree: "Agreements",
  payouts: "Payouts",
  bookings: "My bookings",
};
const isSub = (s) => {
  const u = S.me && U(S.me);
  return !!SUB[s] && !(u && NAV[u.role].some((n) => n[1] === s));
};
const avt = (u) => (u.av ? `<img src="${u.av}" alt="${esc(u.name)}">` : esc(u.name[0]));
