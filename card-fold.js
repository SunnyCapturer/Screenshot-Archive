(() => {
  document.querySelectorAll('.card-fold').forEach((details) => {
    const card = details.closest('li.card');
    const summary = details.querySelector('summary');
    if (!card || !summary) return;
    let pinned = false;

    const setPinned = (value) => {
      pinned = value;
      details.toggleAttribute('data-pinned', pinned);
    };
    const open = () => { details.open = true; };
    const close = () => { details.open = false; };
    const toggle = () => {
      setPinned(!pinned);
      if (pinned) open(); else close();
    };

    summary.addEventListener('click', (event) => {
      event.preventDefault();
      toggle();
    });

    const meta = card.querySelector('.card-meta');
    if (meta) meta.addEventListener('click', toggle);

    card.addEventListener('pointerenter', () => { if (!pinned) open(); });
    card.addEventListener('pointerleave', () => { if (!pinned) close(); });
    details.addEventListener('focusin', () => { if (!pinned) open(); });
    details.addEventListener('focusout', (event) => {
      if (pinned || details.contains(event.relatedTarget)) return;
      close();
    });
  });
})();
