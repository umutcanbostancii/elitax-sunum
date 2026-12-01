(() => {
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
  const stage = opening.parentElement;
  const header = document.querySelector(".brand-opening-header");
  const wide = window.matchMedia("(min-width: 68rem)");
  let photoFrame = 0;

  function renderPhoto() {
    photoFrame = 0;
    if (motion.matches) {
      photo.style.removeProperty("--photo-progress");
      return;
    }

    const viewport = window.innerHeight;
    let distance;
    let offset;
    if (wide.matches) {
      distance = stage.getBoundingClientRect().height - opening.getBoundingClientRect().height;
      offset = opening.getBoundingClientRect().top - stage.getBoundingClientRect().top;
    } else {
      distance = Math.min(310, viewport * 0.38);
      offset = Math.min(window.scrollY, viewport * 0.94 - photo.getBoundingClientRect().top);
    }
    const progress = Math.max(0, Math.min(1, offset / Math.max(1, distance)));
    const eased = progress * progress * (3 - 2 * progress);
    photo.style.setProperty("--photo-progress", eased.toFixed(4));
  }

  function requestPhotoFrame() {
    if (!photoFrame) photoFrame = window.requestAnimationFrame(renderPhoto);
  }

  function updateOpeningLayout() {
    stage.classList.toggle("is-pinned", wide.matches && !motion.matches);
    stage.style.setProperty("--opening-header-height", `${header.getBoundingClientRect().height}px`);
    requestPhotoFrame();
  }

  window.addEventListener("scroll", requestPhotoFrame, { passive: true });
  window.addEventListener("resize", updateOpeningLayout);
  window.addEventListener("pageshow", updateOpeningLayout);
  motion.addEventListener("change", updateOpeningLayout);
  new ResizeObserver(updateOpeningLayout).observe(header);
  updateOpeningLayout();
  renderPhoto();
})();
