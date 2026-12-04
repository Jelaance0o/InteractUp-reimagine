import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div>
        <Link to="/" className="brand footer-brand" aria-label="InteractUp home">
          <span className="brand-mark">i<span>u</span></span>
          <span>INTERACTUP<small>MAKE YOUR VOICE MATTER.</small></span>
        </Link>
        <p>Where nervous talkers become<br/>national leaders.</p>
      </div>
      <div className="footer-links">
        <div><small>EXPLORE</small><Link to="/#initiatives">Initiatives</Link><Link to="/universities">University immersion</Link><Link to="/programs">Programmes</Link><Link to="/about">About InteractUp</Link></div>
        <div><small>COMMUNITY</small><Link to="/portal">Member portal</Link><Link to="/verify-certificate">Certificate lookup</Link><Link to="/contact">Contact</Link><a href="https://wa.me/918383848516" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13}/></a></div>
        <div><small>INFORMATION</small><Link to="/privacy">Privacy notice</Link><Link to="/terms">Terms of use</Link><a href="/admin">Admin demo</a></div>
      </div>
    </div>
    <div className="footer-bottom"><span>© 2026 INTERACTUP. COMMUNITY-POWERED GROWTH.</span><span>BUILT FOR THE NEXT VOICE.</span></div>
  </footer>;
}
