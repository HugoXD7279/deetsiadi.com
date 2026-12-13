// Controles de navegación y lectura para las páginas HTML.
(() => {
  const panel = document.querySelector('header .wp-block-navigation__responsive-container');
  if (panel) {
    const opener = panel.parentElement.querySelector('.wp-block-navigation__responsive-container-open');
    const closer = panel.querySelector('.wp-block-navigation__responsive-container-close');
    const dialog = panel.querySelector('.wp-block-navigation__responsive-dialog');
    const expanded = () => panel.classList.contains('is-menu-open');
    function menu(open) {
      opener.setAttribute('aria-expanded', String(open));
      for (const name of ['is-menu-open', 'has-modal-open']) panel.classList.toggle(name, open);
      document.documentElement.classList.toggle('has-modal-open', open);
      if (open) {
        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-label', 'Menú');
        closer.focus();
      } else {
        for (const attr of ['role', 'aria-modal', 'aria-label']) dialog.removeAttribute(attr);
        opener.focus({preventScroll:true});
      }
    }
    opener.addEventListener('click', () => menu(true));
    closer.addEventListener('click', () => menu(false));
    panel.addEventListener('click', event => {
      if (expanded() && event.target.closest('a')) menu(false);
    });
    panel.addEventListener('keydown', event => {
      if (!expanded()) return;
      if (event.key === 'Escape') menu(false);
      if (event.key !== 'Tab') return;
      const last = [...panel.querySelectorAll('a[href], button')].at(-1);
      const boundary = event.shiftKey ? closer : last;
      if (boundary === document.activeElement) {
        event.preventDefault();
        (event.shiftKey ? last : closer).focus();
      }
    });
    window.addEventListener('resize', () => {
      if (expanded() && matchMedia('(min-width:600px)').matches) menu(false);
    });
  }

  const triggers = document.querySelectorAll('.wp-block-navigation-submenu__toggle');
  for (const button of triggers) {
    const item = button.closest('li');
    const setOpen = open => {
      button.setAttribute('aria-expanded', String(open));
      if (open) for (const other of triggers) if (other !== button) other.setAttribute('aria-expanded','false');
    };
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    item.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') setOpen(true); });
    item.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse' && !item.contains(document.activeElement)) setOpen(false);
    });
    item.addEventListener('focusout', event => { if (!item.contains(event.relatedTarget)) setOpen(false); });
    item.addEventListener('keydown', event => {
      if (event.key === 'Escape') { setOpen(false); button.focus(); }
    });
    document.addEventListener('pointerdown', event => { if (!item.contains(event.target)) setOpen(false); });
  }

  for (const button of document.querySelectorAll('.wp-block-accordion-heading__toggle')) {
    const item = button.closest('.wp-block-accordion-item');
    const content = document.getElementById(button.getAttribute('aria-controls'));
    function toggle(open) {
      button.setAttribute('aria-expanded', String(open));
      item.classList.toggle('is-open', open);
      if (open) content.removeAttribute('hidden');
      else content.setAttribute('hidden', 'until-found');
    }
    function followAnchor() {
      const target = document.getElementById(location.hash.slice(1));
      if (target && item.contains(target)) toggle(true);
    }
    button.addEventListener('click', () => toggle(button.getAttribute('aria-expanded') !== 'true'));
    content.addEventListener('beforematch', () => toggle(true));
    window.addEventListener('hashchange', followAnchor);
    toggle(button.getAttribute('aria-expanded') === 'true');
    followAnchor();
  }

  const viewer = document.getElementById('ampliacion');
  if (!viewer) return;
  const full = viewer.querySelector('img');
  viewer.addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => document.documentElement.classList.remove('has-modal-open'));
  for (const frame of document.querySelectorAll('.wp-lightbox-container')) {
    const image = frame.querySelector('img');
    frame.addEventListener('click', () => {
      full.src = image.dataset.full || image.src;
      full.alt = image.alt;
      document.documentElement.classList.add('has-modal-open');
      viewer.showModal();
    });
  }
})();
