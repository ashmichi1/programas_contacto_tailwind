import React from 'react';
import { createRoot } from 'react-dom/client';
import VistaProgramasContacto from './VistaProgramasContacto';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <VistaProgramasContacto />
  </React.StrictMode>
);
