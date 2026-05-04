/* ============================================================
   STORAGE.JS
   Smart storage: localStorage on live-server/localhost,
   sessionStorage on other (clears on tab close).
   ============================================================ */

const Storage = (() => {
    const isLocalDev = (
        location.hostname === 'localhost'  ||
        location.hostname === '127.0.0.1' ||
        location.protocol  === 'file:'    ||
        location.port      === '5500'     ||
        location.port      === '3000'     ||
        location.port      === '8080'
    );

    const store = isLocalDev ? localStorage : sessionStorage;
    const NS    = 'pf_';

    if (!isLocalDev) {
        try { localStorage.clear(); } catch(e) {}
    }

    return {
        isLocalDev,

        set(key, value) {
            try { store.setItem(NS + key, JSON.stringify(value)); return true; }
            catch(e) { console.warn('Storage.set failed', e); return false; }
        },

        get(key) {
            try {
                const raw = store.getItem(NS + key);
                return raw ? JSON.parse(raw) : null;
            } catch(e) { return null; }
        },

        remove(key) {
            try { store.removeItem(NS + key); } catch(e) {}
        },

        clear() {
            try { store.clear(); } catch(e) {}
        },

        getUsers()         { return this.get('users') || {}; },
        saveUsers(users)   { this.set('users', users); },

        getUser(email) {
            const users = this.getUsers();
            return users[email.toLowerCase()] || null;
        },

        upsertUser(email, data) {
            const users = this.getUsers();
            users[email.toLowerCase()] = {
                ...(users[email.toLowerCase()] || {}),
                ...data,
                email: email.toLowerCase(),
                updatedAt: new Date().toISOString(),
            };
            this.saveUsers(users);
        },

        getCurrentEmail()       { return this.get('currentUser'); },
        setCurrentEmail(email)  { this.set('currentUser', email ? email.toLowerCase() : null); },
        clearCurrentUser()      { this.remove('currentUser'); },
    };
})();
