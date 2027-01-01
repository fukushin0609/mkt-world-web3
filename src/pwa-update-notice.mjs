// MKT_NO114: updates must not interrupt a walk or wallet operation.
// Detect waiting workers, but never force activation, reload, or clear storage.
export function watchPwaUpdates({ registerSW, win = window, doc = document, now = Date.now }) {
  let registration;
  let shown = false;
  let checking = false;
  let lastCheck = -Infinity;
  let timer;
  const listeners = [];

  function notify() {
    if (shown || !doc.body) return;
    shown = true;
    const banner = doc.createElement('aside');
    banner.id = 'mkt-pwa-update-notice';
    banner.setAttribute('aria-label', 'アプリの更新');
    banner.style.cssText = 'position:relative;z-index:1;display:flex;gap:8px;align-items:center;padding:10px 12px;background:#fff5f8;color:#762143;border-bottom:1px solid #d7b66b;font:600 12px/1.5 system-ui,sans-serif;';
    const message = doc.createElement('span');
    message.setAttribute('role', 'status');
    message.style.flex = '1';
    message.textContent = '新しいバージョンがあります。歩行・取引を終了し、MKT WORLDのすべてのタブとアプリを閉じてから、開き直すと更新できます。';
    const dismiss = doc.createElement('button');
    dismiss.type = 'button';
    dismiss.textContent = 'あとで';
    dismiss.style.cssText = 'flex:none;padding:7px 12px;border:1px solid #b75983;border-radius:999px;background:#fff;color:#762143;font:inherit;';
    dismiss.addEventListener('click', () => banner.remove());
    banner.append(message, dismiss);
    doc.body.insertBefore(banner, doc.body.firstChild);
  }

  async function check() {
    if (!registration || doc.visibilityState === 'hidden' || win.navigator.onLine === false) return;
    if (registration.waiting && win.navigator.serviceWorker?.controller) notify();
    if (checking || now() - lastCheck < 60_000) return;
    checking = true;
    lastCheck = now();
    try {
      await registration.update();
      if (registration.waiting && win.navigator.serviceWorker?.controller) notify();
    } catch {
      // Offline/server errors must not interrupt normal app use.
    } finally {
      checking = false;
    }
  }

  function listen(target, type) {
    target.addEventListener(type, check);
    listeners.push([target, type]);
  }

  registerSW({
    immediate: false,
    onNeedRefresh: notify,
    onRegisteredSW(_url, reg) {
      if (!reg || registration) return;
      registration = reg;
      listen(win, 'focus');
      listen(win, 'pageshow');
      listen(win, 'online');
      listen(doc, 'visibilitychange');
      timer = win.setInterval(check, 5 * 60_000);
      void check();
    },
  });

  return () => {
    for (const [target, type] of listeners) target.removeEventListener(type, check);
    if (timer !== undefined) win.clearInterval(timer);
  };
}
