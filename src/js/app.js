/* Input and click handling, layouts, Back gesture, start-up */
const IN = {
  q: (e) => {
    S.q = e.value;
    $("#res").innerHTML = results();
    save();
  },
  dates: () => {
    T.bk = { ...T.bk, s: $("#d-s").value || "2026-12-18", e: $("#d-e").value || "2026-12-20" };
    render();
  },
  fuel: (e) => {
    T.bk.fuel = e.checked ? 1 : 0;
    render();
  },
  ag: (e) => {
    T.ag = e.checked;
  },
};
document.addEventListener(
  "click",
  (e) => {
    if (e.target.id === "sheet") return modal("");
    const t = e.target.closest("[data-a]");
    if (!t || !A[t.dataset.a]) return;
    if (t.dataset.a !== "detail" || !e.target.closest(".hrt")) A[t.dataset.a](t.dataset.i, t);
    e.stopPropagation();
  },
  true,
);
document.addEventListener("input", (e) => {
  const n = e.target.dataset && e.target.dataset.in;
  if (n && IN[n]) IN[n](e.target);
});
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".pg")) {
    A.sel(e.target.closest(".pg").dataset.i);
    e.preventDefault();
  }
  if (e.key === "Enter" && e.target.id === "c-t") {
    const b = $("[data-a=send]");
    b && A.send(b.dataset.i);
  }
  if (e.key === "Escape" && $("#sheet").classList.contains("on")) modal("");
});
function layout() {
  const ph = PH(),
    fr = ph && !small();
  document.body.className = (ph ? "ph" : "wb") + (fr ? " framed" : "");
  $("#vt").innerHTML =
    `<button class="${!ph ? "on" : ""}" data-a="view" data-i="web">${ic("desk")}Desktop</button><button class="${ph ? "on" : ""}" data-a="view" data-i="phone">${ic("phone")}Phone</button>`;
  fit();
}
function fit() {
  const d = $("#dev");
  if (!document.body.classList.contains("framed")) {
    d.style.transform = "";
    return;
  }
  const s = Math.min((innerWidth - 40) / 430, (innerHeight - 40) / 884, 1.1);
  d.style.transform = "scale(" + s + ")";
}
let lw = small();
addEventListener("resize", () => {
  if (small() !== lw) {
    lw = small();
    layout();
    render();
  } else fit();
});
const HG = () => {
  try {
    history.pushState({ pw: 1 }, "");
  } catch (e) {}
};
addEventListener("popstate", () => {
  const s = S.ui.s;
  if ($("#sheet").classList.contains("on")) {
    modal("");
    HG();
    return;
  }
  if (H.length || (s !== "home" && s !== "landing")) {
    A.back();
    HG();
  }
});
try {
  clean();
} catch (e) {
  S = seed();
}
HG();
layout();
render();
