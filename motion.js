// Интерактивный подарок: наклон за курсором, крышка открывается при наведении / нажатии.
(() => {
  let mouseInside = false;
  const gift = el => el && el.closest && el.closest('.gift3d');
  const setOpen = (btn, open) => {
    btn.setAttribute('aria-pressed', String(open));
    btn.setAttribute('aria-label', open
      ? (btn.dataset.labelOn || 'Закрыть подарок')
      : (btn.dataset.labelOff || 'Открыть подарок'));
  };
  document.addEventListener('pointermove', e => {
    const btn = gift(e.target);
    if (!btn || e.pointerType === 'touch') return;
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--x', (0.5 - (e.clientY - r.top) / r.height) * 26 + 'deg');
    btn.style.setProperty('--y', ((e.clientX - r.left) / r.width - 0.5) * 30 + 'deg');
  });
  document.addEventListener('pointerover', e => {
    const btn = gift(e.target);
    if (!btn || e.pointerType !== 'mouse' || btn.contains(e.relatedTarget)) return;
    mouseInside = true; setOpen(btn, true);
  });
  document.addEventListener('pointerout', e => {
    const btn = gift(e.target);
    if (!btn || btn.contains(e.relatedTarget)) return;
    btn.style.removeProperty('--x'); btn.style.removeProperty('--y');
    if (e.pointerType === 'mouse') { mouseInside = false; setOpen(btn, false); }
  });
  document.addEventListener('click', e => {
    const btn = gift(e.target);
    if (!btn) return;
    if (e.detail && mouseInside) return;
    setOpen(btn, btn.getAttribute('aria-pressed') === 'false');
  });
})();

(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  const reveal = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      target.classList.remove('awaiting-view');
      if (preference.matches) continue;
      const parent = target.parentElement;
      const order = groups.get(parent) || 0;
      groups.set(parent, order + 1);
      target.style.setProperty('--delay', Math.min(order, 2) * 65 + 'ms');
      target.classList.add('in-view');
    }
  }, {threshold: 0.01});
  function attach() {
    if (!document.querySelector('#dc-root #register h2')) return false;
    document.querySelectorAll('section[id] h2, .bcard, #program ol > li, .ticket, .bonus-card, .gift-card, .speaker-facts > div').forEach(el => {
      if (el.getBoundingClientRect().top >= innerHeight) el.classList.add('awaiting-view');
      reveal.observe(el);
    });
    return true;
  }
  if (!attach()) {
    const mount = new MutationObserver(() => { if (attach()) mount.disconnect(); });
    mount.observe(document.body, {childList: true, subtree: true});
  }
})();
