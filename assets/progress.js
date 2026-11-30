const reviewProgress = (() => {
  const sessionKey = 'rev_ses';
  const profileKey = 'rev_prof';

  function get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }

  function set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  function dateKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function record(module, correct) {
    const scores = get('rev', {});
    const moduleScore = scores[module] ??= { o: 0, t: 0 };
    moduleScore.t += 1;
    if (correct) moduleScore.o += 1;
    set('rev', scores);

    const history = get('rev_hist', []);
    history.push({ d: dateKey(), m: module, ok: correct ? 1 : 0 });
    set('rev_hist', history.slice(-600));
    return scores;
  }

  function logDay() {
    const dates = get('rev_days', []);
    const today = dateKey();
    if (!dates.includes(today)) set('rev_days', [...dates, today]);
  }

  function signedIn() {
    if (!get(profileKey, null)?.h) return false;
    try { if (localStorage.getItem(sessionKey) === '1') return true; } catch {}
    try { return sessionStorage.getItem(sessionKey) === '1'; } catch { return false; }
  }

  function syncSession() {
    const active = signedIn();
    document.documentElement.toggleAttribute('data-review-session', active);
    if (active) logDay();
  }

  function clearSession() {
    try { localStorage.removeItem(sessionKey); } catch {}
    try { sessionStorage.removeItem(sessionKey); } catch {}
  }

  function startSession(remember) {
    clearSession();
    try { (remember ? localStorage : sessionStorage).setItem(sessionKey, '1'); } catch { return false; }
    syncSession();
    return signedIn();
  }

  function endSession() {
    clearSession();
    syncSession();
  }

  syncSession();
  window.addEventListener('storage', (event) => {
    if (event.key === sessionKey || event.key === profileKey || event.key === null) syncSession();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncSession();
  });

  return { get, set, record, dateKey, signedIn, startSession, endSession };
})();
