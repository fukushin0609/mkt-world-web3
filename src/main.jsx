import "./sakura-v3/viewport-fit.js";
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './PremiumGachaEntry.jsx';
import './style.css';
import { registerSW } from 'virtual:pwa-register';
registerSW({immediate:true});
createRoot(document.getElementById('root')).render(<App />);
