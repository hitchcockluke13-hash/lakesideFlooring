// Lakeside Flooring — mobile menu controller.
// Single source of truth: html[data-menu-open]. A brief html[data-menu-closing]
// attribute is applied by JS during the close animation so CSS can time the
// close independently of the scroll-driven nav colour fades.
(function () {
    'use strict';

    const html = document.documentElement;
    const toggle = document.querySelector('.nav-toggle');
    const panel = document.getElementById('mobile-nav');
    const header = document.getElementById('header');
    if (!toggle || !panel || !header) return;

    const BREAKPOINT = 768;
    const CLOSE_MS = 450;
    const REDUCED_MS = 150;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const breakMq = window.matchMedia('(min-width: ' + (BREAKPOINT + 1) + 'px)');

    toggle.setAttribute('aria-controls', 'mobile-nav');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');

    let isOpen = false;
    let animating = false;
    let savedScrollY = 0;
    let closeTimer = 0;
    let focusInTimer = 0;

    function focusables() {
        const list = panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        return Array.from(list).filter(el => el.offsetParent !== null);
    }

    function setInert(on) {
        Array.from(document.body.children).forEach(el => {
            if (el === panel || el === header) return;
            if (on) el.setAttribute('inert', '');
            else el.removeAttribute('inert');
        });
        const logo = header.querySelector('.logo');
        if (logo) {
            if (on) logo.setAttribute('inert', '');
            else logo.removeAttribute('inert');
        }
    }

    function lockScroll() {
        savedScrollY = window.scrollY || window.pageYOffset || 0;
        const body = document.body;
        body.style.position = 'fixed';
        body.style.top = -savedScrollY + 'px';
        body.style.left = '0';
        body.style.right = '0';
        body.style.width = '100%';
    }

    function unlockScroll(restore) {
        const body = document.body;
        body.style.position = '';
        body.style.top = '';
        body.style.left = '';
        body.style.right = '';
        body.style.width = '';
        if (restore !== false) window.scrollTo(0, savedScrollY);
    }

    function open() {
        if (isOpen || animating) return;
        animating = true;
        isOpen = true;
        clearTimeout(closeTimer);
        clearTimeout(focusInTimer);
        html.removeAttribute('data-menu-closing');
        lockScroll();
        html.setAttribute('data-menu-open', '');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
        setInert(true);
        const delay = reduceMotion.matches ? REDUCED_MS : 180;
        focusInTimer = window.setTimeout(() => {
            const first = focusables()[0];
            if (first) first.focus({ preventScroll: true });
            animating = false;
        }, delay);
    }

    function close(returnFocus, restoreScroll) {
        if (!isOpen || animating) return;
        animating = true;
        isOpen = false;
        clearTimeout(focusInTimer);
        html.setAttribute('data-menu-closing', '');
        html.removeAttribute('data-menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        setInert(false);
        unlockScroll(restoreScroll);
        if (returnFocus !== false) toggle.focus({ preventScroll: true });
        clearTimeout(closeTimer);
        const dur = reduceMotion.matches ? REDUCED_MS : CLOSE_MS;
        closeTimer = window.setTimeout(() => {
            html.removeAttribute('data-menu-closing');
            animating = false;
        }, dur);
    }

    toggle.addEventListener('click', () => {
        if (animating) return;
        if (isOpen) close(true);
        else open();
    });

    // Panel link clicks: close the menu without restoring the saved scroll
    // (which would clobber the anchor jump), then scroll to the target
    // ourselves so same-page nav works regardless of handler order.
    panel.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', e => {
            if (!isOpen) return;
            const href = link.getAttribute('href') || '';
            if (href.charAt(0) === '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    close(false, false);
                    const reduce = reduceMotion.matches;
                    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
                    return;
                }
            }
            // External or non-anchor link: close normally; browser handles nav.
            close(false);
        });
    });

    document.addEventListener('keydown', e => {
        if (!isOpen) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            close(true);
        }
    });

    function onBreakChange(e) {
        if (e.matches && isOpen) close(false);
    }
    if (typeof breakMq.addEventListener === 'function') {
        breakMq.addEventListener('change', onBreakChange);
    } else if (typeof breakMq.addListener === 'function') {
        breakMq.addListener(onBreakChange);
    }
})();
