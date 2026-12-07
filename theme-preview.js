const themeToggle = document.getElementById("theme-toggle");
const themeRoot = document.documentElement;
const mobileHeader = window.matchMedia("(max-width: 1023px)");
const menuButton = document.getElementById("nav-toggle");
const contactButton = document.querySelector("#site-nav .header-contact");

function positionThemeToggle() {
  const nextButton = mobileHeader.matches ? menuButton : contactButton;
  nextButton.before(themeToggle);
}

positionThemeToggle();
mobileHeader.addEventListener("change", positionThemeToggle);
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
