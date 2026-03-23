export const initCertificatesModal = () => {
    const images = document.querySelectorAll('.certificates__img');
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('certModalImg');

    if (!images.length || !modal || !modalImg) return;

    images.forEach(img => {
        img.addEventListener('click', () => {
            modal.classList.add('active');
            modalImg.src = img.src;
        });
    });

    modal.addEventListener('click', () => {
        modal.classList.remove('active');
    });
};