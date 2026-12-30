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
    document.title = company.name;
    showEmpty(main, company, openInput);
  } else {
    const record = audit(company);
    const story = tellStory(record);
    document.title = `${company.name}: the company’s story`;
    showStory(main, record, story);
    $('nav').querySelector('[href="#money"]').hidden = !record.years.length;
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
// The sections did not exist when the browser first looked for the #link.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    else show(readCompany(examples[name]()));
    finish();
  });
}

// A link to a year that is folded away should open the list first.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  const target = link && document.getElementById(link.getAttribute('href').slice(1));
  if (!target) return;
  if (target.hidden) target.parentElement.querySelectorAll(':scope > [hidden]').forEach((el) => { el.hidden = false; });
  if (target.id === 'filings') target.querySelector('details').open = true;
});

await loadOriginal();
// The sections did not exist when the browser first looked for the #link.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
