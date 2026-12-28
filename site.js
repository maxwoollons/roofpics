document.getElementById('yr').textContent = new Date().getFullYear();

// Inspection lens (3x magnifier). Mouse: hover. Touch: tap to open, drag to move, tap to close.
document.querySelectorAll('.shot').forEach(shot => {
  const img = shot.querySelector('img'), lens = shot.querySelector('.lens'), Z = 3;
  lens.style.backgroundImage = `url(${img.currentSrc || img.src})`;
  let touch = false;
  const move = e => {
    const r = shot.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, h = lens.offsetWidth / 2;
    lens.style.transform = `translate(${x - h}px, ${y - h}px)`;
    lens.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
    lens.style.backgroundPosition = `${-x * Z + h}px ${-y * Z + h}px`;
  };
  shot.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; if (touch && shot.classList.contains('on')) move(e); });
  shot.addEventListener('pointermove', e => { if (shot.classList.contains('on')) move(e); });
  shot.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { shot.classList.add('on'); move(e); } });
  shot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') shot.classList.remove('on'); });
  shot.addEventListener('click', e => { if (touch && shot.classList.toggle('on')) move(e); });
});

// Reveal sections on scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold:.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
