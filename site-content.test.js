// The site is the AI commercial studio homepage plus Saints of Bad Luck. Old offers stay gone.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const exists = f => fs.existsSync(path.join(root, f));

const GONE = ['studio', 'tv', 'operations', 'systems', 'ai-visibility-audit', 'leak-check', 'sample-audit',
  'how-it-connects', 'security', 'book-teardown', 'booking-confirmed', 'product-visuals', 'workshops',
  'creative-sprint', 'drops', 'almano', 'tornado'];

test('old offer pages are removed and their URLs redirect home', () => {
  const v = JSON.parse(read('vercel.json'));
  const red = Object.fromEntries(v.redirects.map(r => [r.source, r.destination]));
  for (const g of GONE) {
    assert.ok(!exists(`${g}.html`), `${g}.html should be deleted`);
    assert.ok(red[`/${g}`], `/${g} should redirect`);
    assert.match(red[`/${g}`], /^\/(#\w+)?$/, `/${g} should land on the homepage`);
  }
  assert.ok(!v.crons, 'no email cron should run');
});

test('llms.txt and the sitemap describe only the current studio', () => {
  const llms = read('llms.txt');
  assert.match(llms, /AI commercial studio/);
  assert.doesNotMatch(llms, /SIGHT|Leak Audit|food & beverage|free teardown|\$750|\$15,000/i);
  const map = read('sitemap.xml');
  for (const g of GONE) assert.doesNotMatch(map, new RegExp(`vnmsfx\\.com/${g}<`));
});

test('every film on the homepage has media and a share page', () => {
  const js = read('portfolio/portfolio.js');
  const films = [...js.matchAll(/id: '([a-z0-9-]+)', n: '\d{2}'([^\n]*)/g)];
  assert.ok(films.length >= 13);
  for (const [, id, rest] of films) {
    // a card with href (Saints) links to its own show page: it needs only its loop and poster
    const linked = rest.includes('href:');
    if (!linked) assert.ok(exists(`film/${id}.html`), `film/${id}.html`);
    for (const s of linked ? ['-loop.mp4', '-loop-1080.mp4', '-poster.jpg'] : ['-1080.mp4', '-720.mp4', '-loop.mp4', '-loop-1080.mp4', '-poster.jpg'])
      assert.ok(exists(`portfolio/media/${id}${s}`), `${id}${s}`);
  }
});

test('homepage links only to pages that still exist', () => {
  const html = read('portfolio.html');
  for (const g of GONE) assert.doesNotMatch(html, new RegExp(`href="/${g}["/]`));
});
