import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import markup from './markup';
import './style.css';

function App() {
  useEffect(() => { import('./site.js'); }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}

createRoot(document.getElementById('root')).render(<App />);
