const list = document.querySelector('.readings-list');
const rows = [...list.querySelectorAll('.reading')];
const portrait = list.querySelector('button.reading');
const inspirations = document.querySelector('.inspirations-scene');
const people = document.querySelector('#people');
const highlight = document.querySelector('#portrait-highlight');
const outline = document.querySelector('#active-outline');
const caption = document.querySelector('.portrait-name');
let pinned = null;
let hoveredPerson = null;
let focusedPerson = null;
let selectedPerson = null;

function renderPerson() {
  const person = hoveredPerson || focusedPerson || selectedPerson;
  caption.textContent = person?.getAttribute('aria-label') || '';
  highlight.setAttribute('visibility', person ? 'visible' : 'hidden');
  if (person) {
    const path = person.getAttribute('href');
    outline.setAttribute('href', path);
    if (path.endsWith('#leibniz')) highlight.removeAttribute('mask');
    else highlight.setAttribute('mask', 'url(#behind-leibniz)');
  }
  for (const control of people.children) {
    control.setAttribute('aria-pressed', String(control === selectedPerson));
  }
}

function clearPerson() {
  hoveredPerson = focusedPerson = selectedPerson = null;
  renderPerson();
}

function togglePerson(person) {
  selectedPerson = selectedPerson === person ? null : person;
  renderPerson();
}

for (const person of people.children) {
  person.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hoveredPerson = person;
    renderPerson();
  });
  person.addEventListener('pointerleave', () => {
    hoveredPerson = null;
    renderPerson();
  });
  person.addEventListener('focus', () => {
    focusedPerson = person.matches(':focus-visible') ? person : null;
    if (focusedPerson) hoveredPerson = null;
    renderPerson();
  });
  person.addEventListener('blur', () => {
    focusedPerson = null;
    renderPerson();
  });
  person.addEventListener('click', () => {
    focusedPerson = null;
    togglePerson(person);
  });
  person.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) togglePerson(person);
    }
  });
}

document.addEventListener('pointerdown', event => {
  if (!people.contains(event.target)) clearPerson();
});
renderPerson();

function show(selected) {
  if (selected) clearPerson();
  inspirations.hidden = Boolean(selected);
  for (const row of rows) {
    document.getElementById(row.getAttribute('aria-controls')).hidden = row !== selected;
  }
  portrait.setAttribute('aria-expanded', String(selected === portrait));
}

for (const row of rows) {
  row.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') show(row);
  });
  row.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') show(pinned);
  });
  row.addEventListener('focus', () => {
    if (row.matches(':focus-visible')) show(row);
  });
}
list.addEventListener('focusout', event => {
  if (!list.contains(event.relatedTarget)) show(pinned);
});
list.addEventListener('keydown', event => {
  // Make the drawing available before Tab chooses its next focus target.
  if (event.key === 'Tab' && !event.shiftKey && event.target === rows.at(-1)) {
    pinned = null;
    show(null);
  }
});
portrait.addEventListener('click', () => {
  pinned = pinned ? null : portrait;
  show(pinned);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    pinned = null;
    clearPerson();
    show(null);
  }
});
