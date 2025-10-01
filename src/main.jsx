import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './contents/i18.jsx'

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.error("❌ 'root' element topilmadi. Iltimos, HTML faylingizda id='root' bo'lgan element mavjudligini tekshiring.");
}
