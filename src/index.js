import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// import './index.css'; // This connects your clean Tailwind v4 setup
import './compiled-tailwind.css';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);