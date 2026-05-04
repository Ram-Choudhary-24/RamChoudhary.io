/* ============================================================
   CURSOR.JS — Smooth Magnetic Cursor
   ============================================================ */

(function initCursor() {

    const dot  = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');

    if (!dot || !ring) return;

    // Disable on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        dot.style.display  = 'none';
        ring.style.display = 'none';
        document.body.style.cursor = 'auto';
        return;
    }

    let mouseX = -100, mouseY = -100;
    let ringX  = -100, ringY  = -100;
    let isHover = false;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + "px";
        dot.style.top  = mouseY + "px";
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.left = ringX + "px";
        ring.style.top  = ringY + "px";
        requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = 'a, button, input, textarea, label, .project-card, .skill-chip';

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverTargets)) {
            if (!isHover) {
                isHover = true;
                dot.classList.add('hover');
                ring.classList.add('hover');
            }
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (!e.relatedTarget || !e.relatedTarget.closest(hoverTargets)) {
            isHover = false;
            dot.classList.remove('hover');
            ring.classList.remove('hover');
        }
    });

    document.addEventListener('mousedown', () => {
        dot.classList.add('click');
        ring.classList.add('click');
    });

    document.addEventListener('mouseup', () => {
        dot.classList.remove('click');
        ring.classList.remove('click');
    });

})();
