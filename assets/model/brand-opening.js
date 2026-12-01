const opening = document.querySelector(".brand-opening");
const replay = opening.querySelector(".brand-replay");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateReplay() {
  replay.hidden = motion.matches;
}
function animateWordmark() {
  opening.classList.remove("is-animating");
  if (motion.matches) return;
  void opening.offsetWidth;
  opening.classList.add("is-animating");
}

updateReplay();
motion.addEventListener("change", updateReplay);
replay.addEventListener("click", animateWordmark);

const photo = opening.querySelector(".brand-opening-media");
const stacked = window.matchMedia("(max-width: 55rem)");
let photoFrame = 0;

function renderPhoto() {
  photoFrame = 0;
  if (motion.matches) {
    photo.style.removeProperty("--photo-progress");
    return;
  }

  const viewport = window.innerHeight;
  const distance = stacked.matches ? Math.min(310, viewport * 0.38) : Math.min(195, viewport * 0.24);
  const offset = stacked.matches
    ? Math.min(window.scrollY, viewport * 0.94 - photo.getBoundingClientRect().top)
    : window.scrollY;
  const progress = Math.max(0, Math.min(1, offset / distance));
  const eased = progress * progress * (3 - 2 * progress);
  photo.style.setProperty("--photo-progress", eased.toFixed(4));
}

function requestPhotoFrame() {
  if (!photoFrame) photoFrame = window.requestAnimationFrame(renderPhoto);
}

window.addEventListener("scroll", requestPhotoFrame, { passive: true });
window.addEventListener("resize", requestPhotoFrame);
window.addEventListener("pageshow", requestPhotoFrame);
motion.addEventListener("change", requestPhotoFrame);
renderPhoto();
