const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.desktop-nav a');

toggle?.addEventListener('click', () => {
  const open = header.classList.toggle('nav-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navLinks.forEach(link => link.addEventListener('click', () => {
  header.classList.remove('nav-open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

const form = document.querySelector('#inquiry-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent('Project enquiry — ' + data.get('name'));
  const body = encodeURIComponent(
    'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') +
    '\n\nA little about the project:\n' + data.get('brief')
  );
  const note = document.querySelector('#form-note');
  note.textContent = 'Opening your email app with the project brief…';
  window.location.href = 'mailto:hello@afterlight.studio?subject=' + subject + '&body=' + body;
});