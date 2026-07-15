const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('tayrkive-theme');
if (savedTheme) root.dataset.theme = savedTheme;

toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'day' ? 'night' : 'day';
  root.dataset.theme = next;
  localStorage.setItem('tayrkive-theme', next);
});

const player = document.querySelector('.now-spinning');
document.querySelector('.play-button').addEventListener('click', (event) => {
  const playing = player.classList.toggle('playing');
  event.currentTarget.setAttribute('aria-pressed', String(playing));
});

const cursor = document.querySelector('.cursor-leaf');
window.addEventListener('mousemove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});
document.querySelectorAll('a,button,.curiosity-card').forEach((element) => {
  element.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%,-50%) rotate(10deg) scale(1.45)');
  element.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%,-50%) rotate(-25deg) scale(1)');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const dialog = document.querySelector('.lightbox');
const dialogImage = dialog.querySelector('img');
const dialogCaption = dialog.querySelector('p');
document.querySelectorAll('.scrap-card').forEach(card => {
  card.addEventListener('click', () => {
    dialogImage.src = card.dataset.image;
    dialogImage.alt = card.querySelector('img').alt;
    dialogCaption.textContent = card.dataset.caption;
    dialog.showModal();
  });
});
dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});