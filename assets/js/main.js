// Theme Toggler
const themeBtn = document.getElementById("theme-btn");
const moonIcon = document.getElementById("moon-icon");
const sunIcon = document.getElementById("sun-icon");
const htmlEl = document.documentElement;

// Set initial theme to match html attribute (dark)
// or local storage if previously saved
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  htmlEl.setAttribute("data-theme", savedTheme);
} else {
  // Default to dark already set in HTML
  htmlEl.setAttribute("data-theme", "light");
}

const updateIcons = () => {
  if (htmlEl.getAttribute("data-theme") === "light") {
    moonIcon.style.display = "none";
    sunIcon.style.display = "block";
  } else {
    moonIcon.style.display = "block";
    sunIcon.style.display = "none";
  }
};

themeBtn.addEventListener("click", () => {
  const currentTheme = htmlEl.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  htmlEl.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateIcons();
});

// Init icons state
updateIcons();

// Reveal sections on scroll
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), 60);
      }
    });
  },
  { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
);
sections.forEach((s) => observer.observe(s));
