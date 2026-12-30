(() => {
  const form = document.getElementById('entryForm');
  if (!form) return;
  const input = document.getElementById('palavraSecreta');
  const message = document.getElementById('message');
  const portal = document.getElementById('portal');
  const homeURL = new URL('terra-media.html', window.location.href);
  let entering = false;

  document.getElementById('revealHint').addEventListener('click', () => {
    document.getElementById('hint').textContent = 'A inscrição diz: “Diga amigo e entre.” Em sindarin, amigo é “mellon”.';
    input.focus();
  });

  // Prepara somente o HTML e os estilos; a trilha já começa a baixar no <audio>.
  const preloadController = new AbortController();
  const preloadTimeout = setTimeout(() => preloadController.abort(), 12000);
  const preparedHome = fetch(homeURL, { signal: preloadController.signal }).then(async response => {
    if (!response.ok) throw new Error('Home indisponível');
    const home = new DOMParser().parseFromString(await response.text(), 'text/html');
    if (!home.querySelector('#inicio')) throw new Error('Home incompleta');
    const styles = [...home.querySelectorAll('link[rel="stylesheet"]')]
      .filter(link => new URL(link.getAttribute('href'), homeURL).origin === location.origin)
      .map(source => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = new URL(source.getAttribute('href'), homeURL).href;
        link.media = 'not all';
        const ready = new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error('Estilo indisponível')), 12000);
          link.onload = () => { clearTimeout(timer); resolve(); };
          link.onerror = () => { clearTimeout(timer); reject(new Error('Falha no estilo')); };
        });
        document.head.append(link);
        return { link, ready };
      });
    await Promise.all(styles.map(style => style.ready));
    return { home, styles };
  }).catch(() => null).finally(() => clearTimeout(preloadTimeout));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (entering) return;
    if (input.value.trim().toLowerCase() !== 'mellon') {
      message.textContent = 'Nada acontece... observe a inscrição élfica e tente novamente.';
      input.focus();
      return;
    }
    entering = true;
    sessionStorage.setItem('terraMediaEntered', 'true');
    window.TerraMediaAudio?.start();
    message.textContent = 'Os portões se abrem...';
    form.querySelector('button[type="submit"]').disabled = true;
    portal.classList.add('entering');
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1050;
    const [prepared] = await Promise.all([preparedHome, new Promise(resolve => setTimeout(resolve, duration))]);
    if (!prepared) {
      window.location.assign(homeURL);
      return;
    }

    const { home, styles } = prepared;
    const audio = document.getElementById('ambientAudio');
    // Mantém o mesmo elemento conectado: o som não reinicia na chegada à home.
    home.querySelectorAll('script, #ambientAudio').forEach(node => node.remove());
    document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
      if (new URL(link.href).origin === location.origin && !styles.some(style => style.link === link)) link.remove();
    });
    document.title = home.title;
    document.querySelector('meta[name="description"]').content = home.querySelector('meta[name="description"]').content;
    document.body.className = home.body.className;
    [...document.body.children].forEach(node => { if (node !== audio) node.remove(); });
    document.body.append(...home.body.childNodes);
    styles.forEach(({ link }) => { link.media = 'all'; });
    history.replaceState(null, '', homeURL);
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('terra-media:home'));
    const title = document.querySelector('#inicio h1');
    title.setAttribute('tabindex', '-1');
    title.focus({ preventScroll: true });
  });
})();
