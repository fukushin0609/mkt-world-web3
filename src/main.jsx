import "./sakura-v3/viewport-fit.js";
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './PremiumGachaEntry.jsx';
import './style.css';
import './home-27931/home.css';
import { registerSW } from 'virtual:pwa-register';
// MKT_NO114: defer PWA updates without forced reload.
registerSW({immediate:false});
createRoot(document.getElementById('root')).render(<App />);
