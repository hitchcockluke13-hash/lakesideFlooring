// Lakeside Flooring — scroll reveal fallback for browsers without
// `animation-timeline: view()`. Adds `.is-visible` to each [data-reveal]
// the first time it enters the viewport.
(function () {
    'use strict';

    if (window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) return;

    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });

    els.forEach(el => io.observe(el));
})();
