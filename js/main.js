document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.getElementById('main-header');

  // 1. Cambio de header al hacer scroll (especialmente útil en la Home)
  const handleScroll = () => {
    if (window.scrollY > 40) {
      body.classList.add('scrolled');
    } else {
      body.classList.remove('scrolled');
    }
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 2. Utilidad para abrir/cerrar overlays y modales con control de scroll
  const setOverlayState = (el, open) => {
    if (!el) return;
    el.classList.toggle('is-open', open);
    el.setAttribute('aria-hidden', String(!open));
    body.style.overflow = open ? 'hidden' : '';
  };

  // Menú lateral hamburguesa
  const menuSwitch = document.getElementById('menu-switch');
  const rightMenu = document.getElementById('right-menu-wrapper');
  const menuClose = document.getElementById('right-menu-close');

  menuSwitch?.addEventListener('click', () => setOverlayState(rightMenu, true));
  menuClose?.addEventListener('click', () => setOverlayState(rightMenu, false));

  rightMenu?.addEventListener('click', (e) => {
    if (e.target === rightMenu) setOverlayState(rightMenu, false);
  });

  // Buscador fullscreen
  const searchToggle = document.getElementById('search-box-toggle');
  const searchLayer = document.getElementById('search-box-layer');
  const searchClose = document.getElementById('search-box-close');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  let episodesCache = null;

  const loadEpisodesForSearch = async () => {
    if (episodesCache) return episodesCache;
    try {
      const res = await fetch('js/data/episodios.json');
      if (!res.ok) return [];
      episodesCache = await res.json();
      return episodesCache;
    } catch {
      return [];
    }
  };

  searchToggle?.addEventListener('click', async () => {
    setOverlayState(searchLayer, true);
    setTimeout(() => searchInput?.focus(), 60);
    await loadEpisodesForSearch();
  });

  searchClose?.addEventListener('click', () => setOverlayState(searchLayer, false));

  searchLayer?.addEventListener('click', (e) => {
    if (e.target === searchLayer) setOverlayState(searchLayer, false);
  });

  searchInput?.addEventListener('input', async (e) => {
    if (!searchResults) return;
    const query = e.target.value.trim().toLowerCase();
    if (!query) {
      searchResults.innerHTML = '';
      return;
    }

    const list = await loadEpisodesForSearch();
    const matches = list
      .filter((item) =>
        [item.title, item.guest, item.role, item.category]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(query))
      )
      .slice(0, 6);

    if (!matches.length) {
      searchResults.innerHTML = `<p style="color: var(--text-muted); margin-top: 16px;">No se encontraron episodios para "${query}".</p>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (ep) => `
        <a href="${ep.url || 'episodio-detalle.html'}" style="display:block; padding:12px 0; border-bottom:1px solid var(--border-subtle);">
          <strong style="font-family:var(--font-headline); text-transform:uppercase; font-size:1.05rem;">${ep.title}</strong>
          <div style="font-size:0.85rem; color:var(--text-secondary);">${ep.guest || ''} ${ep.category ? '· ' + ep.category : ''}</div>
        </a>`
      )
      .join('');
  });

  // 3. Modal retardado (ej. invitación a newsletter o apoyo)
  const promoModal = document.getElementById('promo-modal');
  const promoClose = document.getElementById('promo-modal-close');

  if (promoModal) {
    const delaySec = Number(promoModal.dataset.delay || 0);
    const dismissed = sessionStorage.getItem('loProfundoModalDismissed');

    if (delaySec > 0 && !dismissed) {
      setTimeout(() => {
        if (!searchLayer?.classList.contains('is-open') && !rightMenu?.classList.contains('is-open')) {
          setOverlayState(promoModal, true);
        }
      }, delaySec * 1000);
    }

    promoClose?.addEventListener('click', () => {
      sessionStorage.setItem('loProfundoModalDismissed', '1');
      setOverlayState(promoModal, false);
    });

    promoModal.addEventListener('click', (e) => {
      if (e.target === promoModal) {
        sessionStorage.setItem('loProfundoModalDismissed', '1');
        setOverlayState(promoModal, false);
      }
    });
  }

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setOverlayState(rightMenu, false);
      setOverlayState(searchLayer, false);
      setOverlayState(promoModal, false);
    }
  });

  // Ajustar padding superior del main en páginas internas sin Hero fullscreen
  const mainEl = document.querySelector('main');
  if (mainEl && !body.classList.contains('home') && header) {
    mainEl.style.paddingTop = `${header.offsetHeight}px`;
  }
});