let observer = null;

export function observeReveals() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  // Fallback: ensure elements never stay hidden
  const revealAll = () => {
    elements.forEach((el) => el.classList.add('visible'));
  };

  if (typeof IntersectionObserver === 'undefined') {
    revealAll();
    return;
  }

  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 60) {
      el.classList.add('visible');
    } else {
      observer.observe(el);
    }
  });

  // Safety net in case observer callbacks are delayed
  setTimeout(revealAll, 1500);
}
