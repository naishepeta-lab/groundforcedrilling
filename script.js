const CONTACT_LINES = {
  primary: '263785719496',
  secondary: '263784459058'
};

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  const select = document.querySelector('select[name="service"]');
  if (!select) return;
  const wanted = link.dataset.service.toLowerCase();
  const match = [...select.options].find(option => option.text.toLowerCase() === wanted);
  if (match) select.value = match.value;
}));

document.querySelector('#quoteForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const recipient = data.get('whatsappLine') || CONTACT_LINES.primary;
  const lines = [
    'Hello Grounds Force Solutions, I would like a quotation.',
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone') || 'Not provided'}`,
    `Location: ${data.get('location')}`,
    `Service: ${data.get('service')}`,
    `Details: ${data.get('details') || 'Not provided'}`
  ];
  const url = `https://wa.me/${recipient}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const sections = [...document.querySelectorAll('main section[id], main section.hero')];
const navLinks = [...document.querySelectorAll('.nav a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id || 'top';
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));
}
