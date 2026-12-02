const toggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const nav = document.querySelector('.nav');

function setMenuOpen(open) {
  navLinks.classList.toggle('open', open);
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => {
  setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});
// Reset mobile menu state when the desktop navigation becomes visible.
const desktopNavigation = window.matchMedia('(min-width: 769px)');
desktopNavigation.addEventListener('change', event => {
  if (event.matches) setMenuOpen(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    toggle.focus();
  }
});
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Reveal older work before following a company logo or direct case-study link.
function revealCase(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return null;
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    if (parent.tagName === 'DETAILS') parent.open = true;
  }
  return target;
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => revealCase(link.getAttribute('href')));
});
function revealLinkedCase() {
  const target = revealCase(window.location.hash);
  if (target && window.location.hash) target.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', revealLinkedCase);
revealLinkedCase();

// A visible address remains usable when clipboard access or a mail app is unavailable.
const copyEmail = document.getElementById('copy-email');
if (copyEmail) {
  const emailAddress = document.getElementById('contact-email');
  const copyStatus = document.getElementById('copy-email-status');
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailAddress.value);
      copyStatus.textContent = 'Email address copied.';
    } catch {
      emailAddress.focus();
      emailAddress.select();
      copyStatus.textContent = 'The address is selected. Copy it and paste it into your email.';
    }
  });
}
