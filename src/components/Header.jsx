import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

const navItems = [
  { to: '/#experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#contact', label: 'Contact' },
];

const iconButton = 'grid h-11 w-11 place-items-center hover:text-accent-text';

export default function Header() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
    setDark(next);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground">
      <div className="wrap flex h-16 items-center justify-between">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-2xl font-extrabold"
        >
          Naveen K
        </Link>

        <div className="flex items-center gap-1 md:gap-6">
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="py-3 font-medium hover:text-accent-text">
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={iconButton}
          >
            {dark ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className={`${iconButton} md:hidden`}
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-line bg-ground md:hidden"
        >
          <div className="wrap flex flex-col py-3">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-3 font-display text-3xl font-extrabold"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
