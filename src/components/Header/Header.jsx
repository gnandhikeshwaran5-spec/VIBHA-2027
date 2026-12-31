import { useEffect, useRef, useState } from 'react';
import wordmark from '../../assets/images/logos/vibha-wordmark.png';
import { navLinks } from '../../data/navigation.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';
import './Header.css';

const sectionIds = navLinks.map((link) => link.id);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onClick = (event) => {
      if (!menuButton.current.contains(event.target)) setIsOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      menuButton.current.focus();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const closeWhenFocusLeaves = (event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  };

  return (
    <header className={isOpen ? 'site-header is-open' : 'site-header'} onBlur={closeWhenFocusLeaves}>
      <div className="header-bar">
        <a href="#home" className="wordmark" aria-label="VIBHA’27 home">
          <img src={wordmark} alt="" width="804" height="136" />
        </a>
        <nav id="main-nav" className="main-nav" aria-label="Conclave">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={id === activeId ? 'is-current' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="button button-small" href="#registration">
            Registration
          </a>
          <button
            type="button"
            ref={menuButton}
            className="menu-toggle"
            aria-controls="main-nav"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
