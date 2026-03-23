export function initBeforeAfterSlider() {
    const sliders = document.querySelectorAll('.examples__before-after');

    sliders.forEach(container => {
        const beforeImage = container.querySelector('.examples__before-after-img--before');
        const divider = container.querySelector('.examples__before-after-divider');

        if (!beforeImage || !divider) return;

        let isDragging = false;

        const updatePosition = (clientX) => {
            const rect = container.getBoundingClientRect();
            let offset = clientX - rect.left;

            offset = Math.max(0, Math.min(offset, rect.width));
            const percent = (offset / rect.width) * 100;

            beforeImage.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
            divider.style.left = percent + '%';
        };

        divider.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            isDragging = true;
            divider.setPointerCapture(e.pointerId);
        });

        divider.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            updatePosition(e.clientX);
        });

        divider.addEventListener('pointerup', () => {
            isDragging = false;
        });

        divider.addEventListener('pointercancel', () => {
            isDragging = false;
        });
    });
}