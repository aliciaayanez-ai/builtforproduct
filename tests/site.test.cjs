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
function page() {
  const toggle = element({ 'aria-expanded': 'false' }), navLinks = element(), nav = element();
  const logo = element({ href: '#' }), menuLink = element({ href: '#work' });
  const companyLink = element({ href: '#etsy' }), invalidLink = element({ href: '#missing' });
  const archive = element(); archive.tagName = 'DETAILS';
  const etsy = element(); etsy.parentElement = archive;
  const document = element(), window = element(), media = element();
  window.matchMedia = () => media; window.location = { hash: '' }; window.scrollY = 30;
  nav.querySelectorAll = () => [logo, menuLink];
  document.querySelector = selector => ({ '.mobile-toggle': toggle, '.nav-links': navLinks, '.nav': nav }[selector]);
  document.querySelectorAll = () => [logo, menuLink, companyLink, invalidLink];
  document.getElementById = id => ({ etsy }[id] || null);
  vm.runInNewContext(source, { document, window });
  return { toggle, navLinks, nav, logo, menuLink, companyLink, invalidLink, archive, etsy, document, window, media };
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
test('navigation initializes and responds to scrolling', async () => {
  const p = page(); await p.window.emit('scroll'); assert.equal(p.nav.classList.contains('scrolled'), true);
});
