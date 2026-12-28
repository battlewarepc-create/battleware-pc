(() => {
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function closeMenu(header) {
    header.querySelector('.bw-toggle')?.setAttribute('aria-expanded','false');
    header.querySelector('details')?.removeAttribute('open');
    header.classList.remove('bw-expanded');
  }
  function move(gallery, direction) {
    const rail = gallery.querySelector('.bw-rail');
    const cards = [...rail.children];
    if (!cards.length) return;
    const offset = n => cards[n].offsetLeft - cards[0].offsetLeft;
    const last = rail.scrollWidth - rail.clientWidth;
    let index = cards.findIndex((card, n) => offset(n) >= rail.scrollLeft - 2);
    if (direction < 0 && rail.scrollLeft >= last - 2) {
      const step = cards.length > 1 ? offset(1) : 1;
      index = Math.max(1, Math.round(last / step));
    }
    index = Math.max(index, 0);
    let left = offset(Math.min(cards.length - 1, Math.max(0, index + direction)));
    if (direction < 0 && rail.scrollLeft < 2) left = last;
    if (direction > 0 && rail.scrollLeft >= last - 2) left = 0;
    rail.scrollTo({left, behavior: reduce() ? 'instant' : 'smooth'});
  }
  function updateControls() {
    document.querySelectorAll('.bw-rail').forEach(rail => {
      rail.closest('.bw-editions').querySelector('.bw-controls').hidden = rail.scrollWidth <= rail.clientWidth + 1;
    });
  }
  document.addEventListener('click', e => {
    const header = document.querySelector('.bw-head');
    if (header && e.target.closest('.bw-toggle')) {
      const open = header.classList.toggle('bw-expanded');
      header.querySelector('.bw-toggle').setAttribute('aria-expanded', String(open));
      if (!open) closeMenu(header);
    } else if (header && (!e.target.closest('#bw-nav') || e.target.closest('a'))) closeMenu(header);
    const arrow = e.target.closest('[data-move].bw-icon');
    if (arrow) move(arrow.closest('.bw-editions'),Number(arrow.dataset.move));
    const open = e.target.closest('.bw-open');
    if (open) {
      const dialog = document.getElementById(open.getAttribute('aria-controls'));
      const image = open.querySelector('img').cloneNode(true);
      image.loading = 'eager';
      image.sizes = '(max-width: 700px) 90vw, 470px';
      dialog.querySelector('.bw-art').replaceChildren(image);
      dialog.showModal();
    }
    if (e.target.closest('.bw-close') || e.target.matches('.bw-modal')) e.target.closest('dialog').close();
    if (e.target.closest('.bw-top')) {
      e.preventDefault();
      const page = document.querySelector('.page-wrapper');
      page?.scrollTo({top:0,behavior:reduce()?'instant':'smooth'});
      window.scrollTo({top:0,behavior:reduce()?'instant':'smooth'});
      header?.querySelector('.bw-logo')?.focus({preventScroll:true});
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const header = document.querySelector('.bw-head');
    if (header?.querySelector('details[open]')) {
      header.querySelector('details').open = false;
      header.querySelector('summary').focus();
    } else if (header?.classList.contains('bw-expanded')) {
      closeMenu(header);
      header.querySelector('.bw-toggle').focus();
    }
  });
  document.addEventListener('focusin', e => {
    const header = document.querySelector('.bw-head');
    if (header && !header.contains(e.target)) closeMenu(header);
  });
  document.addEventListener('shopify:block:select', e => {
    if (e.target.matches('.bw-card')) e.target.scrollIntoView({block:'nearest',inline:'center'});
  });
  window.addEventListener('resize', updateControls);
  document.addEventListener('shopify:section:load', updateControls);
  updateControls();
})();
