const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    });
  });
}

document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    const active = button.classList.toggle('active');
    button.textContent = active ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(active));
  });
});

document.querySelectorAll('.product-wrap').forEach(wrap => {
  const grid = wrap.querySelector('.product-grid');
  const previous = wrap.querySelector('.prev');
  const next = wrap.querySelector('.next');
  const scrollAmount = () => Math.max(grid.clientWidth / 2, 180);
  previous.addEventListener('click', () => grid.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
  next.addEventListener('click', () => grid.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
});

const form = document.querySelector('.subscribe-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('.form-message').textContent = 'Thank you for subscribing!';
    form.reset();
  });
}
