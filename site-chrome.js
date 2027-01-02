(() => {
  const stylesheet = new URL('site-chrome.css', document.currentScript.src).href;
  function initializeChrome() {
    const page = window.location.pathname.split('/').pop();
    const home = page === 'terra-media.html';
    const homeLink = home ? '#inicio' : 'terra-media.html';
    const guideLink = home ? '#comece-aqui' : 'terra-media.html#comece-aqui';
    const sections = [
      { href: 'regioes.html', label: 'Regiões' },
      { href: 'personagens.html', label: 'Personagens' },
      { href: 'eras.html', label: 'Eras' },
      { href: 'aneis-de-poder.html', label: 'Anéis' },
      { href: 'jornada-sociedade.html', label: 'Trilogia' },
      { href: 'fanfic.html', label: 'Crônicas' },
    ];

    function mount(host, markup) {
      if (!host || !host.attachShadow || host.shadowRoot) return;

      // Os estilos antigos de nav e footer continuam isolados em cada página.
      const root = host.attachShadow({ mode: 'open' });
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = stylesheet;
      const template = document.createElement('template');
      template.innerHTML = markup;
      root.append(css, template.content);
    }

    const sectionLinks = sections.map(({ href, label }) => {
      const current = href === page ? ' aria-current="page"' : '';
      return `<li><a href="${href}"${current}>${label}</a></li>`;
    }).join('');

    mount(document.querySelector('portal-header'), `
      <nav class="portal-nav" aria-label="Navegação principal">
        <div class="portal-nav-start">
          <a class="portal-brand" href="${homeLink}">Terra Média</a>
          <a class="portal-guide-link" href="${guideLink}">Comece aqui <span aria-hidden="true">↓</span></a>
          <button class="portal-menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="portal-links"><span aria-hidden="true">⋮</span></button>
        </div>
        <ul class="portal-nav-links" id="portal-links"><li class="portal-guide-mobile"><a href="${guideLink}">Comece aqui</a></li>${sectionLinks}</ul>
      </nav>
    `);
    const header = document.querySelector('portal-header');
    const root = header?.shadowRoot;
    const nav = root?.querySelector('.portal-nav');
    const toggle = root?.querySelector('.portal-menu-toggle');
    if (nav && toggle && !nav.hasAttribute('data-menu-ready')) {
      const mobile = window.matchMedia('(max-width: 700px)');
      const closeMenu = (focus = false) => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu');
        if (focus && mobile.matches) toggle.focus();
      };
      toggle.addEventListener('click', () => {
        const opening = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(opening));
        toggle.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu');
      });
      root.querySelector('.portal-nav-links').addEventListener('click', event => {
        if (event.target.closest('a')) closeMenu();
      });
      document.addEventListener('click', event => {
        if (!event.composedPath().includes(header)) closeMenu();
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
      });
      mobile.addEventListener('change', () => closeMenu());
      nav.setAttribute('data-menu-ready', '');
    }

    mount(document.querySelector('portal-footer'), `
      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <div>
            <a class="portal-brand" href="${homeLink}">Terra Média</a>
            <p>Uma homenagem ao universo criado por J.R.R. Tolkien.</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <a href="${guideLink}">Comece aqui</a>
            <a href="fanfic.html">Crônicas</a>
            <a href="#portal-top">Voltar ao topo <span aria-hidden="true">↑</span></a>
          </nav>
        </div>
      </footer>
    `);
  }
  initializeChrome();
  window.addEventListener('terra-media:home', initializeChrome);
})();
