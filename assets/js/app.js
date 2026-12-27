const DONATE = "https://whydonate.com/fundraising/angkortoantarctica";
const T = {
  en: {
    give: (v) => "Give $" + Number(v).toLocaleString("en-US") + (v === "1000" ? "+" : ""),
    msg: "WhyDonate opened in a new tab. Enter your amount there.",
    btn: "ខ្មែរ",
    aria: "Switch language to Khmer",
    title: document.title,
  },
  km: {
    give: (v) => "បរិច្ចាគ $" + Number(v).toLocaleString("en-US") + (v === "1000" ? "+" : ""),
    msg: "WhyDonate ត្រូវបានបើកនៅក្នុងផ្ទាំងថ្មី។ សូមបញ្ចូលចំនួនទឹកប្រាក់ដែលអ្នកចង់បរិច្ចាគនៅទីនោះ។",
    btn: "EN",
    aria: "ប្តូរទៅភាសាអង់គ្លេស",
    title: "ពីអង្គរ ទៅ អង់តាក់ទិក – បេសកកម្មប៉ូលខាងត្បូងរបស់យុវជនខ្មែរ",
  },
};
const els = [...document.querySelectorAll("[data-km]")];
els.forEach((e) => (e.dataset.en = e.textContent));
const f = document.getElementById("f"),
  go = document.getElementById("go"),
  msg = document.getElementById("msg"),
  btn = document.getElementById("lang");
let lang = "en",
  msgOn = false;
const val = () => f.querySelector("input:checked").value;
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  els.forEach((e) => {
    if (l === "km")
      e.innerHTML = e.dataset.km.replace(
        /(\s*)អង់តាក់ទិក/g,
        (m, s) => (e.tagName === "H1" ? "<br>" : s) + '<span class="nb">អង់តាក់ទិក</span>',
      );
    else e.textContent = e.dataset.en;
  });
  go.textContent = T[l].give(val());
  msg.textContent = msgOn ? T[l].msg : "";
  btn.dataset.lang = l;
  btn.setAttribute("aria-label", T[l].aria);
  document.title = T[l].title;
  if (typeof renderCount === "function") renderCount();
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
}
const clean = () => {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
};
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = decodeURIComponent(a.getAttribute("href").slice(1));
  const t = id ? document.getElementById(id) : document.body;
  if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: "smooth" });
  if (id) {
    t.setAttribute("tabindex", "-1");
    t.focus({ preventScroll: true });
  }
  clean();
});
clean();
let swapT;
function switchLang(l) {
  btn.dataset.lang = l;
  clearTimeout(swapT);
  document.body.classList.add("lang-swap");
  swapT = setTimeout(() => {
    setLang(l);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.body.classList.remove("lang-swap")),
    );
  }, 220);
}
btn.addEventListener("click", () => switchLang(btn.dataset.lang === "en" ? "km" : "en"));
f.addEventListener("change", () => {
  go.textContent = T[lang].give(val());
  msgOn = false;
  msg.textContent = "";
});
go.addEventListener("click", () => {
  window.open(DONATE, "_blank", "noopener");
  msgOn = true;
  msg.textContent = T[lang].msg;
});
const cp = document.getElementById("cp"),
  cpl = document.getElementById("cpl"),
  addr = document.getElementById("addr");
const DONE = { en: "Copied", km: "បានចម្លង" };
let cpT;
function copied() {
  cpl.textContent = DONE[lang];
  clearTimeout(cpT);
  cpT = setTimeout(() => {
    cpl.textContent = lang === "km" ? cpl.dataset.km : cpl.dataset.en;
  }, 1800);
}
function pick() {
  const r = document.createRange();
  r.selectNodeContents(addr);
  const x = getSelection();
  x.removeAllRanges();
  x.addRange(r);
}
cp.addEventListener("click", () => {
  const t = addr.textContent.trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t).then(copied, () => {
      pick();
      try {
        document.execCommand("copy") && copied();
      } catch (e) {}
    });
  } else {
    pick();
    try {
      document.execCommand("copy") && copied();
    } catch (e) {}
  }
});
/* Visitor counter: counts each browser once. Tries Abacus first, then counterapi.dev */
try {
  if (localStorage.getItem("lang") === "km") setLang("km");
} catch (e) {}
