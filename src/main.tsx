import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './style/main.scss';
import './style/utilities/index.scss';
import './style/global.css';
import App from './App';

const container = document.getElementById('root');

if (container) {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  console.error('Root container not found');
}
