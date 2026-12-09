const visibleDemos = new IntersectionObserver((entries) => {
  for (const { target: video, isIntersecting } of entries) {
    if (!isIntersecting) {
      video.pause();
      continue;
    }

    if (!video.hasAttribute('src')) {
      video.src = video.dataset.src;
    }

    // Keep the poster visible if the browser blocks autoplay.
    video.play().catch(() => {});
  }
});

document.querySelectorAll('.demo-video').forEach((video) => visibleDemos.observe(video));
