// theme.js - Dark / light theme switch for every page.
// Dark is the default. The user's choice is saved in localStorage
// under the key "theme" (value "light" or "dark"), so it stays the
// same across pages and visits.
// This file is loaded in <head> so the theme is set before the page
// is drawn (no flash of the wrong colours).

const THEME_KEY = "theme";
const root = document.documentElement;   // the <html> element

// Read the saved theme. localStorage can be blocked (e.g. private
// mode), so wrap it in try/catch and fall back to null.
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // Saving failed: the theme still changes, it just won't be remembered
  }
}

// Put the theme on <html data-theme="...">; CSS swaps the colour variables
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
}

// 1. Apply straight away: saved choice, or dark by default
applyTheme(getSavedTheme() === "light" ? "light" : "dark");

// 2. Once the page has loaded, connect the toggle button
document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) {
    return;   // this page has no toggle button
  }

  // Show the icon of the theme you would switch TO
  function updateButton() {
    const isLight = root.getAttribute("data-theme") === "light";
    toggleBtn.textContent = isLight ? "\u263E" : "\u2600";   // moon : sun
    toggleBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  updateButton();

  toggleBtn.addEventListener("click", function () {
    const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    saveTheme(nextTheme);
    updateButton();
  });
});
