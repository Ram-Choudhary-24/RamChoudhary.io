/* ============================================================
   ANIMATIONS.JS — Scroll Reveal, Counter Animation, Particles
   ============================================================ */

/* ===== 1. SCROLL REVEAL — Project Cards ===== */
(function initReveal() {
    const cards = document.querySelectorAll('.project-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el    = entry.target;
                const delay = parseInt(el.dataset.index || 0) * 100;
                setTimeout(() => el.classList.add('visible'), delay);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.12 });

    cards.forEach(card => observer.observe(card));
})();

/* ===== 2. SCROLL REVEAL — Timeline Items ===== */
(function initTimelineReveal() {
    const items = document.querySelectorAll('.tl-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 120);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    items.forEach(item => observer.observe(item));
})();

/* ===== 3. COUNTER ANIMATION ===== */
(function initCounters() {
    const counters = document.querySelectorAll('[data-target]');

    function animateCounter(el) {
        const target   = parseInt(el.dataset.target);
        const duration = 1400;
        const start    = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target;
        }

        requestAnimationFrame(step);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
})();

/* ===== 4. HERO PARTICLES ===== */
(function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const COUNT = 28;

    for (let i = 0; i < COUNT; i++) {
        const p = document.createElement('div');
        p.className = 'particle';

        const size     = Math.random() * 3 + 1;
        const left     = Math.random() * 100;
        const duration = 12 + Math.random() * 14;
        const delay    = Math.random() * 12;
        const drift    = (Math.random() - 0.5) * 140;

        p.style.cssText = `
            width:  ${size}px;
            height: ${size}px;
            left:   ${left}%;
            bottom: -10px;
            animation-duration: ${duration}s;
            animation-delay:    -${delay}s;
            --drift: ${drift}px;
            opacity: 0;
        `;

        container.appendChild(p);
    }
})();

/* ===== 5. INFO LINE ANIMATION DELAYS ===== */
(function initInfoLines() {
    document.querySelectorAll('.info-line').forEach(el => {
        const delay = parseInt(el.dataset.delay || 0);
        el.style.animationDelay = (0.55 + delay / 1000) + 's';
    });
})();
