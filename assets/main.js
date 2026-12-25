const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
const form = document.querySelector('#project-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Project enquiry: ${data.get('service')}`);
  const body = encodeURIComponent([
    `Name: ${data.get('name')}`,
    `Email: ${data.get('email')}`,
    `Service: ${data.get('service')}`,
    `Budget: ${data.get('budget')}`,
    '', 'Project outline:', data.get('brief')
  ].join('\n'));
  const status = document.querySelector('.form-status');
  status.textContent = 'Your email app should open with the enquiry prepared. Review it and press Send when ready.';
  window.location.href = `mailto:ghahramanim227@gmail.com?subject=${subject}&body=${body}`;
});
