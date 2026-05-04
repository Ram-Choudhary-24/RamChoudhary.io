/* ============================================================
   AUTH.JS — Legacy local auth (kept for backward compatibility)
   The new Google auth is handled in firebase-auth.js.
   This file provides stub functions so existing onclick calls
   in HTML (openModal, logoutUser) still work without errors.
   ============================================================ */

// openModal is now an alias for openAuthModal (defined in firebase-auth.js)
// This ensures onclick="openModal('login')" still works on existing elements.
window.openModal = function (panel) {
    if (typeof window.openAuthModal === 'function') {
        window.openAuthModal();
    }
};

// scrollTo helper used in hero section CTAs
function scrollTo(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}
