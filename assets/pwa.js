(() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {
      console.warn('Biochimix Révisions: offline setup is unavailable.');
    });
  }

  const panel = document.getElementById('pwa-install');
  if (!panel) return;
  const install = panel.querySelector('.pwa-install-action');
  const instructions = panel.querySelector('.pwa-ios-tip');
  const close = panel.querySelector('.pwa-install-close');
  const displayMode = matchMedia('(display-mode: standalone)');
  const dismissedKey = 'rev_pwa_ios_dismissed';
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent)
    || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const iosSafari = ios && /Version\/.*Safari\//.test(navigator.userAgent)
    && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|DuckDuckGo/.test(navigator.userAgent);
  let dismissed = false;
  let installed = false;
  let deferredPrompt;

  try { dismissed = localStorage.getItem(dismissedKey) === '1'; } catch {}

  function render() {
    const available = !installed && !displayMode.matches && navigator.standalone !== true;
    const native = available && Boolean(deferredPrompt);
    const tip = available && !native && iosSafari && !dismissed;
    install.hidden = !native;
    instructions.hidden = close.hidden = !tip;
    panel.hidden = !native && !tip;
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    render();
  });

  install.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    const prompt = deferredPrompt;
    deferredPrompt = undefined;
    render();
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      installed = choice.outcome === 'accepted';
      render();
    } catch {
      render();
    }
  });

  close.addEventListener('click', () => {
    dismissed = true;
    try { localStorage.setItem(dismissedKey, '1'); } catch {}
    render();
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    deferredPrompt = undefined;
    render();
  });
  displayMode.addEventListener('change', render);
  render();
})();
