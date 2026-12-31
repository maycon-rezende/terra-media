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
        </div>
        <ul class="portal-nav-links">${sectionLinks}</ul>
      </nav>
    `);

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
