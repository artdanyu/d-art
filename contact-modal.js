(() => {
  const dialog = document.getElementById('contact-modal');
  if (!dialog) return;
  let opener;
  document.querySelectorAll('[data-cw-start]').forEach(button => {
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.addEventListener('click', () => {
      opener = button;
      const topic = button.dataset.contactTopic;
      dialog.querySelector('#contact-modal-description').textContent = topic
        ? 'Тема - «' + topic + '». Расскажите о задаче в нескольких предложениях.'
        : 'Расскажите, какую задачу хотите решить для себя или своей команды. Для начала хватит пары предложений.';
      const telegram = dialog.querySelector('a[href^="https://t.me/"]');
      const message = button.dataset.contactMessage || (topic ? 'Здравствуйте! Хочу обсудить «' + topic + '».' : '');
      telegram.href = 'https://t.me/danproj' + (message ? '?text=' + encodeURIComponent(message) : '');
      dialog.showModal();
      document.body.classList.add('contact-modal-open');
    });
  });
  dialog.querySelector('[data-contact-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('contact-modal-open');
    const fallback = document.getElementById('nav-toggle');
    if (opener?.getClientRects().length) opener.focus();
    else fallback?.focus();
  });
})();
