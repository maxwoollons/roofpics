document.getElementById('yr').textContent = new Date().getFullYear();

// Reveal sections on scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold:.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Photos open in a pop-up. Click anywhere, × or Esc closes it.
const viewer = document.getElementById('viewer'), big = viewer?.querySelector('img');
document.querySelectorAll('a.shot').forEach(a => a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;   // still allow opening in a new tab on purpose
  e.preventDefault();
  big.src = a.href; big.alt = a.firstElementChild.alt;
  viewer.showModal();
  viewer.scrollTo((viewer.scrollWidth - viewer.clientWidth) / 2, 0);
}));
viewer?.addEventListener('click', () => viewer.close());
