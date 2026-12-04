// ==========================================
// 1. Плавная прокрутка для якорных ссылок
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
// 2. Анимация появления карточек и работ при скролле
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
// 3. 3D-анимация текста при скролле (Hero)
// ==========================================
const heroTitle = document.querySelector('.hero-title');

function handle3DScroll() {
    if (!heroTitle) return; // Проверка на наличие элемента

    const scrollY = window.scrollY;

    // Максимальное значение скролла для завершения анимации (например, 80% высоты экрана)
    const maxScroll = window.innerHeight * 0.8;

    // Вычисляем прогресс от 0 до 1
    let progress = Math.min(scrollY / maxScroll, 1);

    // Вычисляем положение Z (от -1000px до 0px)
    const currentZ = -1000 + (progress * 1000);

    // Вычисляем масштаб (от 0.1 до 1)
    const currentScale = 0.1 + (progress * 0.9);

    // Плавное появление (opacity от 0 до 1)
    let currentOpacity = (progress - 0.05) * 1.5;
    if (currentOpacity < 0) currentOpacity = 0;
    if (currentOpacity > 1) currentOpacity = 1;

    // Применяем стили
    heroTitle.style.transform = `translateZ(${currentZ}px) scale(${currentScale})`;
    heroTitle.style.opacity = currentOpacity;
}

// Оптимизация скролла через requestAnimationFrame (для плавности)
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            handle3DScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// Запуск при загрузке страницы
handle3DScroll();