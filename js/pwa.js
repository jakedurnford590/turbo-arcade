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

