import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import './index.css';

const rootEl = document.getElementById('root');

if (rootEl) {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>
    );
  } catch (err) {
    console.error('Portal startup error:', err);
    rootEl.textContent = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'min-h-dvh bg-[#F5F7FB] flex items-center justify-center p-6';
    const card = document.createElement('div');
    card.className = 'max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-lg p-6 text-center space-y-3';
    const title = document.createElement('h1');
    title.className = 'text-lg font-bold text-slate-900';
    title.textContent = 'Portal Could Not Start';
    const msg = document.createElement('p');
    msg.className = 'text-xs text-slate-600 leading-relaxed';
    msg.textContent = 'Please make sure the production build was deployed properly and reload the page.';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl cursor-pointer';
    btn.textContent = 'Reload Page';
    btn.onclick = () => window.location.reload();
    card.append(title, msg, btn);
    wrapper.appendChild(card);
    rootEl.appendChild(wrapper);
  }
}

