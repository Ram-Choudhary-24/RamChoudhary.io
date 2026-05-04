/* ============================================================
   NAVBAR.JS — Scroll Progress Bar + Active Nav Link
   ============================================================ */

(function initNavbar() {
    const navbar   = document.getElementById('navbar');
    const progress = document.getElementById('scrollProgress');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let ticking = false;

    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            updateProgress();
            updateScrolledClass();
            updateActiveLink();
            ticking = false;
        });
    }

    function updateProgress() {
        const scrolled  = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct       = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
        progress.style.width = Math.min(pct, 100) + '%';
    }

    function updateScrolledClass() {
        if (window.scrollY > 30) navbar.classList.add('scrolled');
        else                      navbar.classList.remove('scrolled');
    }

    function updateActiveLink() {
        const midY = window.scrollY + window.innerHeight * 0.35;

        let activeId = null;
        sections.forEach(sec => {
            if (sec.offsetTop <= midY) activeId = sec.id;
        });

        navLinks.forEach(link => {
            const href = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', href === activeId);
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();
