export function initBurgerMenu() {
    const burger = document.querySelector('.burger');
    const menu = document.querySelector('.header__wrapper');

    if (!burger || !menu) return;

    burger.addEventListener('click', () => {
        const isActive = burger.classList.toggle('active');
        menu.classList.toggle('active');

        // блокируем / разблокируем скролл
        document.body.classList.toggle('lock', isActive);
    });

    // 👉 закрытие по клику на ссылку (опционально, но удобно)
    const links = menu.querySelectorAll('a');

    links.forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            menu.classList.remove('active');
            document.body.classList.remove('lock');
        });
    });
}