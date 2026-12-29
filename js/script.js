/**
 * Voyager Balloons EU - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    const toggleNavbarState = () => {
        if (!navbar) return;
        if (window.scrollY > 50 || navbar.classList.contains('nav-open')) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };

    window.addEventListener('scroll', () => window.requestAnimationFrame(toggleNavbarState));
    toggleNavbarState();

    // A native modal gives navigation a real top layer, focus containment and
    // inert background, independent of fixed CTA z-index and header filters.
    let navigationDialog = null;
    let navigationPlaceholder = null;
    let savedScroll = 0;
    let savedBodyStyle = null;
    let restoreNavigation = () => {};
    const english = document.documentElement.lang.toLowerCase().startsWith('en');
    const closeNavigation = () => {
        if (!navbar || !navToggle) return;
        if (navigationDialog?.open) { navigationDialog.close(); restoreNavigation(); return; }
        navbar.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', english ? 'Open menu' : 'Abrir menú');
        toggleNavbarState();
    };
    if (navbar && navToggle && navLinks) {
        navigationDialog = document.createElement('dialog');
        navigationDialog.className = 'mobile-navigation-dialog';
        navigationDialog.setAttribute('aria-label', english ? 'Main navigation' : 'Navegación principal');
        const heading = document.createElement('div');
        heading.className = 'mobile-navigation-heading';
        const brand = document.createElement('a');
        brand.href = english ? '/en/' : '/';
        brand.textContent = 'Voyager Balloons';
        const close = document.createElement('button');
        close.type = 'button'; close.className = 'mobile-navigation-close';
        close.setAttribute('aria-label', english ? 'Close menu' : 'Cerrar menú');
        close.textContent = '×';
        heading.append(brand, close); navigationDialog.append(heading);
        document.body.append(navigationDialog);
        close.addEventListener('click', closeNavigation);
        navigationDialog.addEventListener('cancel', event => { event.preventDefault(); closeNavigation(); });
        navigationDialog.addEventListener('click', event => {
            if (event.target !== navigationDialog) return;
            const r = navigationDialog.getBoundingClientRect();
            if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeNavigation();
        });
        restoreNavigation = () => {
            if (!navigationPlaceholder) return;
            navigationPlaceholder.replaceWith(navLinks); navigationPlaceholder = null;
            document.documentElement.classList.remove('navigation-modal-open');
            if (savedBodyStyle !== null) {
                if (savedBodyStyle) document.body.setAttribute('style', savedBodyStyle);
                else document.body.removeAttribute('style');
                savedBodyStyle = null;
                window.scrollTo({top:savedScroll, left:0, behavior:'instant'});
            }
            closeNavigation();
            navToggle.focus({preventScroll:true});
        };
        navigationDialog.addEventListener('close', restoreNavigation);
        navToggle.addEventListener('click', () => {
            if (navigationDialog.open) { closeNavigation(); return; }
            savedScroll = window.scrollY;
            savedBodyStyle = document.body.getAttribute('style') || '';
            navigationPlaceholder = document.createComment('primary navigation');
            navLinks.replaceWith(navigationPlaceholder);
            navigationDialog.append(navLinks);
            document.documentElement.classList.add('navigation-modal-open');
            Object.assign(document.body.style, {position:'fixed',top:`-${savedScroll}px`,width:'100%',overflow:'hidden'});
            navbar.classList.add('nav-open');
            navToggle.setAttribute('aria-expanded','true');
            navToggle.setAttribute('aria-label', english ? 'Close menu' : 'Cerrar menú');
            toggleNavbarState();
            navigationDialog.showModal();
            close.focus({preventScroll:true});
        });
        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
        window.matchMedia('(min-width:1101px)').addEventListener('change', event => { if (event.matches) closeNavigation(); });
        window.addEventListener('pagehide', closeNavigation);
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                const answer = otherItem.querySelector('.faq-answer');
                if (answer) answer.style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                if (answer) answer.style.maxHeight = `${answer.scrollHeight}px`;
            }
        });
    });

    // An open answer can become taller after rotating a phone or loading fonts.
    const resizeOpenAnswers = () => {
        document.querySelectorAll('.faq-item.active .faq-answer').forEach(answer => {
            answer.style.maxHeight = `${answer.scrollHeight}px`;
        });
    };
    window.addEventListener('resize', () => window.requestAnimationFrame(resizeOpenAnswers));
    if (document.fonts?.ready) document.fonts.ready.then(resizeOpenAnswers);

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    });

    document.querySelectorAll('.fade-in, .slide-up').forEach(element => {
        fadeInObserver.observe(element);
    });

    // The shared consent notice is the single source of optional-cookie choices.
    const reviewsConsentNote = document.querySelector('.reviews-consent-note');
    const reviewsWidget = document.querySelector('[class^="elfsight-app-"]');
    const cookieScripts = document.querySelectorAll('script[data-cookie-src]');
    const applyReviewsConsent = () => {
        const accepted = !!window.voyagerMeasurement?.consent().ads;
        if (reviewsConsentNote) reviewsConsentNote.hidden = accepted;
        if (reviewsWidget) reviewsWidget.hidden = !accepted;
        if (!accepted) return;
        cookieScripts.forEach(scriptPlaceholder => {
            if (scriptPlaceholder.dataset.loaded === 'true') return;
            const script = document.createElement('script');
            script.src = scriptPlaceholder.dataset.cookieSrc;
            if (scriptPlaceholder.dataset.cookieDefer === 'true') script.defer = true;
            document.body.appendChild(script);
            scriptPlaceholder.dataset.loaded = 'true';
        });
    };
    applyReviewsConsent();
    window.addEventListener('voyager:consent', applyReviewsConsent);
});

