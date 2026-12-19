// hero.js - Rotates the keyword in the home page headline
// ("Vintage Cameras" -> "Vintage Consoles" -> ...).
// Only toggles a CSS class and swaps text; never edits styles.

const wordEl = document.getElementById("hero-word");
const words = ["Cameras", "Consoles", "Walkmans", "Vinyl", "Toys"];

// Respect users who asked their system for less motion
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (wordEl && !reduceMotion) {
  let index = 0;

  setInterval(function () {
    // 1. Fade the current word out
    wordEl.classList.add("is-hidden");

    // 2. After the fade (0.4s), swap the text and fade it back in
    setTimeout(function () {
      index = (index + 1) % words.length;   // go back to 0 after the last word
      wordEl.textContent = words[index];
      wordEl.classList.remove("is-hidden");
    }, 400);
  }, 2200);
}