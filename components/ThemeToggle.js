'use client';

// Toggle tema gelap/terang dengan menambahkan class 'dark' pada <body>
// dan menyimpan preferensi di localStorage.
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme') === 'dark';
    setDark(saved);
    document.body.classList.toggle('dark', saved);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.body.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  return (
    <button className="btn" type="button" onClick={toggle} aria-label="Toggle theme">
      {dark ? '☾ Dark' : '☼ Light'}
    </button>
  );
}
