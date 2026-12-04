import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('iu-theme') === 'dark'; } catch { return false; }
  });
  const location = useLocation();
  const links = [
    ['Initiatives', '/#initiatives'],
    ['Speaker Booth', '/#booth'],
    ['Gallery', '/#gallery'],
    ['Perfect Circle', '/#matchmaker'],
    ['Universities', '/universities'],
  ];

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', dark);
    try { localStorage.setItem('iu-theme', dark ? 'dark' : 'light'); } catch { /* storage optional */ }
  }, [dark]);

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <header className="site-nav">
      <Link to="/" className="brand" aria-label="InteractUp home">
        <span className="brand-mark">i<span>u</span></span>
        <span>INTERACTUP<small>MAKE YOUR VOICE MATTER.</small></span>
      </Link>
      <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
        <details className="nav-explore">
          <summary>Explore <ChevronDown size={13}/></summary>
          <div className="nav-explore-menu">
            <Link to="/#streak">Streak Arena</Link>
            <Link to="/#announcements">Announcements</Link>
            <Link to="/#committee">National Core Committee</Link>
            <Link to="/#startup">Startup Launchpad</Link>
            <Link to="/#nutrients">Mind Nutrients</Link>
            <Link to="/#impact">Impact & Brand</Link>
            <Link to="/programs">All programmes</Link>
          </div>
        </details>
        <Link to="/portal">Team login <ArrowUpRight size={14}/></Link>
      </nav>
      <div className="nav-actions">
        <button className="icon-button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} aria-pressed={dark} onClick={() => setDark(value => !value)}>
          {dark ? <Sun size={17}/> : <Moon size={17}/>}
        </button>
        <a className="nav-cta" href="https://wa.me/918383848516" target="_blank" rel="noreferrer">Join the circle <ArrowUpRight size={15}/></a>
        <button className="mobile-menu" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
