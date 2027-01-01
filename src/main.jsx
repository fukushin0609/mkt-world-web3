import "./sakura-v3/viewport-fit.js";
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './PremiumGachaEntry.jsx';
import './style.css';
import { registerSW } from 'virtual:pwa-register';
// MKT_NO114: defer PWA updates without forced reload.
// Dedicated local visual verification build: never install an old PWA shell.
// Normal deployment and installed PWA behavior remain unchanged.
if (import.meta.env.VITE_MKT_UI_PREVIEW !== '1') registerSW({immediate:false});
createRoot(document.getElementById('root')).render(<App />);
