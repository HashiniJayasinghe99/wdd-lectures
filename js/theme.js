// js/theme.js
// ---------------------------------------------------------------
// Light or dark theme. Every page loads this in its <head>, before the
// stylesheet, so the right colours are there from the first moment.
//
// The first visit follows the student's device setting. After they use the
// sun / moon button, their choice is remembered on that device.
// The colours of both themes are at the top of css/style.css.
// ---------------------------------------------------------------
(function () {
  const KEY = "wdd-theme";
  const deviceIsLight = matchMedia("(prefers-color-scheme: light)");

  function savedTheme() {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null; // storage is blocked: just follow the device
    }
  }

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.dispatchEvent(new CustomEvent("theme-changed"));
  }

  const followDevice = () => apply(savedTheme() || (deviceIsLight.matches ? "light" : "dark"));

  window.toggleTheme = function () {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // The theme still changes for this page.
    }
    apply(next);
  };

  followDevice();
  deviceIsLight.addEventListener("change", followDevice);
})();
