// Native controls remain available when autoplay is blocked or JS is disabled.
(() => {
  if (!('IntersectionObserver' in window)) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.research-area video').forEach(video => {
    let visible = false;
    let manuallyPaused = false;
    let suspended = false;

    function update() {
      if (!visible || document.hidden) {
        if (!video.paused) {
          suspended = true;
          video.pause();
        }
      } else if (video.paused && !manuallyPaused && !motion.matches &&
                 !navigator.connection?.saveData) {
        video.play().catch(() => {
          // A blocked play request leaves the poster and native play button in place.
        });
      }
    }

    video.addEventListener('pause', () => {
      if (!suspended) manuallyPaused = true;
      suspended = false;
    });
    video.addEventListener('play', () => { manuallyPaused = false; });
    document.addEventListener('visibilitychange', update);
    motion.addEventListener('change', () => {
      if (motion.matches) video.pause();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      update();
    }, { threshold: 0.25 });
    observer.observe(video);
  });
})();
