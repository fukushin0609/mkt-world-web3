function updateViewport() {
  const vp = window.visualViewport;
  const height = Math.round(
    vp ? vp.height : window.innerHeight
  );
  const width = Math.round(
    vp ? vp.width : window.innerWidth
  );

  if (vp && vp.scale > 1.05) return;
  if (height <= 0 || width <= 0) return;

  const root = document.documentElement;

  root.style.setProperty(
    '--mkt-view-height', height + 'px'
  );
  root.style.setProperty(
    '--mkt-view-width', width + 'px'
  );

  root.dataset.mktCompact =
    height < 620 ? 'small' :
    height < 760 ? 'medium' : 'normal';
}

let pending = false;

function scheduleViewport() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    updateViewport();
  });
}

window.addEventListener(
  'resize', scheduleViewport, {passive:true}
);
window.addEventListener(
  'orientationchange', scheduleViewport
);
window.addEventListener(
  'pageshow', scheduleViewport
);

window.visualViewport?.addEventListener(
  'resize', scheduleViewport, {passive:true}
);

updateViewport();
