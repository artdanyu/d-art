(() => {
  // Keep events local until the owner connects an analytics provider.
  const track = (event, section, item) => {
    window.dataLayer ??= [];
    window.dataLayer.push({event: 'dart_' + event, section, item});
  };

  document.addEventListener('click', event => {
    const control = event.target.closest('a,button');
    if (!control) return;
    const section = control.closest('section,dialog,header,footer');
    const source = section?.id || section?.tagName.toLowerCase();
    const href = control.getAttribute('href') || '';
    if (href.startsWith('#solution-')) {
      const card = document.getElementById(href.slice(1));
      if (card) card.open = true;
    }
    if (control.dataset.stage) {
      document.getElementById('process-tab-' + control.dataset.stage)?.click();
    }
    if (control.hasAttribute('data-cw-start')) {
      track('contact_open', source, control.closest('details,article[id]')?.id || 'general');
    } else if (control.matches('.meeting-link')) {
      track('contact_click', source, 'telegram_anton');
    } else if (href.startsWith('tel:') || href.startsWith('https://t.me/danproj')) {
      track('contact_click', source, href.startsWith('tel:') ? 'phone' : 'telegram');
    } else if (source === 'work' && href.startsWith('https:')) {
      track('project_visit', source, control.closest('article').id);
    } else if (href.startsWith('#')) {
      track('navigate', source, href.slice(1));
    }
  });

  for (const card of document.querySelectorAll('.offering-card')) {
    card.addEventListener('toggle', () => {
      if (card.open) track('solution_open', 'direction', card.id);
    });
  }
})();
