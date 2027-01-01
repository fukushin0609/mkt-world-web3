import "./sakura-v3/viewport-fit.js";
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './PremiumGachaEntry.jsx';
import './style.css';
import { registerSW } from 'virtual:pwa-register';
import { watchPwaUpdates } from './pwa-update-notice.mjs';
// MKT_NO114: defer PWA updates without forced reload.
// Dedicated local visual verification build: never install an old PWA shell.
// Normal deployments announce waiting updates without forcing a reload.
if (import.meta.env.VITE_MKT_UI_PREVIEW !== '1') watchPwaUpdates({ registerSW });
createRoot(document.getElementById('root')).render(<App />);
