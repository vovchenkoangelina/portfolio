export const certificatesSlider = () => {
    new Swiper('.certificates__slider', {
        slidesPerView: 3,
        spaceBetween: 33,
        slidesPerGroup: 1,
        loop: false,

        navigation: {
            prevEl: ".certificates__slider-button--prev",
            nextEl: ".certificates__slider-button--next",
        },

        breakpoints: {
            0: {
                slidesPerView: 1,
                spaceBetween: 16,
            },
            780: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            980: {
                slidesPerView: 3,
                spaceBetween: 33,
            },
        },
    });
};

export const examplesSlider = () => {
    new Swiper('.examples__slider', {

        slidesPerView: 1,
        loop: true,
        spaceBetween: 20,
        autoHeight: true,

        navigation: {
            prevEl: ".examples__slider-button--prev",
            nextEl: ".examples__slider-button--next",
        },

        // pagination: {
        //     el: '.examples__pagination',
        //     clickable: true,

        //     renderBullet: function (index, className) {
        //         return `
        //             <span class="${className}">
        //                 <svg width="8" height="8">
        //                     <circle cx="4" cy="4" r="4"/>
        //                 </svg>
        //             </span>
        //         `;
        //     },
        // },
        touchStartPreventDefault: false,
        simulateTouch: false,
    });
};