import { useEffect, useState } from 'react';
import './Nav.css';

function Nav({ page, pages }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <nav className="nav">
      <button
        className="nav__toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="nav-list"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="nav__toggle-icon" aria-hidden="true"></span>
        Menu
      </button>
      <ul id="nav-list" className={`nav__list ${isOpen ? 'nav__list--open' : ''}`}>
        {Object.entries(pages).map(([key, label]) => (
          <li className="nav__item" key={key}>
            <a
              className="nav__link"
              href={`#${key}`}
              aria-current={page === key ? 'page' : undefined}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
