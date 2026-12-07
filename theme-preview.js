const themeToggle = document.getElementById("theme-toggle");
const themeRoot = document.documentElement;
themeToggle.hidden = false;
themeToggle.setAttribute("aria-pressed", String(themeRoot.dataset.theme === "dark"));

themeToggle.addEventListener("click", () => {
  const dark = themeRoot.dataset.theme !== "dark";
  themeRoot.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  try {
    localStorage.setItem("dart-theme", themeRoot.dataset.theme);
  } catch {
    // The switch also works for this visit when storage is unavailable.
  }
});
