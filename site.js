document.getElementById('yr').textContent = new Date().getFullYear();

// Reveal sections on scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold:.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
