function showOfflineWarning() {
  if (navigator.serviceWorker.controller || document.querySelector('.offline-note')) return;
  const note = document.createElement('p');
  note.className = 'offline-note';
  note.setAttribute('role', 'status');
  note.textContent = 'Offline mode could not start. Reopen the arcade while connected to try again.';
  document.body.append(note);
}

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', async () => {
    try {
      const dev = ['localhost','127.0.0.1','[::1]'].includes(location.hostname) && location.port==='8080';
      if (dev) {
        // An older cached page may still register sw.js. Its dev activation
        // takes over immediately, removes this scope's caches and unregisters.
        const scope=new URL('../',import.meta.url).href;
        const old=await navigator.serviceWorker.getRegistration(scope);
        if(old?.scope===scope && old.active?.scriptURL===new URL('sw.js',scope).href) await old.update();
        return;
      }
      const registration = await navigator.serviceWorker.register(new URL('../sw.js', import.meta.url), {updateViaCache:'none'});
      // Registration can resolve before the first cache download fails.
      const firstWorker = registration.installing;
      if (!registration.active && firstWorker) {
        const checkInstall = () => {
          if (firstWorker.state === 'redundant') showOfflineWarning();
          if (firstWorker.state === 'installed' || firstWorker.state === 'redundant') {
            firstWorker.removeEventListener('statechange', checkInstall);
          }
        };
        firstWorker.addEventListener('statechange', checkInstall);
        checkInstall();
      }
    } catch {
      showOfflineWarning();
    }
  });
}

