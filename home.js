(() => {
  function initializeHome() {
    const title = document.querySelector('#inicio h1');
    if (!title || title.dataset.initialized) return;
    title.dataset.initialized = 'true';
    const header = document.querySelector('portal-header');
    const revealMenu = () => {
      header.classList.add('menu-revealed');
      header.removeAttribute('data-after-title');
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (location.hash && location.hash !== '#inicio')) {
      revealMenu();
    } else {
      title.addEventListener('animationend', event => {
        if (event.animationName === 'title-reveal') revealMenu();
      });
    }

    const cursor = document.querySelector('.cursor-glow');
    if (cursor && matchMedia('(pointer:fine)').matches) {
      document.addEventListener('pointermove', event => {
        cursor.style.left = event.clientX + 'px';
        cursor.style.top = event.clientY + 'px';
        document.body.classList.add('cursor-active');
        const overLink = event.composedPath().some(node => node instanceof Element && node.matches('a, button, input'));
        document.body.classList.toggle('cursor-over-link', overLink);
      });
    }
  }
  initializeHome();
  window.addEventListener('terra-media:home', initializeHome);
})();
