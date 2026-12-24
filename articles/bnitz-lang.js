const viewURL = document.querySelector('#bnitz-view').src;
const articleReader = document.querySelector('.lang-reader');
const otherExamples = document.querySelector('#other-examples');
const exampleList = otherExamples.querySelector('ul');
const selectedExample = document.querySelector('#selected-example');
const exampleTitle = document.querySelector('#example-title');
const exampleMetadata = document.querySelector('#example-metadata');

function paintText(container, article) {
  const marks = new Map();
  const fragment = document.createDocumentFragment();
  const ranges = article.spans.flatMap(planet =>
    BNITZModel.highlights(planet).map(range => ({...range, id: planet.id})));
  let offset = 0;
  for (const part of article.text.split(/(\r?\n[ \t]*(?:\r?\n)+)/)) {
    const end = offset + part.length;
    if (part.trim()) {
      const paragraph = document.createElement('p');
      const local = ranges.filter(range => range.start < end && range.end > offset).map(range => ({
        ...range,
        start: Math.max(0, range.start - offset),
        end: Math.min(part.length, range.end - offset),
      }));
      BNITZView.paintText(paragraph, part, local, (mark, matches) => marks.set(mark, matches));
      fragment.append(paragraph);
    }
    offset = end;
  }
  container.replaceChildren(fragment);
  return marks;
}

function linkChromeExtension() {
  const phrase = 'BNITZ Lang Chrome extension';
  const text = document.createTreeWalker(articleReader.querySelector('.lang-text'), NodeFilter.SHOW_TEXT);
  for (let node = text.nextNode(); node; node = text.nextNode()) {
    const start = node.data.indexOf(phrase);
    if (start === -1) continue;
    const link = document.createElement('a');
    link.href = 'https://chromewebstore.google.com/detail/dnfimkidfchbcnpgcfcjbnodjdnbacbl?utm_source=item-share-cb';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const range = new Range();
    range.setStart(node, start);
    range.setEnd(node, start + phrase.length);
    range.surroundContents(link);
    return;
  }
}

function createReader(reader, definitions, filterId) {
  const text = reader.querySelector('.lang-text');
  const map = reader.querySelector('.lang-map');
  const definition = reader.querySelector('.lang-definition');
  const legends = new Map();
  let marks;
  let selected;
  let hovered;

  function highlight() {
    const ids = new Set(hovered ? marks.get(hovered).map(range => range.id) : selected ? [selected.id] : []);
    BNITZView.select(map, ...ids);
    definition.textContent = [...ids].map(id => legends.get(id)).join(' ');
    for (const [mark, ranges] of marks) {
      mark.classList.toggle('is-highlighted', ranges.some(range => ids.has(range.id)));
    }
  }

  function select(planet) {
    selected = selected === planet ? null : planet;
    hovered = null;
    highlight();
  }

  function hover(mark) {
    if (mark === hovered) return;
    hovered = mark;
    highlight();
  }

  text.addEventListener('pointerover', event => {
    if (event.pointerType !== 'touch') hover(event.target.closest('mark'));
  });
  text.addEventListener('pointerleave', () => hover(null));
  map.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.target.closest('.planet')) event.preventDefault();
  });
  reader.addEventListener('keydown', event => {
    if (event.key === 'Escape') select(null);
  });
  return article => {
    selected = hovered = null;
    definition.textContent = '';
    legends.clear();
    marks = paintText(text, article);
    const drawing = document.createDocumentFragment();
    BNITZView.map(drawing, article, select, filterId);
    // Apply the lime highlight and dark-gray ink in one filter for WebKit.
    drawing.getElementById(filterId).querySelector('feColorMatrix').setAttribute(
      'values', '.87 -.2 0 0 .2  0 .8 0 0 .2  0 -.2 0 0 .2  0 0 0 1 0');
    // Resolve the upstream renderer's relative icon URLs against its own script.
    for (const image of drawing.querySelectorAll('image')) {
      image.setAttribute('href', new URL(image.getAttribute('href'), viewURL).href);
    }
    for (const planet of article.spans) {
      legends.set(planet.id, `${BNITZModel.label(planet)} — ${definitions[planet.relation ?? 'core']}`);
      if (planet.highlights?.length === 0) {
        drawing.querySelector(`[data-id="${CSS.escape(planet.id)}"]`).setAttribute('aria-label', BNITZModel.label(planet));
      }
    }
    map.replaceChildren(drawing);
  };
}

function addExample(name, article) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  const url = new URL(location.href);
  url.searchParams.set('paper', name);
  url.hash = '';
  link.href = url.href;
  link.className = 'reading';
  const title = document.createElement('span');
  title.textContent = article.title;
  const metadata = document.createElement('span');
  metadata.className = 'example-metadata';
  const author = document.createElement('span');
  author.textContent = article.author;
  const year = document.createElement('time');
  year.dateTime = year.textContent = article.year;
  metadata.append(author, year);
  link.append(title, metadata);
  item.append(link);
  exampleList.append(item);
  return link;
}

async function load() {
  if (typeof BNITZView === 'undefined') throw new Error('Could not load the BNITZ Lang renderer.');
  const response = await fetch(new URL('bnitz-lang.json?v=4', import.meta.url));
  if (!response.ok) throw new Error('Could not load the BNITZ Lang article.');
  const {article, definitions, examples} = await response.json();
  const paintArticle = createReader(articleReader, definitions, 'article-planet-lime');
  const paintExample = createReader(selectedExample.querySelector('.lang-reader'), definitions, 'example-planet-lime');
  paintArticle(article);
  linkChromeExtension();
  articleReader.hidden = false;

  const links = new Map();
  let currentLink;
  function showExample() {
    const name = new URLSearchParams(location.search).get('paper');
    const link = links.get(name);
    selectedExample.hidden = !link;
    if (!link || link !== currentLink) currentLink?.removeAttribute('aria-current');
    if (!link) {
      currentLink = undefined;
      return;
    }

    otherExamples.open = true;
    if (link !== currentLink) {
      const example = examples[name];
      link.setAttribute('aria-current', 'true');
      exampleTitle.textContent = example.title;
      const year = document.createElement('time');
      year.dateTime = year.textContent = example.year;
      exampleMetadata.replaceChildren(example.author, ' · ', year);
      if (example.source) {
        const source = document.createElement('a');
        source.textContent = 'source';
        source.href = example.source;
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        exampleMetadata.append(' · ', source);
      }
      paintExample(example);
      currentLink = link;
    }
  }

  for (const [name, example] of Object.entries(examples)) {
    const link = addExample(name, example);
    links.set(name, link);
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.href !== link.href) history.pushState(null, '', link.href);
      showExample();
    });
  }
  otherExamples.hidden = false;
  window.addEventListener('popstate', showExample);
  showExample();
}

load().catch(() => {
  const status = document.querySelector('.lang-status');
  status.textContent = 'Could not load the BNITZ Lang article.';
  status.hidden = false;
});
