const list = document.querySelector('.readings-list');
const rows = [...list.querySelectorAll('.reading')];
const previews = document.querySelector('.previews');
const mobileLayout = window.matchMedia('(max-width: 600px), (hover: none)');
const previewNavigation = previews.querySelector('.preview-navigation');
const articlePreviews = rows.map(row => [row, document.getElementById(row.getAttribute('aria-controls'))]);
const previewLinks = articlePreviews.map(([, preview]) => preview.querySelector('.preview-link'));
const portraitToggle = document.querySelector('button[aria-controls="inspirations-scene"]');
const inspirations = document.querySelector('.inspirations-scene');
const portraitItems = document.querySelector('#people');
const portraitButtons = portraitItems.querySelectorAll('[role="button"]');
const highlight = document.querySelector('#portrait-highlight');
const clippedHighlight = document.querySelector('#clipped-highlight');
const outline = document.querySelector('#active-outline');
const caption = document.querySelector('.portrait-name');
let pinned = null;
let mobileIndex = 0;
let pointerPreview = false;
let hoveredItem = null;
let focusedItem = null;
let selectedItem = null;

function renderPortrait() {
  const item = hoveredItem || focusedItem || selectedItem;
  caption.textContent = item?.getAttribute('aria-label') || '';
  highlight.setAttribute('visibility', item ? 'visible' : 'hidden');
  if (item) {
    const path = item.getAttribute('href');
    outline.setAttribute('href', path);
    if (path.endsWith('#leibniz')) highlight.removeAttribute('mask');
    else highlight.setAttribute('mask', 'url(#behind-leibniz)');
    if (item.classList.contains('portrait-object')) clippedHighlight.removeAttribute('mask');
    else clippedHighlight.setAttribute('mask', 'url(#without-carried-objects)');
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

for (const item of portraitButtons) {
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
  item.addEventListener('click', () => {
    focusedItem = null;
    toggleItem(item);
  });
  item.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) toggleItem(item);
    }
  });
}

document.addEventListener('pointerdown', event => {
  if (!portraitItems.contains(event.target)) clearPortrait();
});

function show(selected, fromPointer = false) {
  const isMobile = mobileLayout.matches;
  if (!selected && isMobile) selected = rows[mobileIndex];
  pointerPreview = fromPointer;
  inspirations.hidden = selected !== portraitToggle;
  previewNavigation.hidden = !isMobile || !inspirations.hidden;
  if (inspirations.hidden) clearPortrait();
  portraitToggle.setAttribute('aria-expanded', String(!inspirations.hidden));
  for (const [row, preview] of articlePreviews) {
    const active = row === selected;
    row.classList.toggle('is-previewed', active);
    if (isMobile && active) row.setAttribute('aria-current', 'true');
    else row.removeAttribute('aria-current');
    preview.hidden = !active;
  }
}

function movePreview(offset) {
  mobileIndex = (mobileIndex + offset + rows.length) % rows.length;
  show(pinned);
}

previewNavigation.querySelector('.previous-preview').addEventListener('click', () => movePreview(-1));
previewNavigation.querySelector('.next-preview').addEventListener('click', () => movePreview(1));
mobileLayout.addEventListener('change', () => show(pinned));
show(pinned);

for (const row of rows) {
  row.addEventListener('pointerenter', event => {
    if (!mobileLayout.matches && event.pointerType === 'mouse') show(row, true);
  });
  row.addEventListener('pointerleave', event => {
    if (!mobileLayout.matches && event.pointerType === 'mouse' && !previews.contains(event.relatedTarget)) {
      show(pinned);
    }
  });
  row.addEventListener('focus', () => {
    if (!mobileLayout.matches && row.matches(':focus-visible')) show(row);
  });
}
previews.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && pointerPreview) show(pinned);
});
list.addEventListener('focusout', event => {
  if (!list.contains(event.relatedTarget) && !event.relatedTarget?.matches('.preview-link')) show(pinned);
});
list.addEventListener('keydown', event => {
  if (mobileLayout.matches || event.key !== 'Tab') return;
  const index = rows.indexOf(event.target) - (event.shiftKey ? 1 : 0);
  const link = previewLinks[index];
  if (link) {
    event.preventDefault();
    show(rows[index]);
    link.focus();
  } else if (!event.shiftKey && event.target === rows.at(-1)) {
    show(pinned);
  }
});
previews.addEventListener('keydown', event => {
  if (mobileLayout.matches || event.key !== 'Tab' || !event.target.matches('.preview-link')) return;
  const index = previewLinks.indexOf(event.target);
  const row = rows[index + (event.shiftKey ? 0 : 1)];
  if (!row) return;
  event.preventDefault();
  row.focus();
});
previews.addEventListener('focusout', event => {
  if (!mobileLayout.matches && event.target.matches('.preview-link') && !list.contains(event.relatedTarget)) show(pinned);
});
portraitToggle.addEventListener('click', () => {
  pinned = pinned === portraitToggle ? null : portraitToggle;
  show(pinned);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (inspirations.contains(document.activeElement)) portraitToggle.focus();
    const row = rows[previewLinks.indexOf(document.activeElement)];
    if (row && !mobileLayout.matches) row.focus();
    pinned = null;
    show(null);
  }
});
