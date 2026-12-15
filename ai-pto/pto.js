(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme');
  const menu = document.querySelector('#nav-toggle');
  const header = document.querySelector('#topbar');
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('dart-theme', root.dataset.theme); } catch {}
  });

  function setMenu(open) {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => setMenu(!header.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  header.addEventListener('focusout', e => {
    if (!header.contains(e.relatedTarget)) setMenu(false);
  });
  matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

  const choices = document.querySelectorAll('[data-choice]');
  function choose(button) {
    for (const option of choices) {
      option.setAttribute('aria-pressed', String(option === button));
      document.getElementById(option.dataset.choice).hidden = option !== button;
    }
  }
  choices.forEach(option => option.addEventListener('click', () => {
    choose(option);
    const calculation = document.getElementById(option.dataset.choice);
    if (calculation.getBoundingClientRect().bottom > innerHeight) {
      calculation.scrollIntoView({block:'nearest', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
    window.dataLayer ??= [];
    window.dataLayer.push({event:'dart_pto_example', item:option.dataset.choice});
  }));
  choose(choices[0]);
  const print = document.querySelector('.print');
  print.hidden = false;
  print.addEventListener('click', () => window.print());
})();
