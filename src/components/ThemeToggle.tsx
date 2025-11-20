'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'dark';
    const isLight = saved === 'light';
    setLight(isLight);
    document.body.classList.toggle('light', isLight);
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.body.classList.toggle('light', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
  }

  return (
    <button 
      onClick={toggle} 
      type="button" 
      aria-label="Toggle theme"
      style={{
        padding: '8px 16px',
        borderRadius: 8,
        border: '1px solid #e2e8f0',
        background: 'transparent',
        cursor: 'pointer'
      }}
    >
      {light ? '☼ Light' : '☾ Dark'}
    </button>
  );
}
