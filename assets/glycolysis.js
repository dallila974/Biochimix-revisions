import { compounds, enzymes, fermentation, phases, quiz, references, steps, topics, transfers } from './glycolysis-data.js';
import { carbonCount, drawMolecule } from './glycolysis-diagrams.js';

const root = document.getElementById('glycolysis');
const english = () => document.documentElement.lang === 'en';
const text = (copy) => copy[english() ? 1 : 0];
const say = (french, translation) => english() ? translation : french;
const tabs = {
  fiches: ['Fiches & Étapes', 'Study notes & steps'],
  molecules: ['Reconnaître les molécules', 'Recognize the molecules'],
  reactions: ['Construire la réaction', 'Build the reaction'],
  qcm: ['QCM & Régulation', 'Quiz & regulation'],
};
const tabIds = Object.keys(tabs);
const fromHash = () => tabIds.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'fiches';
const state = { tab: fromHash(), filter: 'all', openSteps: new Set() };
let moleculeDeck = [];
let reactionDeck = [];

function shuffle(items) {
  const order = [...items];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[other], order[index]] = [order[index], order[other]];
  }
  return order;
}

function take(deck, pool, previous) {
  if (!deck.length) {
    deck.push(...shuffle(pool));
    if (deck[0] === previous) deck.push(deck.shift());
  }
  return { id: deck.shift(), round: pool.length - deck.length, total: pool.length };
}

function options(answer, other, limit = 3) {
  return shuffle([answer, ...shuffle(other.filter((value) => value !== answer)).slice(0, limit - 1)]);
}

function choice(key, answer, choices) {
  return { key, answer, choices };
}

function attempt(fields, extra) {
  return { ...extra, fields, selected: {}, checked: null, recorded: false, hint: false, incomplete: false };
}

function moleculeRound(previous) {
  const identity = take(moleculeDeck, Object.keys(references), previous);
  const { id } = identity;
  const [number, role] = references[id];
  const step = number ? steps[number - 1] : fermentation;
  const phase = !number ? 'fermentation' : number > 5 ? 'payoff' : 'investment';
  const plausiblePhases = ['investment', 'payoff', 'fermentation'].flatMap((name) => [3, 6].map((count) => `${count}-${name}`));
  const classification = `${carbonCount(id)}-${phase}`;
  const alternativeNames = Object.keys(compounds).filter((name) => carbonCount(name) === carbonCount(id));
  return attempt([
    choice('name', id, options(id, alternativeNames, 4)),
    choice('classification', classification, options(classification, plausiblePhases, 4)),
    choice('enzyme', step.enzyme, options(step.enzyme, Object.keys(enzymes), 4)),
  ], { ...identity, step, role });
}

function reactionRound(previous) {
  const identity = take(reactionDeck, steps.map((step) => step.number), previous);
  const step = steps[identity.id - 1];
  const pools = {
    substrate: steps.map((entry) => entry.substrate), enzyme: steps.map((entry) => entry.enzyme),
    transfer: Object.keys(transfers).filter((name) => name !== 'ldh'), product: steps.map((entry) => entry.product),
  };
  const missing = new Set(shuffle(Object.keys(pools)).slice(0, 2 + (identity.round - 1) % 3));
  return attempt(Object.keys(pools).map((key) => (
    choice(key, step[key], missing.has(key) ? options(step[key], pools[key].filter((value) => value !== step.substrate && value !== step.product)) : [])
  )), { ...identity, step });
}

function quizRound(index = 0) {
  const entry = quiz[index];
  return attempt([choice('answer', '0', shuffle(entry.options.map((option, value) => String(value))))], { index, entry });
}

function label(id, multiplier = 1) {
  return id.split('+').map((item) => `${multiplier > 1 ? `${multiplier} ` : ''}${text(compounds[item])}`).join(' + ');
}

function equation(left, arrow, right, multiplier = 1) {
  const side = (terms) => terms.map((term) => `${multiplier > 1 ? `${multiplier} ` : ''}${term}`).join(' + ');
  return `<div class="gly-equation"><span>${side(left)}</span><span class="gly-arrow">${arrow}</span><span>${side(right)}</span></div>`;
}

function stepEquation(step, multiplier = 1) {
  const transfer = transfers[step.transfer];
  const names = (ids) => ids.split('+').map((id) => text(compounds[id]));
  return equation([...names(step.substrate), ...transfer.left], step.irreversible ? '→' : '⇌', [...names(step.product), ...transfer.right], multiplier);
}

function badge(copy, style = 'sky') {
  return `<span class="gly-badge gly-${style}">${copy}</span>`;
}

function phaseName(step) {
  return text(phases[step.number > 5 ? 'payoff' : 'investment']);
}

function summary() {
  return `<section class="card gly-summary">
    <h2>${say('Bilan & équation nette', 'Net equation & yield')}</h2>
    <p class="small">${say('Dans le cytosol · Par molécule de glucose, sans consommation directe d’O₂', 'In the cytosol · Per glucose molecule, with no direct O₂ consumption')}</p>
    ${equation(['Glucose', '2 ADP', '2 Pᵢ', '2 NAD⁺'], '→', [say('2 pyruvates', '2 pyruvate'), '2 ATP', '2 NADH', '2 H⁺', '2 H₂O'])}
    <div class="gly-yields">
      <div class="gly-rose"><span>${text(phases.investment)}</span><strong>−2 ATP</strong></div>
      <div class="gly-lilac"><span>${text(phases.payoff)}</span><strong>+4 ATP · +2 NADH</strong></div>
      <div class="gly-solar"><span>${say('Gain net', 'Net yield')}</span><strong>2 ATP · 2 NADH</strong></div>
    </div>
    <p class="gly-carbon"><b>${say('1 glucose (6 C) → 2 pyruvates (3 C chacun)', '1 glucose (6 C) → 2 pyruvate molecules (3 C each)')}</b></p>
  </section>`;
}

function stepCard(step) {
  const payoff = step.number > 5;
  return `<details class="gly-step ${payoff ? 'gly-later' : ''}" data-step="${step.number}"${state.openSteps.has(String(step.number)) ? ' open' : ''}>
    <summary><span class="gly-step-index">${String(step.number).padStart(2, '0')}</span><span class="gly-step-title">${text(step.name)}
      <small>${label(step.substrate)} ${step.irreversible ? '→' : '⇌'} ${label(step.product)}</small></span>
      ${step.irreversible ? badge(say('Irréversible / Régulation', 'Irreversible / Regulation'), 'rose') : badge(say('Réversible', 'Reversible'))}
    </summary>
    <div class="gly-step-body">${stepEquation(step)}
      <dl class="gly-facts"><div><dt>${say('Enzyme', 'Enzyme')}</dt><dd>${text(enzymes[step.enzyme])}</dd></div>
      <div><dt>${say('Cofacteurs et bilan', 'Cofactors and yield')}</dt><dd>${text(transfers[step.transfer].label)}${payoff && step.transfer !== 'none' ? ` · ${say('×2 par glucose', '×2 per glucose')}` : ''}</dd></div></dl>
      <p>${text(step.note)}</p>
    </div></details>`;
}

function topicCard(topic, className = '') {
  const { title, ...entries } = topic;
  const items = Object.values(entries).map((copy) => {
    const highlighted = text(copy).replace(/\{(sky|rose|solar|lilac|mint):([^}]+)\}/g, '<mark class="gly-keyword gly-keyword--$1">$2</mark>');
    return `<li>${highlighted}</li>`;
  });
  return `<section class="card gly-topic ${className}"><h3>${text(title)}</h3><ul>${items.join('')}</ul></section>`;
}

function extraTopics() {
  const { fate, regulation, connections, clinic } = topics;
  return `<div class="gly-topics">
    <section class="card gly-topic gly-fate"><h3>${text(fate.title)}</h3>
      <div class="gly-fate-grid"><div><h4>${text(fate.aerobic)}</h4><p>${text(fate.oxidation)}</p>
        ${equation(['Pyruvate', 'CoA-SH', 'NAD⁺'], '→', [say('Acétyl-CoA', 'Acetyl-CoA'), 'CO₂', 'NADH', 'H⁺'])}<p>${text(fate.respiration)}</p></div>
      <div><h4>${text(fate.anaerobic)}</h4><p>${text(fate.animals)}</p>${stepEquation(fermentation)}
        <p>${text(fate.yeast)}</p>
        ${equation(['Pyruvate'], '→', [say('Acétaldéhyde', 'Acetaldehyde'), 'CO₂'])}
        ${equation([say('Acétaldéhyde', 'Acetaldehyde'), 'NADH', 'H⁺'], '→', [say('Éthanol', 'Ethanol'), 'NAD⁺'])}</div></div>
    </section>
    ${topicCard(regulation)}${topicCard(connections)}${topicCard(clinic, 'gly-clinic')}
    <aside class="card gly-topic gly-takeaway" aria-labelledby="gly-takeaway-title">
      <h3 id="gly-takeaway-title"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6m-5 3h4M9 15c0-2-3-3-3-6a6 6 0 0 1 12 0c0 3-3 4-3 6"/></svg>${say('À retenir', 'Key takeaway')}</h3>
      <p>${say('La glycolyse fournit <strong>2 ATP nets par glucose</strong>. Ses trois étapes irréversibles sont catalysées par l’hexokinase (ou la glucokinase), la PFK-1 et la pyruvate kinase. La formation de lactate régénère le NAD⁺ nécessaire pour poursuivre la glycolyse.', 'Glycolysis yields <strong>2 net ATP per glucose</strong>. Its three irreversible steps are catalyzed by hexokinase (or glucokinase), PFK-1 and pyruvate kinase. Lactate formation regenerates the NAD⁺ that glycolysis needs to continue.')}</p>
    </aside>
  </div>`;
}

function library() {
  const filters = {
    all: ['Toutes les étapes', 'All steps'], investment: phases.investment, payoff: phases.payoff,
    extra: ['Devenir du pyruvate & Régulation', 'Pyruvate fate & regulation'],
  };
  const phaseSection = (phase, phaseSteps, hint) => `<section class="gly-phase"><h3>${text(phases[phase])}</h3><p class="small">${hint}</p>${phaseSteps.map(stepCard).join('')}</section>`;
  return `${summary()}
    <div class="row gly-filters" role="group" aria-label="${say('Filtrer les fiches', 'Filter the study notes')}">
      ${Object.entries(filters).map(([key, copy]) => `<button type="button" data-action="filter" data-value="${key}" data-focus="filter-${key}" class="b2" aria-pressed="${state.filter === key}">${text(copy)}</button>`).join('')}
    </div>
    ${state.filter === 'all' || state.filter === 'investment' ? phaseSection('investment', steps.slice(0, 5), say('Étapes 1 à 5 · Du glucose aux deux GAP', 'Steps 1–5 · From glucose to two GAP molecules')) : ''}
    ${state.filter === 'all' || state.filter === 'payoff' ? phaseSection('payoff', steps.slice(5), say('Étapes 6 à 10 · Une réaction par GAP, donc ×2 par glucose', 'Steps 6–10 · One reaction per GAP, so ×2 per glucose')) : ''}
    ${state.filter === 'all' || state.filter === 'extra' ? extraTopics() : ''}`;
}

function choiceGroup(item, field, title, display) {
  if (!field.choices.length) return `<div class="gly-choice-group gly-given"><b>${title}</b><p>${display(field.answer)}</p></div>`;
  const showAnswer = item.checked !== null;
  const selected = item.selected[field.key];
  return `<fieldset class="gly-choice-group"><legend>${title}</legend><div class="gly-options">
    ${field.choices.map((id) => {
      const verdict = showAnswer ? (id === field.answer ? ' ok' : id === selected ? ' ko' : '') : '';
      const mark = !verdict ? '' : verdict === ' ok' ? say('Bonne réponse : ', 'Correct answer: ') : say('Réponse incorrecte : ', 'Incorrect answer: ');
      return `<button type="button" class="op${verdict}" data-action="select" data-field="${field.key}" data-value="${id}" data-focus="${field.key}-${id}" aria-pressed="${id === selected}"${showAnswer ? ' disabled' : ''}>${mark ? `<span class="gly-sr">${mark}</span>` : ''}${display(id)}</button>`;
    }).join('')}</div></fieldset>`;
}

function control(action, copy, style = 'b2') {
  return `<button type="button" class="${style}" data-action="${action}" data-focus="${action}">${copy}</button>`;
}

function feedback(item, correction) {
  if (item.incomplete) return `<p class="gly-feedback gly-solar" tabindex="-1" role="status" data-focus="feedback">${say('Choisis une réponse dans chaque groupe avant de vérifier.', 'Choose an answer in each group before checking.')}</p>`;
  if (item.checked === null) return '';
  const verdict = item.checked ? say('Bonne réponse !', 'Correct!') : say('Pas tout à fait. Voici la correction.', 'Not quite. Here’s the explanation.');
  return `<div class="gly-feedback ${item.checked ? 'ok' : 'ko'}" tabindex="-1" role="status" data-focus="feedback"><b>${verdict}</b>${correction}</div>`;
}

function exerciseHeader(style, title, position) {
  return `<div class="gly-exercise-header">${badge(position, style)}<h2 tabindex="-1" data-focus="exercise">${title}</h2></div>`;
}

function roundLabel(item) {
  return `${say('Exercice', 'Exercise')} ${item.round} / ${item.total}`;
}

function recognition() {
  const item = state.molecules ??= moleculeRound();
  const { step, role } = item;
  const [name, classification, catalyst] = item.fields;
  const enzymePrompt = role === 'substrate' ? say('Quelle enzyme consomme cette molécule', 'Which enzyme uses this molecule') : say('Quelle enzyme produit cette molécule', 'Which enzyme produces this molecule');
  const context = step.number ? say(` à l’étape ${step.number} ?`, ` in step ${step.number}?`) : say(' pendant la fermentation lactique ?', ' during lactic fermentation?');
  return `<section class="card gly-exercise">
    ${exerciseHeader('sky', say('Quel est cet intermédiaire ?', 'Which molecule is this?'), roundLabel(item))}
    <figure class="gly-figure">${drawMolecule(item.id, english())}<figcaption>${say('Forme ouverte pour les sucres · Les groupements phosphate sont repérés en bleu.', 'Open-chain forms for sugars · Phosphate groups are marked in blue.')}</figcaption></figure>
    <div class="gly-question-stack">
      ${choiceGroup(item, name, say('1. Quel est le nom exact de la molécule ?', '1. What is the exact name of the molecule?'), label)}
      ${choiceGroup(item, classification, say('2. Combien de carbones contient-elle, et à quelle phase appartient-elle dans l’étape étudiée ?', '2. How many carbons does it have, and which phase does it belong to in this step?'), (id) => {
        const [count, phase] = id.split('-');
        return `${count} C · ${text(phases[phase])}`;
      })}
      ${choiceGroup(item, catalyst, `3. ${enzymePrompt}${context}`, (id) => text(enzymes[id]))}
    </div>
    ${feedback(item, `<p><b>${label(item.id)}</b> · ${carbonCount(item.id)} C · ${step.number ? phaseName(step) : text(phases.fermentation)} · ${text(enzymes[step.enzyme])}</p>${stepEquation(step)}<p>${item.id === 'gap' ? `${say('Le GAP est formé en phase 1 puis utilisé en phase 2 par la GAPDH. ', 'GAP is made in phase 1 and then used in phase 2 by GAPDH. ')}` : ''}${text(step.note)}</p>`)}
    <div class="row gly-controls">${item.checked === null ? control('check', say('Vérifier', 'Check'), 'b') : control('next', say('Molécule suivante', 'Next molecule'), 'b')}</div>
  </section>`;
}

function reaction() {
  const item = state.reactions ??= reactionRound();
  const { step } = item;
  const payoff = step.number > 5;
  const names = {
    substrate: ['Substrat de départ', 'Starting substrate'], enzyme: ['Enzyme catalyseur', 'Catalyzing enzyme'],
    transfer: ['Cofacteurs et bilan énergétique', 'Cofactors and energy yield'], product: ['Produit formé', 'Product formed'],
  };
  const quantity = (id) => label(id, payoff ? 2 : 1);
  const display = { substrate: quantity, enzyme: (id) => text(enzymes[id]), transfer: (id) => text(transfers[id].label), product: quantity };
  const slots = item.fields.map((field) => field.choices.length ? item.selected[field.key] : field.answer);
  const slot = (position) => slots[position] ? display[item.fields[position].key](slots[position]) : '…';
  return `<section class="card gly-exercise">
    ${exerciseHeader('lilac', say(`Reconstruis l’étape ${step.number}`, `Rebuild step ${step.number}`), roundLabel(item))}
    <p class="small">${phaseName(step)}${payoff ? ` · ${say('×2 par molécule de glucose', '×2 per glucose molecule')}` : ''}</p>
    <div class="gly-reaction-preview"><span>${slot(0)}</span><span class="gly-arrow">${step.irreversible ? '→' : '⇌'}</span><span>${slot(3)}</span></div>
    <p class="small">${say('Complète les éléments manquants. Les cartes déjà remplies sont des repères.', 'Fill in the missing pieces. Prefilled cards are there to guide you.')}</p>
    <div class="gly-reaction-grid">${item.fields.map((field) => choiceGroup(item, field, text(names[field.key]), display[field.key])).join('')}</div>
    ${item.recorded && item.checked === null ? `<p class="small">${say('Nouvel essai libre : seul le premier est comptabilisé.', 'Try again for practice: only the first attempt counts.')}</p>` : ''}
    ${item.hint && item.checked === null ? `<p class="gly-feedback gly-solar" tabindex="-1" role="status" data-focus="hint-text"><b>${say('Indice :', 'Hint:')}</b> ${text(step.name)}. ${payoff ? say('Deux molécules issues du glucose passent par cette étape.', 'Two molecules derived from glucose go through this step.') : say('Cette étape appartient à la phase d’investissement.', 'This step is part of the investment phase.')}</p>` : ''}
    ${feedback(item, `<p><b>${text(step.name)}</b> · ${text(enzymes[step.enzyme])}</p>${stepEquation(step, payoff ? 2 : 1)}<p>${text(step.note)}</p>`)}
    <div class="row gly-controls">
      ${item.checked === null ? control('hint', say('Indice', 'Hint')) + control('check', say('Vérifier', 'Check'), 'b') : control('next', say('Réaction suivante', 'Next reaction'), 'b')}
      ${control('reset', say('Réinitialiser', 'Reset'))}
    </div>
  </section>`;
}

function quizPanel() {
  const item = state.qcm ??= quizRound();
  const { entry, index } = item;
  const levels = [['Les bases', 'The basics'], ['Régulation & bilans', 'Regulation & yields'], ['Applications cliniques', 'Clinical applications']];
  const last = index === quiz.length - 1;
  return `<section class="card gly-exercise">
    ${exerciseHeader('solar', text(levels[entry.level]), `Question ${index + 1} / ${quiz.length}`)}
    ${choiceGroup(item, item.fields[0], text(entry.question), (id) => text(entry.options[Number(id)]))}
    ${feedback(item, `<p>${text(entry.explanation)}</p>`)}
    <div class="row gly-controls">${item.checked === null ? control('check', say('Vérifier', 'Check'), 'b') : control('next', last ? say('Recommencer le QCM', 'Restart the quiz') : say('Question suivante', 'Next question'), 'b')}</div>
  </section>`;
}

const panels = { fiches: library, molecules: recognition, reactions: reaction, qcm: quizPanel };

function render(focus) {
  for (const details of root.querySelectorAll('details[data-step]')) {
    if (details.open) state.openSteps.add(details.dataset.step);
    else state.openSteps.delete(details.dataset.step);
  }
  const active = document.activeElement;
  const previousFocus = root.contains(active) && active.dataset.focus;
  root.innerHTML = `<nav class="gly-tabs" role="tablist" aria-label="${say('Activités de glycolyse', 'Glycolysis activities')}">
    ${tabIds.map((key) => `<button type="button" role="tab" id="gly-tab-${key}" aria-controls="gly-panel-${key}" aria-selected="${state.tab === key}" tabindex="${state.tab === key ? 0 : -1}" class="gly-tab-${key}" data-action="tab" data-value="${key}" data-focus="tab-${key}">${text(tabs[key])}</button>`).join('')}
  </nav>
  ${tabIds.map((key) => `<div role="tabpanel" id="gly-panel-${key}" aria-labelledby="gly-tab-${key}" tabindex="0"${state.tab === key ? '' : ' hidden'}>${state.tab === key ? panels[key]() : ''}</div>`).join('')}`;
  const target = focus || previousFocus;
  if (target) root.querySelector(`[data-focus="${target}"]`)?.focus({ preventScroll: !focus });
}

function showTab(tab, focus = true) {
  state.tab = tab;
  history.replaceState(null, '', `#${tab}`);
  render(focus ? `tab-${tab}` : undefined);
}

root.addEventListener('keydown', (event) => {
  const current = event.target.closest('[role="tab"]');
  if (!current) return;
  const index = tabIds.indexOf(current.dataset.value);
  const destinations = { ArrowLeft: (index + tabIds.length - 1) % tabIds.length, ArrowRight: (index + 1) % tabIds.length, Home: 0, End: tabIds.length - 1 };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  showTab(tabIds[destinations[event.key]]);
});

root.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, value, field } = button.dataset;
  if (action === 'tab') return showTab(value);
  if (action === 'filter') {
    state.filter = value;
    return render();
  }
  const item = state[state.tab];
  if (action === 'select') {
    item.selected[field] = value;
    item.incomplete = false;
    return render();
  }
  if (action === 'check') {
    if (item.checked !== null) return;
    const graded = item.fields.filter((entry) => entry.choices.length);
    item.incomplete = graded.some((entry) => !Object.hasOwn(item.selected, entry.key));
    if (!item.incomplete) {
      item.checked = graded.every((entry) => item.selected[entry.key] === entry.answer);
      if (!item.recorded) {
        reviewProgress.record('gly', item.checked);
        item.recorded = true;
      }
    }
    return render('feedback');
  }
  if (action === 'hint') {
    item.hint = true;
    return render('hint-text');
  }
  if (action === 'reset') {
    Object.assign(item, { selected: {}, checked: null, hint: false, incomplete: false });
    return render();
  }
  if (action === 'next') {
    if (state.tab === 'molecules') state.molecules = moleculeRound(item.id);
    if (state.tab === 'reactions') state.reactions = reactionRound(item.id);
    if (state.tab === 'qcm') state.qcm = quizRound((item.index + 1) % quiz.length);
    return render('exercise');
  }
});

window.addEventListener('hashchange', () => {
  state.tab = fromHash();
  render();
});
document.addEventListener('rev-language-change', () => render());
render();
