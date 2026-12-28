document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      });
    });
    document.querySelectorAll('.reveal').forEach(section => {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section);
        section.classList.add('reveal-pending');
      }
    });
  }

  if (reducedMotion) return;
  const atmosphere = document.querySelector('.atmosphere');
  for (let i = 0; i < 22; i++) {
    const mote = document.createElement('i');
    mote.className = 'mote';
    mote.style.left = `${Math.random() * 100}%`;
    mote.style.top = `${Math.random() * 110}%`;
    mote.style.setProperty('--duration', `${9 + Math.random() * 10}s`);
    mote.style.setProperty('--delay', `${-Math.random() * 14}s`);
    mote.style.setProperty('--drift', `${Math.round(Math.random() * 80 - 40)}px`);
    atmosphere.append(mote);
  }
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.querySelector('.royal-cursor');
    document.addEventListener('pointermove', event => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      document.body.classList.add('cursor-active');
      const overLink = event.composedPath().some(node => node instanceof HTMLAnchorElement && node.hasAttribute('href'));
      cursor.classList.toggle('over', overLink);
    });
  }
});
