/* ═══════════════════════════════
   RENOVA ODONTOLOGIA — script.js
   ═══════════════════════════════ */

// ── SLIDER COM AUTOPLAY E FADE ──
let index = 0;
let autoplayTimer = null;
const slides = document.querySelectorAll('.slide');

function mudarImagem(direcao) {
    slides[index].classList.remove('ativo');
    index = (index + direcao + slides.length) % slides.length;
    slides[index].classList.add('ativo');
    clearInterval(autoplayTimer);
    autoplayTimer = null;
}

function iniciarAutoplay() {
    autoplayTimer = setInterval(() => {
        slides[index].classList.remove('ativo');
        index = (index + 1) % slides.length;
        slides[index].classList.add('ativo');
    }, 4000);
}

iniciarAutoplay();

// ── SCROLL: NAVBAR + PROGRESS BAR + ACTIVE LINK ──
const navbar      = document.getElementById('navbar');
const progressBar = document.getElementById('progress-bar');
const sections    = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.menu a');

window.addEventListener('scroll', () => {
    const scrollY   = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // navbar glass
    navbar.classList.toggle('nav-scrolled', scrollY > 60);

    // progress bar
    progressBar.style.width = (scrollY / docHeight * 100) + '%';

    // active section link
    let current = '';
    sections.forEach(sec => {
        if (scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
}, { passive: true });

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const menu      = document.getElementById('menu');

hamburger.addEventListener('click', () => menu.classList.toggle('aberto'));
menu.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => menu.classList.remove('aberto'))
);

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.10 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// ── 3D TILT NOS CARDS ──
// só com mouse: no toque o card ficaria inclinado
document.querySelectorAll('.tilt-card').forEach(card => {
    if (!matchMedia('(hover: hover)').matches) return;
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x  = e.clientX - rect.left  - rect.width  / 2;
        const y  = e.clientY - rect.top   - rect.height / 2;
        const rx = (-y / rect.height) * 9;
        const ry = ( x / rect.width ) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
        card.style.boxShadow = `${-ry * 1.2}px ${rx * 1.2 + 18}px 52px rgba(22,64,53,0.22)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform  = '';
        card.style.boxShadow  = '';
    });
});

// ── WHATSAPP FORM ──
document.getElementById('agendamento-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome     = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const servico  = document.getElementById('servico').value || 'Não especificado';
    const msg = `Olá! Gostaria de agendar uma consulta na Renova Odontologia.\n\nNome: ${nome}\nTelefone: ${telefone}\nServiço: ${servico}`;
    window.open(`https://wa.me/5583991342727?text=${encodeURIComponent(msg)}`, '_blank');
});
