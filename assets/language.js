import { translate } from './translations.js?v=pwa';

const storageKey = 'rev_language';
const root = document.documentElement;
const attributes = ['aria-label', 'placeholder', 'title', 'alt', 'content'];
const metadata = 'meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]';
const ignored = 'script, style, noscript, [translate="no"]';
const originals = new WeakMap();
let language = 'fr';
let toggles;

function update(node, attribute, changed = false) {
  const element = attribute ? node : node.parentElement;
  if (!element || element.closest(ignored)) return;
  if (attribute === 'content' && !element.matches(metadata)) return;
  const value = attribute ? node.getAttribute(attribute) : node.data;
  const key = attribute || 'text';
  const previous = originals.get(node)?.[key];
  if (value == null || !value.trim()) {
    if (previous && changed) delete originals.get(node)[key];
    return;
  }
  const source = !changed && previous?.shown === value ? previous.source : value;
  const shown = language === 'en' ? translate(source) : source;
  if (shown !== source || previous) {
    if (!originals.has(node)) originals.set(node, {});
    originals.get(node)[key] = { source, shown };
  }
  if (shown === value) return;
  if (attribute) node.setAttribute(attribute, shown);
  else node.data = shown;
}

function scan(node) {
  if (!node.isConnected) return;
  if (node.nodeType === Node.TEXT_NODE) {
    update(node);
  } else if (node.nodeType === Node.ELEMENT_NODE && !node.matches(ignored)) {
    for (const attribute of attributes) {
      if (node.hasAttribute(attribute)) update(node, attribute);
    }
    for (const child of node.childNodes) scan(child);
  }
}

const observer = new MutationObserver((records) => {
  observer.disconnect();
  const changes = new Map();
  for (const { type, target, attributeName } of records) {
    if (!target.isConnected || type === 'childList') continue;
    if (!changes.has(target)) changes.set(target, new Set());
    changes.get(target).add(attributeName);
  }
  for (const [node, keys] of changes) {
    for (const attribute of keys) update(node, attribute, true);
  }
  for (const { addedNodes } of records) {
    for (const node of addedNodes) scan(node);
  }
  observe();
});

function observe() {
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
}

function savedLanguage() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return language;
  }
}

function setLanguage(next) {
  observer.disconnect();
  language = next === 'en' ? 'en' : 'fr';
  root.lang = language;
  scan(root);
  const english = language === 'en';
  const label = english ? 'Switch to French' : 'Traduire le site en anglais';
  for (const toggle of toggles) {
    toggle.textContent = english ? 'FR' : 'EN';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.hidden = false;
  }
  observe();
  document.dispatchEvent(new Event('rev-language-change'));
}

document.addEventListener('DOMContentLoaded', () => {
  toggles = document.querySelectorAll('.language-toggle');
  if (!toggles.length) return;
  setLanguage(savedLanguage());
  for (const toggle of toggles) {
    toggle.addEventListener('click', () => {
      const next = language === 'en' ? 'fr' : 'en';
      try { localStorage.setItem(storageKey, next); } catch {}
      setLanguage(next);
    });
  }
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) setLanguage(event.newValue);
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && (savedLanguage() === 'en' ? 'en' : 'fr') !== language) setLanguage(savedLanguage());
  });
});
