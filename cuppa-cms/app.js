const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const dialog = document.querySelector('#join-dialog');
const form = document.querySelector('#join-form');
const type = document.querySelector('#interest-type');
const success = document.querySelector('#success');
let lastTrigger;
document.querySelectorAll('[data-join]').forEach(button => {
  button.addEventListener('click', () => {
    lastTrigger = button;
    closeMenu();
    form.reset();
    type.value = button.dataset.join;
    form.hidden = false;
    form.style.display = 'grid';
    success.hidden = true;
    document.querySelector('#dialog-title').textContent = button.dataset.join === 'gift' ? 'Gift membership' : 'Join the waiting list';
    document.querySelector('#dialog-intro').textContent = button.dataset.join === 'gift' ? 'Register your interest in giving a Cuppa membership.' : 'Leave your details to register your interest.';
    dialog.showModal();
  });
});
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#done').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => lastTrigger?.focus());
dialog.addEventListener('click', e => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  try {
    const entries = JSON.parse(localStorage.getItem('cuppa-preview-interests') || '[]');
    entries.push({name: String(data.get('name')).trim(), email: String(data.get('email')).trim(), interest: data.get('interest'), date: new Date().toISOString()});
    localStorage.setItem('cuppa-preview-interests', JSON.stringify(entries));
    form.style.display = 'none';
    success.hidden = false;
    document.querySelector('#dialog-title').textContent = 'Thank you';
    document.querySelector('#dialog-intro').textContent = '';
    document.querySelector('#done').focus();
  } catch {
    document.querySelector('.form-note').textContent = 'This browser could not save your details. Please check your browser storage settings and try again.';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
