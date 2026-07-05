import React from 'react';

/**
 * Header — displays the app title, theme toggle, and a "React DevTools Debug"
 * badge. This component is clean (no bugs here).
 *
 * Props:
 *   title        {string}   — page title
 *   darkMode     {boolean}  — current theme state (from App)
 *   onToggleTheme {Function} — callback to toggle theme (triggers Bug #5 in App)
 */
function Header({ title, darkMode, onToggleTheme }) {
  return (
    <header className="header">
      <div className="header-content">
        {/* Left: brand */}
        <div className="header-brand">
          <span className="header-icon">⚡</span>
          <div>
            <h1 className="header-title">{title}</h1>
            <span className="header-badge">React DevTools Debug App</span>
          </div>
        </div>

        {/* Right: theme toggle */}
        <button
          id="theme-toggle-btn"
          className="theme-btn"
          onClick={onToggleTheme}
          title="Toggle light / dark mode"
        >
          {darkMode ? '☀️  Light Mode' : '🌙  Dark Mode'}
        </button>
      </div>
    </header>
  );
}

export default Header;
