(() => {
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
  document.querySelectorAll('[data-hub]').forEach(hub => {
    const search = hub.querySelector('[data-hub-search]');
    if (!search) return;
    const filters = [...hub.querySelectorAll('[data-hub-filter]')];
    const items = [...hub.querySelectorAll('[data-hub-item]')].map(node => ({
      node,
      text: normalize(node.textContent + ' ' + (node.dataset.search || '') + ' ' + filters.filter(button => (node.dataset.groups || '').split(/\s+/).includes(button.dataset.hubFilter)).map(button => button.textContent).join(' ')),
      groups: (node.dataset.groups || '').split(/\s+/),
    }));
    const count = hub.querySelector('[data-hub-count]');
    const empty = hub.querySelector('[data-hub-empty]');
    let active = 'all';

    function update() {
      const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
      let visible = 0;
      items.forEach(({ node, text, groups }) => {
        const matches = (active === 'all' || groups.includes(active)) && terms.every(term => text.includes(term));
        node.hidden = !matches;
        if (matches) visible++;
      });
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.hubFilter === active)));
      count.textContent = `${visible} de ${items.length} ${items.length === 1 ? hub.dataset.hubSingular : hub.dataset.hubPlural}`;
      empty.hidden = visible !== 0;
      hub.querySelectorAll('[data-hub-feature]').forEach(node => { node.hidden = active !== 'all' || terms.length > 0; });
      hub.querySelectorAll('[data-hub-group]').forEach(group => {
        group.hidden = !group.querySelector('[data-hub-item]:not([hidden])');
      });
    }
    function reset() {
      active = 'all';
      search.value = '';
      update();
      search.focus();
    }
    filters.forEach(button => button.addEventListener('click', () => { active = button.dataset.hubFilter; update(); }));
    search.addEventListener('input', update);
    search.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); reset(); } });
    hub.querySelector('[data-hub-reset]').addEventListener('click', reset);
    hub.querySelector('[data-hub-controls]').hidden = false;
    update();
  });
})();
