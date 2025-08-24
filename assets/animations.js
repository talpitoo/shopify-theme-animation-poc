document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.anim-block').forEach(section => {
    const settings = JSON.parse(section.dataset.animSettings || "{}");
    section.style.setProperty('--delay', `${settings.delay || 0}ms`);
    section.style.setProperty('--duration', `${settings.duration || 300}ms`);

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        section.classList.toggle('animate-in', entry.isIntersecting);
      });
    }, { threshold: 0.3 });

    observer.observe(section);
  });
});
