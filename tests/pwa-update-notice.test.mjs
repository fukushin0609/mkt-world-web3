import test from 'node:test';
import assert from 'node:assert/strict';
import { watchPwaUpdates } from '../src/pwa-update-notice.mjs';

function fixture() {
  let options, time = 0, calls = 0;
  const notices = [];
  const listeners = new Map();
  const target = { addEventListener(type, fn) { listeners.set(type, fn); }, removeEventListener(type) { listeners.delete(type); } };
  const node = () => ({ style: {}, setAttribute() {}, addEventListener() {}, append(...children) { this.children = children; }, remove() {} });
  const doc = { ...target, visibilityState: 'visible', createElement: node, body: { firstChild: null, insertBefore(el) { notices.push(el); } } };
  const win = { ...target, navigator: { onLine: true, serviceWorker: { controller: {} } }, setInterval() { return 7; }, clearInterval() {} };
  const registration = { waiting: null, async update() { calls++; } };
  const stop = watchPwaUpdates({ registerSW(o) { options = o; }, win, doc, now: () => time });
  return { options, notices, listeners, doc, win, registration, stop, advance(ms) { time += ms; }, calls: () => calls };
}

test('waiting update is announced once without activation or reload', () => {
  const f = fixture();
  assert.equal(f.options.immediate, false);
  f.options.onNeedRefresh();
  f.options.onNeedRefresh();
  assert.equal(f.notices.length, 1);
  assert.match(f.notices[0].children[0].textContent, /歩行・取引を終了/);
  assert.equal(f.notices[0].children[1].textContent, 'あとで');
});

test('checks for updates on registration and return, throttled to one minute', async () => {
  const f = fixture();
  f.options.onRegisteredSW('/sw.js', f.registration);
  await Promise.resolve();
  assert.equal(f.calls(), 1);
  await f.listeners.get('focus')();
  assert.equal(f.calls(), 1);
  f.advance(60_000);
  f.registration.waiting = {};
  await f.listeners.get('focus')();
  assert.equal(f.calls(), 2);
  assert.equal(f.notices.length, 1);
  f.stop();
  assert.equal(f.listeners.size, 0);
});

test('hidden and offline pages do not trigger a network update check', async () => {
  const f = fixture();
  f.doc.visibilityState = 'hidden';
  f.options.onRegisteredSW('/sw.js', f.registration);
  assert.equal(f.calls(), 0);
  f.doc.visibilityState = 'visible';
  f.win.navigator.onLine = false;
  await f.listeners.get('online')();
  assert.equal(f.calls(), 0);
  f.win.navigator.onLine = true;
  await f.listeners.get('online')();
  assert.equal(f.calls(), 1);
});
