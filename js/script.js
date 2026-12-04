// ==========================================
// 1. Плавная прокрутка
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================================
// 2. Анимация карточек (появление при скролле)
// ==========================================
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.bento-card, .work-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==========================================
// 3. 3D-выезд заголовка при загрузке страницы
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');

    if (heroTitle) {
        // Небольшая задержка (300 мс), чтобы текст успел
        // отрисоваться в исходном (далеком) положении, а затем вылетел
        setTimeout(() => {
            heroTitle.classList.add('animate-in');
        }, 300);
    }
});
