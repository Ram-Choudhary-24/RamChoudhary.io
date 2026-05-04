/* ============================================================
   FIREBASE-AUTH.JS — Google Sign-In via Firebase v9 (Modular SDK)

   SETUP INSTRUCTIONS (do this once):
   ─────────────────────────────────────────────────────────────
   1. Go to https://console.firebase.google.com/
   2. Click "Create a project" → name it (e.g. "ram-portfolio")
   3. In the project dashboard → Build → Authentication
   4. Click "Get Started" → "Sign-in method" tab
   5. Enable "Google" provider → save
   6. Go back to project Overview → click "</>" (Web app)
   7. Register the app → copy the firebaseConfig object
   8. Replace the firebaseConfig below with YOUR values
   9. In Firebase console → Authentication → Settings → 
      Authorised domains → add your live domain (e.g. vercel.app)
   ─────────────────────────────────────────────────────────────
   ============================================================ */

import { initializeApp }                    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider,
         signInWithPopup, signOut,
         onAuthStateChanged }               from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

/* ============================================================
   ⚠️  REPLACE WITH YOUR FIREBASE CONFIG  ⚠️
   ============================================================ */
const firebaseConfig = {
    apiKey:            "YOUR_API_KEY",
    authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
    projectId:         "YOUR_PROJECT_ID",
    storageBucket:     "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId:             "YOUR_APP_ID"
};
/* ============================================================ */

// Initialise Firebase
const app      = initializeApp(firebaseConfig);
const auth     = getAuth(app);
const provider = new GoogleAuthProvider();

// Optional: request extra scopes
provider.addScope('profile');
provider.addScope('email');

/* ──────────────────────────────────────────────
   loginWithGoogle()
   Called by the "Continue with Google" button
   ────────────────────────────────────────────── */
window.loginWithGoogle = async function () {
    const btn = document.getElementById('googleSignInBtn');
    if (btn) { btn.classList.add('loading'); btn.disabled = true; }

    try {
        const result = await signInWithPopup(auth, provider);
        // result.user has: displayName, email, photoURL, uid
        closeAuthModal();
    } catch (err) {
        console.error('Google sign-in error:', err.code, err.message);
        showAuthError(friendlyError(err.code));
    } finally {
        if (btn) { btn.classList.remove('loading'); btn.disabled = false; }
    }
};

/* ──────────────────────────────────────────────
   logoutUser()
   Called by the Logout button in navbar
   ────────────────────────────────────────────── */
window.logoutUser = async function () {
    try {
        await signOut(auth);
    } catch (err) {
        console.error('Sign-out error:', err);
    }
};

/* ──────────────────────────────────────────────
   onAuthStateChanged — persists login across page refresh
   Firebase handles token refresh automatically.
   ────────────────────────────────────────────── */
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in
        handleUserLoggedIn(user);
    } else {
        // User is signed out
        handleUserLoggedOut();
    }
});

/* ──────────────────────────────────────────────
   UI UPDATE FUNCTIONS
   ────────────────────────────────────────────── */

function handleUserLoggedIn(user) {
    const { displayName, email, photoURL } = user;

    // --- Navbar ---
    const statusEl  = document.getElementById('navStatus');
    const loginBtn  = document.getElementById('navLoginBtn');
    const navUser   = document.getElementById('navUser');
    const navAvatar = document.getElementById('navAvatar');
    const navName   = document.getElementById('navUserName');

    if (statusEl)  { statusEl.textContent = ''; statusEl.className = 'nav-status'; }
    if (loginBtn)  loginBtn.classList.add('hidden');
    if (navUser)   navUser.classList.remove('hidden');
    if (navAvatar && photoURL) {
        navAvatar.src = photoURL;
        navAvatar.classList.add('just-logged-in');
        setTimeout(() => navAvatar.classList.remove('just-logged-in'), 600);
    }
    if (navName)   navName.textContent = displayName || email;

    // --- Resume blur gate ---
    unlockResumeGate();
}

function handleUserLoggedOut() {
    // --- Navbar ---
    const statusEl  = document.getElementById('navStatus');
    const loginBtn  = document.getElementById('navLoginBtn');
    const navUser   = document.getElementById('navUser');

    if (statusEl)  { statusEl.textContent = '● Guest'; statusEl.className = 'nav-status'; }
    if (loginBtn)  loginBtn.classList.remove('hidden');
    if (navUser)   navUser.classList.add('hidden');

    // --- Resume blur gate ---
    lockResumeGate();
}

function unlockResumeGate() {
    const content = document.getElementById('resumeContent');
    const overlay = document.getElementById('blurOverlay');
    if (content) content.classList.remove('blurred');
    if (overlay) overlay.classList.remove('active');
}

function lockResumeGate() {
    const content = document.getElementById('resumeContent');
    const overlay = document.getElementById('blurOverlay');
    if (content) content.classList.add('blurred');
    if (overlay) overlay.classList.add('active');
}

/* ──────────────────────────────────────────────
   MODAL HELPERS
   ────────────────────────────────────────────── */

window.openAuthModal = function () {
    document.getElementById('modalBackdrop')?.classList.add('active');
    document.getElementById('authModal')?.classList.add('active');
    document.body.style.cursor = 'default';
    clearAuthError();
};

window.closeAuthModal = function () {
    document.getElementById('modalBackdrop')?.classList.remove('active');
    document.getElementById('authModal')?.classList.remove('active');
    document.body.style.cursor = 'none';
};

function showAuthError(msg) {
    let errEl = document.getElementById('authErrorMsg');
    if (!errEl) {
        errEl = document.createElement('p');
        errEl.id = 'authErrorMsg';
        errEl.className = 'auth-error';
        document.querySelector('.btn-google-signin')?.insertAdjacentElement('afterend', errEl);
    }
    errEl.textContent = msg;
}

function clearAuthError() {
    document.getElementById('authErrorMsg')?.remove();
}

/* User-friendly error messages */
function friendlyError(code) {
    const map = {
        'auth/popup-closed-by-user':     'Sign-in was cancelled. Please try again.',
        'auth/popup-blocked':            'Pop-up was blocked by your browser. Please allow pop-ups.',
        'auth/network-request-failed':   'Network error. Check your internet connection.',
        'auth/too-many-requests':        'Too many attempts. Please wait a moment.',
        'auth/user-disabled':            'This account has been disabled.',
    };
    return map[code] || 'Something went wrong. Please try again.';
}
