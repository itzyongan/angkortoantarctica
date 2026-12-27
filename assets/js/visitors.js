const VC_NS = "angkortoantarctica.live",
  VC_KEY = "visitors";
const VC_SOURCES = [
  { base: "https://abacus.jasoncameron.dev", up: "/hit/", get: "/get/", read: (d) => d.value },
  {
    base: "https://api.counterapi.dev/v1",
    up: "/",
    get: "/",
    upSuffix: "/up",
    read: (d) => d.count,
  },
];
let visitCount = null;
function renderCount() {
  if (visitCount === null) return;
  document.getElementById("vc").textContent = visitCount.toLocaleString(
    lang === "km" ? "km-KH" : "en-US",
  );
  document.getElementById("visits").hidden = false;
}
async function vcCall(src, increment) {
  const path = increment
    ? src.up + VC_NS + "/" + VC_KEY + (src.upSuffix || "")
    : src.get + VC_NS + "/" + VC_KEY;
  const r = await fetch(src.base + path, { cache: "no-store" });
  if (!r.ok) throw new Error(r.status);
  const n = src.read(await r.json());
  if (typeof n !== "number") throw new Error("bad");
  return n;
}
async function loadVisits() {
  let seen = false;
  try {
    seen = !!localStorage.getItem("counted");
  } catch (e) {}
  for (const src of VC_SOURCES) {
    try {
      let n;
      if (seen) {
        try {
          n = await vcCall(src, false);
        } catch (e) {
          n = await vcCall(src, true);
        }
      } else n = await vcCall(src, true);
      visitCount = n;
      if (!seen) {
        try {
          localStorage.setItem("counted", "1");
        } catch (e) {}
      }
      renderCount();
      return;
    } catch (e) {}
  }
}
loadVisits();
