const menu = document.getElementById('site-menu');
const menuToggle = document.querySelector('.menu-toggle[aria-controls="site-menu"]');
const home = menu.querySelector('[data-menu-home]');

menuToggle.addEventListener('click', () => {
  menu.showModal();
  menuToggle.setAttribute('aria-expanded', 'true');
});

menu.addEventListener('close', () => {
  if (menu.open) return;

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.focus({ preventScroll: true });
});

home.addEventListener('click', () => menu.close());

menu.addEventListener('click', (event) => {
  if (event.target === menu) {
    menu.close();
  }
});
