import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import LaunchGate from './components/launch/LaunchGate';
import './styles/index.css';
import { initBrandHighlight } from './utils/brandHighlight';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LaunchGate>
      <App />
    </LaunchGate>
  </React.StrictMode>
);

initBrandHighlight();
