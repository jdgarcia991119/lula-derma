// ─── NAVBAR SCROLL ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 48);
});

// ─── MOBILE MENU (overlay independent of nav) ───
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function openMenu() {
    mobileMenu.classList.add('is-open');
    hamburger.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}
function closeMenu() {
    mobileMenu.classList.remove('is-open');
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
    mobileMenu.classList.contains('is-open') ? closeMenu() : openMenu();
});

// Close on any link click inside the overlay
mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        closeMenu();
    });
});

// Close on backdrop tap (clicking outside links)
mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
});

// ─── PARALLAX ───
const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.2) {
        heroBg.style.transform = `translateY(${y * 0.45}px) scale(1.05)`;
    }
}, { passive: true });

// ─── SCROLL REVEAL ───
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── SMOOTH SCROLL LINKS ───
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

// ─── LIMPIAR FORMULARIO AL CARGAR ───
window.addEventListener('load', () => {
    document.querySelectorAll('.form-inner input, .form-inner select').forEach(el => {
        if (el.tagName === 'SELECT') el.selectedIndex = 0;
        else el.value = '';
    });
});

// ─── FORM SUBMIT ───
function handleFormSubmit(btn) {
    const form = btn.closest('.form-inner');
    const name = form.querySelector('input[type=text]').value.trim();
    const phone = form.querySelector('input[type=tel]').value.trim();
    const service = form.querySelector('select').value;
    if (!name || !phone) { alert('Por favor completa nombre y teléfono.'); return; }
    const msg = `Hola, me gustaría agendar una cita.\n\nNombre: ${name}\nTeléfono: ${phone}\nTratamiento: ${service || 'Por definir'}`;
    window.open(`https://wa.me/524497959317?text=${encodeURIComponent(msg)}`, '_blank');
    // Limpiar campos tras enviar
    form.querySelectorAll('input').forEach(el => el.value = '');
    form.querySelector('select').selectedIndex = 0;
}