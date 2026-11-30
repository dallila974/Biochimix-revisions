(() => {
  const storageKey = 'rev_theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const themeToggles = [];

  function setTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    themeColor?.setAttribute('content', dark ? '#0F172A' : '#F8FAFC');
    for (const toggle of themeToggles) toggle.setAttribute('aria-pressed', String(dark));
  }

  try {
    setTheme(localStorage.getItem(storageKey));
  } catch {
    setTheme('light');
  }

  function createToggles() {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'icon-button theme-toggle';
    toggle.setAttribute('aria-label', 'Mode sombre');
    toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    toggle.title = 'Mode sombre';
    toggle.innerHTML = `<svg class="theme-moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 15A9 9 0 0 1 9 3.2 9 9 0 1 0 20.8 15Z"/></svg>
      <svg class="theme-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>`;
    themeToggles.push(toggle);
    toggle.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        return;
      }
    });
    const languageToggle = document.createElement('button');
    languageToggle.type = 'button';
    languageToggle.className = 'icon-button language-toggle';
    languageToggle.setAttribute('translate', 'no');
    languageToggle.hidden = true;
    const toggles = document.createElement('div');
    toggles.className = 'header-toggles';
    toggles.append(languageToggle, toggle);
    return toggles;
  }

  function addBackToTop() {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'back-to-top';
    button.setAttribute('aria-label', 'Remonter en haut');
    button.title = 'Remonter en haut';
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>';
    document.body.append(button);

    function updateVisibility() {
      button.classList.toggle('is-visible', window.scrollY > 250);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('pageshow', updateVisibility);
    button.addEventListener('click', (event) => {
      if (event.detail === 0) document.getElementById('haut-de-page')?.focus({ preventScroll: true });
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    addBackToTop();
    const nav = document.getElementById('nav');
    const header = nav?.closest('header');
    if (!header) return;
    const desktopActions = header.querySelector('.desktop-actions');
    const actions = header.querySelector('.mobile-actions');
    actions.innerHTML = `<button class="icon-button menu-trigger" type="button" aria-label="Ouvrir le menu" aria-controls="mobile-menu" aria-expanded="false" aria-haspopup="dialog">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>`;
    const trigger = actions.querySelector('.menu-trigger');
    actions.prepend(createToggles());
    desktopActions.append(createToggles());

    const drawer = document.createElement('dialog');
    drawer.id = 'mobile-menu';
    drawer.className = 'mobile-drawer';
    drawer.setAttribute('aria-labelledby', 'mobile-menu-title');
    drawer.innerHTML = `<div class="drawer-head"><h2 id="mobile-menu-title">Navigation</h2>
      <button type="button" class="icon-button close-button" aria-label="Fermer le menu" autofocus>✕</button></div>
      <nav aria-label="Navigation mobile"></nav>`;
    const drawerNav = drawer.querySelector('nav');
    for (const link of nav.querySelectorAll('a')) {
      drawerNav.append(link.cloneNode(true));
    }
    const drawerAccount = desktopActions.querySelector('.acc').cloneNode(true);
    drawerAccount.classList.add('drawer-account');
    drawer.append(drawerAccount);
    document.body.append(drawer);

    trigger.addEventListener('click', () => {
      drawer.showModal();
      trigger.setAttribute('aria-expanded', 'true');
    });
    function closeDrawer() {
      drawer.close();
      trigger.setAttribute('aria-expanded', 'false');
    }
    drawer.querySelector('.close-button').addEventListener('click', closeDrawer);
    drawer.addEventListener('close', () => trigger.setAttribute('aria-expanded', 'false'));
    drawer.addEventListener('click', (event) => {
      if (!event.target.closest('a[href]') || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      closeDrawer();
      window.scrollTo(0, 0);
    });
    window.matchMedia('(width >= 768px)').addEventListener('change', (event) => {
      if (event.matches && drawer.open) closeDrawer();
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) setTheme(event.newValue);
  });
})();
