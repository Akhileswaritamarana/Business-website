import React, { useState } from 'react';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <div className={theme}>
      <header>
        <h1>My Business Website</h1>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Toggle Theme
        </button>
      </header>
      <main>
        <h2>Welcome</h2>
        <p>This is a sample frontend project.</p>
      </main>
    </div>
  );
}

export default App;
