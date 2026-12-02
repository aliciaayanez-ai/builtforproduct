const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../assets/site.js'), 'utf8');
function element(attributes = {}) {
  const events = {}, classes = new Set();
  return {
    events, attributes, parentElement: null, tagName: 'DIV', open: false, hidden: true,
    focused: false, selected: false, scrolls: 0,
    classList: { toggle(name, on) { on ? classes.add(name) : classes.delete(name); }, contains: name => classes.has(name) },
    addEventListener(name, fn) { (events[name] ||= []).push(fn); },
    emit(name, event = {}) { return Promise.all((events[name] || []).map(fn => fn(event))); },
    getAttribute: name => attributes[name], setAttribute(name, value) { attributes[name] = value; },
    focus() { this.focused = true; }, select() { this.selected = true; }, scrollIntoView() { this.scrolls++; }
  };
}
function page({ contact = false, clipboard } = {}) {
  const toggle = element({ 'aria-expanded': 'false' }), navLinks = element(), nav = element();
  const logo = element({ href: '#' }), menuLink = element({ href: '#work' });
  const companyLink = element({ href: '#etsy' }), invalidLink = element({ href: '#missing' });
  const archive = element(); archive.tagName = 'DETAILS';
  const etsy = element(); etsy.parentElement = archive;
  const copy = element(), email = element(), status = element(); email.value = 'alicia@builtforproduct.com';
  const document = element(), window = element(), media = element();
  window.matchMedia = () => media; window.location = { hash: '' }; window.scrollY = 30;
  nav.querySelectorAll = () => [logo, menuLink];
  document.querySelector = selector => ({ '.mobile-toggle': toggle, '.nav-links': navLinks, '.nav': nav }[selector]);
  document.querySelectorAll = () => [logo, menuLink, companyLink, invalidLink];
  document.getElementById = id => ({ etsy, ...(contact ? { 'copy-email': copy, 'contact-email': email, 'copy-email-status': status } : {}) }[id] || null);
  vm.runInNewContext(source, { document, window, navigator: { clipboard } });
  return { toggle, navLinks, nav, logo, menuLink, companyLink, invalidLink, archive, etsy, copy, email, status, document, window, media };
}
test('the home logo closes an open mobile menu', async () => {
  const p = page(); await p.toggle.emit('click'); await p.logo.emit('click');
  assert.equal(p.toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(p.navLinks.classList.contains('open'), false);
});
test('desktop resize resets menu state before returning to mobile', async () => {
  const p = page(); await p.toggle.emit('click'); await p.media.emit('change', { matches: true });
  assert.equal(p.toggle.getAttribute('aria-expanded'), 'false');
  await p.media.emit('change', { matches: false }); assert.equal(p.navLinks.classList.contains('open'), false);
});
test('Escape closes the menu and restores focus to the toggle', async () => {
  const p = page(); await p.toggle.emit('click'); await p.document.emit('keydown', { key: 'Escape' });
  assert.equal(p.toggle.getAttribute('aria-expanded'), 'false'); assert.equal(p.toggle.focused, true);
});
test('company links reveal archived cases, including repeat visits to the same hash', async () => {
  const p = page(); await p.companyLink.emit('click'); assert.equal(p.archive.open, true);
  p.archive.open = false; await p.companyLink.emit('click'); assert.equal(p.archive.open, true);
});
test('direct case hashes reveal the archive and scroll to the case', async () => {
  const p = page(); p.window.location.hash = '#etsy'; await p.window.emit('hashchange');
  assert.equal(p.archive.open, true); assert.equal(p.etsy.scrolls, 1);
});
test('unknown fragment links do not throw', async () => {
  const p = page(); await p.invalidLink.emit('click');
  p.window.location.hash = '#missing'; await p.window.emit('hashchange');
});
test('copy email writes the address and announces success', async () => {
  let written; const p = page({ contact: true, clipboard: { async writeText(value) { written = value; } } });
  assert.equal(p.copy.hidden, false); await p.copy.emit('click');
  assert.equal(written, 'alicia@builtforproduct.com'); assert.equal(p.status.textContent, 'Email address copied.');
});
test('clipboard denial selects the address and provides manual-copy instructions', async () => {
  const p = page({ contact: true, clipboard: { async writeText() { throw Error('Denied'); } } });
  await p.copy.emit('click'); assert.equal(p.email.focused, true); assert.equal(p.email.selected, true);
  assert.match(p.status.textContent, /selected.*Copy it/);
});
test('missing clipboard API still leaves a usable copy fallback', async () => {
  const p = page({ contact: true }); await p.copy.emit('click'); assert.equal(p.email.selected, true);
});
test('pages without the contact component initialize normally', async () => {
  const p = page(); await p.window.emit('scroll'); assert.equal(p.nav.classList.contains('scrolled'), true);
});
