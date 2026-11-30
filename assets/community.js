import { publicReview } from './review-data.mjs';

const footer = document.querySelector('.site-footer');

if (footer) {
  const socials = [
    ['TikTok', 'tiktok', 'https://www.tiktok.com/@maria_oummi2?_r=1&_t=ZN-9Bnnaq9x9Xy'],
    ['Instagram', 'instagram', 'https://www.instagram.com/lesnotesdemaria?gwpx=MTN3bm83M2p2eW55Zw=='],
    ['YouTube', 'youtube', 'https://youtube.com/@mariaoummi?si=tvYEx8Qk3bUUn5Eg'],
  ];
  const socialNav = document.createElement('nav');
  socialNav.className = 'footer-socials';
  socialNav.setAttribute('aria-label', 'Réseaux sociaux');
  for (const [name, icon, url] of socials) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="/assets/social.svg#${icon}"/></svg><span>${name}</span>`;
    socialNav.append(link);
  }
  footer.prepend(socialNav);

  const community = document.createElement('section');
  community.className = 'community';
  community.setAttribute('aria-labelledby', 'community-title');
  community.innerHTML = `<div class="community-panel">
    <div class="community-head">
      <p class="community-kicker">La communauté</p><h2 id="community-title">Avis des étudiants</h2>
      <p>Une astuce qui t’a aidé à réviser ? Partage ton expérience.</p>
    </div>
    <p class="community-status" role="status"></p>
    <p class="community-empty">Chargement des avis…</p>
    <ul class="review-list" aria-label="Avis des étudiants"></ul>
    <button class="b review-open" type="button" aria-haspopup="dialog">Laisser un avis</button>
  </div>
  <dialog class="review-dialog" aria-labelledby="review-title">
    <div class="review-dialog-head"><h2 id="review-title">Laisser un avis</h2>
      <button type="button" class="icon-button close-button" aria-label="Fermer le formulaire" autofocus>✕</button></div>
    <form name="avis-etudiants" method="post" action="/__forms.html" data-netlify="true" class="review-form">
      <input type="hidden" name="form-name" value="avis-etudiants">
      <input type="hidden" name="review_kind" value="avis-etudiants">
      <p hidden><label>Ne pas remplir <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
      <div><label for="review-author">Pseudo ou adresse e-mail (facultatif)</label>
        <input id="review-author" class="in" name="author" maxlength="80" aria-describedby="review-privacy">
        <p id="review-privacy" class="small">Seul ton pseudo est publié. Avec une adresse e-mail ou sans pseudo, ton avis apparaît comme anonyme.</p></div>
      <fieldset class="rating-picker">
        <legend>Ta note</legend>
        <div class="rating-choices">${[1, 2, 3, 4, 5].map((rating) => `<label><input type="radio" name="rating" value="${rating}" aria-label="${rating} étoile${rating === 1 ? '' : 's'} sur 5" required><span aria-hidden="true">★</span></label>`).join('')}</div>
      </fieldset>
      <div><label for="review-comment">Ton avis</label><textarea id="review-comment" class="in" name="comment" maxlength="600" required></textarea>
        <p class="small">Ton commentaire sera visible par tous après vérification. N’y indique pas de données personnelles.</p></div>
      <p class="review-error" role="alert"></p>
      <button class="b review-send" type="submit">Envoyer</button>
    </form>
  </dialog>`;
  footer.before(community);

  const list = community.querySelector('.review-list');
  const empty = community.querySelector('.community-empty');
  const status = community.querySelector('.community-status');
  const dialog = community.querySelector('dialog');
  const form = community.querySelector('form');
  const error = form.querySelector('.review-error');
  const send = form.querySelector('.review-send');
  const open = community.querySelector('.review-open');
  const pendingKey = 'rev_review_preview';
  let pending = [];
  let published = [];
  let fetchSequence = 0;
  let loadState = 'loading';

  try {
    const stored = JSON.parse(sessionStorage.getItem(pendingKey));
    if (Array.isArray(stored)) pending = stored;
  } catch {
    pending = [];
  }

  function savePending() {
    try {
      sessionStorage.setItem(pendingKey, JSON.stringify(pending));
    } catch {
      return;
    }
  }

  function renderReviews() {
    const items = document.createDocumentFragment();
    for (const [entries, preview] of [[pending, true], [published, false]]) {
      for (const { author, rating, comment } of entries) {
        const item = document.createElement('li');
        item.className = 'student-review';
        const reviewHead = document.createElement('div');
        reviewHead.className = 'student-review-head';
        const name = document.createElement('strong');
        if (author !== 'Anonyme') name.setAttribute('translate', 'no');
        name.textContent = author;
        const stars = document.createElement('span');
        stars.className = 'student-stars';
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', `Note : ${rating} sur 5`);
        stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
        reviewHead.append(name, stars);
        const text = document.createElement('p');
        text.setAttribute('translate', 'no');
        text.textContent = comment;
        item.append(reviewHead, text);
        if (preview) {
          const note = document.createElement('small');
          note.textContent = 'En attente de vérification · visible uniquement pour toi';
          item.append(note);
        }
        items.append(item);
      }
    }
    list.replaceChildren(items);
    empty.hidden = loadState !== 'error' && list.childElementCount > 0;
    empty.textContent = {
      loading: 'Chargement des avis…',
      ready: 'Pas encore d’avis publié. À toi d’ouvrir la discussion !',
      error: 'Impossible de charger les avis pour le moment.',
    }[loadState];
  }

  async function refreshCommunity() {
    const request = ++fetchSequence;
    try {
      const response = await fetch('/api/communaute');
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (request !== fetchSequence) return;
      published = data.reviews;
      const ids = new Set(published.map(({ id }) => id));
      pending = pending.filter(({ id }) => !ids.has(id));
      savePending();
      loadState = 'ready';
    } catch {
      if (request !== fetchSequence) return;
      loadState = 'error';
    }
    renderReviews();
  }

  open.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
  form.addEventListener('input', () => { error.textContent = ''; });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    const fields = new FormData(form);
    fields.set('review_id', crypto.randomUUID());
    const review = publicReview(Object.fromEntries(fields));
    if (!review) {
      error.textContent = 'Choisis une note et écris un commentaire avant d’envoyer ton avis.';
      return;
    }

    send.disabled = true;
    send.textContent = 'Envoi…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(fields),
      });
      if (!response.ok) throw new Error();
      pending.unshift(review);
      savePending();
      renderReviews();
      form.reset();
      dialog.close();
      status.textContent = 'Merci ! Ton avis a été envoyé.';
      setTimeout(refreshCommunity, 4000);
    } catch {
      error.textContent = 'Envoi impossible pour le moment. Ton avis est toujours dans le formulaire.';
    } finally {
      send.disabled = false;
      send.textContent = 'Envoyer';
    }
  });

  renderReviews();
  refreshCommunity();
  if (navigator.serviceWorker && !navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', refreshCommunity, { once: true });
  }
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) refreshCommunity();
  });
}
