// carousel.js - Prev / next buttons for the curved home page carousel.
// The track scrolls with CSS scroll-snap; this file only moves it one
// slide at a time and loops back at either end. It never edits styles.

const track = document.querySelector(".carousel__track");
const prevBtn = document.getElementById("carousel-prev");
const nextBtn = document.getElementById("carousel-next");

// Only run if the carousel exists on this page
if (track && prevBtn && nextBtn) {

  // Distance of one step = width of one slide + the gap between slides
  function getStep() {
    const slide = track.querySelector(".carousel__slide");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide.offsetWidth + gap;
  }

  // True when the track is scrolled all the way to the right
  function isAtEnd() {
    return track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
  }

  // True when the track is at the far left
  function isAtStart() {
    return track.scrollLeft <= 5;
  }

  nextBtn.addEventListener("click", function () {
    if (isAtEnd()) {
      track.scrollTo({ left: 0 });                 // loop back to the start
    } else {
      track.scrollBy({ left: getStep() });         // move one slide right
    }
  });

  prevBtn.addEventListener("click", function () {
    if (isAtStart()) {
      track.scrollTo({ left: track.scrollWidth }); // loop to the end
    } else {
      track.scrollBy({ left: -getStep() });        // move one slide left
    }
  });
}