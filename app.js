const workspace = document.querySelector('main');
const rows = [...workspace.querySelectorAll('.reading')];
const portrait = workspace.querySelector('button.reading');
let pinned = null;

function show(selected) {
  for (const row of rows) {
    document.getElementById(row.getAttribute('aria-controls')).hidden = row !== selected;
  }
  portrait.setAttribute('aria-expanded', String(selected === portrait));
}

for (const row of rows) {
  row.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') show(row);
  });
  row.addEventListener('focus', () => {
    if (row.matches(':focus-visible')) show(row);
  });
}
workspace.addEventListener('pointerleave', () => show(pinned));
workspace.addEventListener('focusout', event => {
  if (!workspace.contains(event.relatedTarget)) show(pinned);
});
portrait.addEventListener('click', () => {
  pinned = pinned ? null : portrait;
  show(pinned);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    pinned = null;
    show(null);
  }
});
