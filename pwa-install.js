
let installPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
    const installBtn = document.getElementById('install-button');
    if (installBtn) {
        installBtn.classList.add('show');
        installBtn.addEventListener('click', () => {
            installPrompt.prompt();
            installPrompt.userChoice.then(() => {
                installPrompt = null;
            });
        });
    }
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    });
}

(function setupStatusBar() {
    const bar = document.createElement('div');
    bar.id = 'connection-status';
    document.addEventListener('DOMContentLoaded', () => {
        document.body.appendChild(bar);
    });

    function showBar(message, typeClass) {
        bar.textContent = message;
        bar.classList.remove('online', 'offline', 'is-visible');
        bar.classList.add(typeClass, 'is-visible');
    }

    function hideBarSoon() {
        setTimeout(() => {
            bar.classList.remove('is-visible');
        }, 1500);
    }

    window.addEventListener('offline', () => {
        showBar('You are offline', 'offline');
    });
    window.addEventListener('online', () => {
        showBar('Back online', 'online');
        hideBarSoon();
    });
})();