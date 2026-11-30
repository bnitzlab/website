const list = document.querySelector('.readings-list');
const rows = [...list.querySelectorAll('.reading')];
const previews = document.querySelector('.previews');
const portraitToggle = document.querySelector('button[aria-controls="inspirations-scene"]');
const inspirations = document.querySelector('.inspirations-scene');
const portraitItems = document.querySelector('#people');
const portraitButtons = portraitItems.querySelectorAll('[role="button"]');
const highlight = document.querySelector('#portrait-highlight');
const outline = document.querySelector('#active-outline');
const caption = document.querySelector('.portrait-name');
let pinned = null;
let pointerPreview = false;
let hoveredItem = null;
let focusedItem = null;
let selectedItem = null;

function renderPortrait() {
  const item = hoveredItem || focusedItem || selectedItem;
  caption.textContent = item?.getAttribute('aria-label') || '';
  highlight.setAttribute('visibility', item ? 'visible' : 'hidden');
  if (item) {
    const shape = item.querySelector('use') || item;
    const path = shape.getAttribute('href');
    outline.setAttribute('href', path);
    if (path.endsWith('#leibniz')) highlight.removeAttribute('mask');
    else highlight.setAttribute('mask', 'url(#behind-leibniz)');
  }
  for (const button of portraitButtons) {
    button.setAttribute('aria-pressed', String(button === selectedItem));
  }
}

function clearPortrait() {
  hoveredItem = focusedItem = selectedItem = null;
  renderPortrait();
}

function toggleItem(item) {
  selectedItem = selectedItem === item ? null : item;
  renderPortrait();
}

for (const item of portraitItems.children) {
  item.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hoveredItem = item;
    renderPortrait();
  });
  item.addEventListener('pointerleave', () => {
    hoveredItem = null;
    renderPortrait();
  });
  item.addEventListener('focus', () => {
    focusedItem = item.matches(':focus-visible') ? item : null;
    if (focusedItem) hoveredItem = null;
    renderPortrait();
  });
  item.addEventListener('blur', () => {
    focusedItem = null;
    renderPortrait();
  });
}

for (const button of portraitButtons) {
  button.addEventListener('click', () => {
    focusedItem = null;
    toggleItem(button);
  });
  button.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) toggleItem(button);
    }
  });
}

document.addEventListener('pointerdown', event => {
  if (!portraitItems.contains(event.target)) clearPortrait();
});
renderPortrait();

function show(selected, fromPointer = false) {
  pointerPreview = fromPointer;
  inspirations.hidden = selected !== portraitToggle;
  if (inspirations.hidden) clearPortrait();
  portraitToggle.setAttribute('aria-expanded', String(!inspirations.hidden));
  for (const row of rows) {
    const active = row === selected;
    row.classList.toggle('is-previewed', active);
    document.getElementById(row.getAttribute('aria-controls')).hidden = !active;
  }
}

for (const row of rows) {
  row.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') show(row, true);
  });
  row.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && !previews.contains(event.relatedTarget)) show(pinned);
  });
  row.addEventListener('focus', () => {
    if (row.matches(':focus-visible')) show(row);
  });
}
previews.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && pointerPreview) show(pinned);
});
list.addEventListener('focusout', event => {
  if (!list.contains(event.relatedTarget)) show(pinned);
});
list.addEventListener('keydown', event => {
  // Restore the chosen panel before Tab looks for the next focus target.
  if (event.key === 'Tab' && !event.shiftKey && event.target === rows.at(-1)) {
    show(pinned);
  }
});
portraitToggle.addEventListener('click', () => {
  pinned = pinned === portraitToggle ? null : portraitToggle;
  show(pinned);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (inspirations.contains(document.activeElement)) portraitToggle.focus();
    pinned = null;
    show(null);
  }
});
