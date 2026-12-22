import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __OR_AMIM_MOUNTED__?: boolean;
  }
}

function showFatalFallback(message: string) {
  if (window.__OR_AMIM_MOUNTED__) return;
  const root = document.getElementById('root');
  if (!root) return;
  const existingSplash = document.getElementById('or-amim-boot-splash');
  if (existingSplash) {
    existingSplash.remove();
  } else if (root.childElementCount > 0) {
    return;
  }
  const wrap = document.createElement('div');
  wrap.setAttribute('dir', 'rtl');
  wrap.style.cssText =
    'position:fixed;inset:0;background:#0d1421;color:#f5f0e6;display:flex;align-items:center;justify-content:center;padding:24px;font-family:Heebo,system-ui,sans-serif;';
  const card = document.createElement('div');
  card.style.cssText =
    'max-width:460px;width:100%;background:#111a2b;border:1px solid rgba(245,158,11,.35);border-radius:16px;padding:24px;text-align:right;';
  const title = document.createElement('h1');
  title.textContent = 'תקלה בטעינת חדר הבריחה';
  title.style.cssText = 'margin:0 0 12px;font-size:20px;color:#fcd34d;font-weight:700;';
  const desc = document.createElement('p');
  desc.textContent = 'אירעה שגיאה בעת אתחול האפליקציה. נסו לרענן את העמוד.';
  desc.style.cssText = 'margin:0 0 12px;font-size:14px;color:#d6d3d1;';
  const detail = document.createElement('div');
  detail.textContent = message;
  detail.style.cssText =
    'background:rgba(0,0,0,.35);padding:10px;border-radius:8px;font-size:12px;color:#fca5a5;word-break:break-word;margin-bottom:16px;';
  const btn = document.createElement('button');
  btn.textContent = 'טעינה מחדש';
  btn.style.cssText =
    'background:#f59e0b;color:#0f172a;border:0;border-radius:10px;padding:10px 18px;font-weight:700;cursor:pointer;';
  btn.onclick = () => window.location.reload();
  card.append(title, desc, detail, btn);
  wrap.appendChild(card);
  root.appendChild(wrap);
}

window.addEventListener('error', (e) => {
  showFatalFallback(e.message || 'Unknown error');
});
window.addEventListener('unhandledrejection', (e) => {
  const msg = e.reason instanceof Error ? e.reason.message : String(e.reason ?? 'Unhandled rejection');
  showFatalFallback(msg);
});

const rootEl = document.getElementById('root');
if (rootEl) {
  window.__OR_AMIM_MOUNTED__ = true;
  createRoot(rootEl).render(<App />);
}
