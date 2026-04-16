// ─── THEME TOGGLE ────────────────────────
const html = document.documentElement;
const btnDark = document.getElementById("btn-dark");
const btnLight = document.getElementById("btn-light");
const STORAGE_KEY = "fb-theme";

function setTheme(t) {
  html.setAttribute("data-theme", t);
  localStorage.setItem(STORAGE_KEY, t);
  btnLight.classList.toggle("active", t === "light");
  btnDark.classList.toggle("active", t === "dark");
}

// Charger le thème sauvegardé (dark par défaut)
setTheme(localStorage.getItem(STORAGE_KEY) || "dark");

btnDark.addEventListener("click", () => setTheme("dark"));
btnLight.addEventListener("click", () => setTheme("light"));

// ─── SCROLL REVEAL ───────────────────────
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), 60);
      }
    });
  },
  {
    threshold: 0.05,
    rootMargin: "0px 0px -40px 0px",
  },
);

sections.forEach((s) => observer.observe(s));

// ─── BACK TO TOP ─────────────────────────
const backTop = document.getElementById("back-top");
if (backTop) {
  backTop.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
