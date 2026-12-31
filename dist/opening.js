(() => {
  const header = document.querySelector('.nav-shell');
  const updateHeader = () => header.classList.toggle('at-top', window.scrollY < 25);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const photos = [...document.querySelectorAll('.hero-image')];
  const controls = document.querySelector('.photo-switch');
  const count = controls.querySelector('b');
  const [previous, next] = controls.querySelectorAll('button');
  let active = 0;
  function show(step) {
    active = (active + step + photos.length) % photos.length;
    photos.forEach((photo, index) => {
      photo.classList.toggle('current', index === active);
      photo.setAttribute('aria-hidden', String(index !== active));
    });
    count.textContent = String(active + 1).padStart(2, '0');
    controls.style.setProperty('--progress', (active + 1) / photos.length);
  }
  show(0);
  previous.addEventListener('click', () => show(-1));
  next.addEventListener('click', () => show(1));
  controls.hidden = false;
})();
