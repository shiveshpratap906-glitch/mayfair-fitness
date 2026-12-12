import { useState } from 'react';
import { gym } from '../config.js';

const links = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Plans', '#plans'], ['Trainers', '#trainers'], ['Gallery', '#gallery'], ['Location', '#location'], ['Contact', '#contact']];

export default function Navbar({ onJoin }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">M</span>{gym.name}
        </a>
        <nav className={open ? 'menu open' : 'menu'} aria-label="Main">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <button className="btn btn-sm" onClick={() => { setOpen(false); onJoin(); }}>Join Now</button>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
