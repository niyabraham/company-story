// Connects the steps: read, audit, tell, show.

import { parseText, readCompany, InputError } from './read.js';
import { audit } from './audit.js';
import { tellStory } from './story.js';
import { showStory, showEmpty, showError } from './view.js';
import { examples } from './examples.js';

const $ = (id) => document.getElementById(id);
const main = $('main');
const dialog = $('input');

function show(company) {
  const empty = company.filings.length === 0;
  $('nav').hidden = empty;
  if (empty) {
    document.title = `${company.name} | BoxSignal`;
    showEmpty(main, company, openInput);
  } else {
    const record = audit(company);
    const story = tellStory(record);
    document.title = `${company.name} | BoxSignal`;
    showStory(main, record, story);
    $('nav').querySelector('[href="#years"]').hidden = !record.years.length;
    $('nav').querySelector('[href="#story"]').hidden = !story.chapters.length;
  }
  $('foot').textContent = company.note;
}

function fail(error) {
  $('nav').hidden = true;
  $('foot').textContent = '';
  if (!(error instanceof InputError)) console.error(error);
  showError(main, error instanceof InputError ? error.message
    : 'Something in this file is not in the expected layout.', openInput);
}

async function loadOriginal() {
  try {
    const response = await fetch('data/filings.json');
    if (!response.ok) throw new Error(String(response.status));
    show(parseText(await response.text()));
  } catch (error) {
    fail(error instanceof InputError ? error
      : new InputError('The filings did not load. Check your connection and refresh the page.'));
  }
}

function openInput() {
  $('input-error').textContent = '';
  dialog.showModal();
}

function finish() {
  dialog.close();
  history.replaceState(null, '', location.pathname);
  scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

$('open-input').addEventListener('click', openInput);
$('close-input').addEventListener('click', () => dialog.close());

$('file').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5e6) {
    $('input-error').textContent = 'This file is over 5 MB. Choose a smaller one.';
    return;
  }
  $('text').value = await file.text();
  $('input-error').textContent = '';
});

$('input-form').addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    show(parseText($('text').value));
    finish();
  } catch (error) {
    $('input-error').textContent = error instanceof InputError ? error.message
      : 'Something in this file is not in the expected layout.';
  }
});

for (const button of document.querySelectorAll('[data-example]')) {
  button.addEventListener('click', async () => {
    const name = button.dataset.example;
    if (name === 'original') await loadOriginal();
    else show(readCompany(examples[name]()));
    finish();
  });
}

// A link to something folded away or filtered out should reveal it first.
function reveal(hash) {
  const target = hash.length > 1 && document.getElementById(hash.slice(1));
  if (!target) return null;
  if (target.hidden) document.querySelector('[data-group="all"]')?.click();
  if (target.tagName === 'DETAILS') target.open = true;
  if (target.id === 'filings') target.querySelector('details').open = true;
  return target;
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link) reveal(link.getAttribute('href'));
});

await loadOriginal();
// The sections did not exist when the browser first looked for the #link.
reveal(location.hash)?.scrollIntoView();
