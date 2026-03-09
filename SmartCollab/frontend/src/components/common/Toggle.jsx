import React, { useState, useEffect } from 'react';

const Toggle = () => {
  const [dark, setDark] = useState(() => (localStorage.getItem('theme') || 'dark') === 'dark');

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(d => !d)}
      className="px-3 py-1 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      aria-label="Toggle theme"
    >
      {dark ? '🌙' : '☀️'}
    </button>
  );
};

export default Toggle;
