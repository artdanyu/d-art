/* Native disclosure keeps every offer visible and works without JavaScript. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.offering-card').forEach(card => {
    card.addEventListener('toggle', () => {
      const body = card.querySelector('.offering-body');
      body.getAnimations().forEach(animation => animation.cancel());
      if (card.open && !reduced.matches) body.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
    });
  });
})();
