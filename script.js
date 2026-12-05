// Dark mode toggle + footer year

const root = document.documentElement;
const toggleButton = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  root.setAttribute("data-bs-theme", theme);
  themeIcon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
}

// Load saved choice, or follow the device setting
let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {
  // Storage can be blocked; fall back to the device setting
}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

toggleButton.addEventListener("click", () => {
  const next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (error) {
    // Ignore if storage is unavailable
  }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
