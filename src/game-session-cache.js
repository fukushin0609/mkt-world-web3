// Devnet game session only. No private key, seed phrase or transaction authorization is stored.
const KEY='mkt-game-session-devnet-v1';
const valid=s=>s&&typeof s.wallet==='string'&&/^[a-f0-9]{64}$/.test(s.token)&&Number.isFinite(s.expires)&&s.expires>Date.now();
export function readGameSession(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(valid(s))return s;localStorage.removeItem(KEY);}catch{}return null;}
export function saveGameSession(wallet,session){try{const s={wallet,token:session.token,expires:session.expires};if(valid(s))localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
export function forgetGameSession(token){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(!token||s?.token===token)localStorage.removeItem(KEY);}catch{}}
