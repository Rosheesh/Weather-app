import { NavLink } from 'react-router-dom';
import { CloudSun } from 'lucide-react';

export default function Navbar() {
  return <header className="navbar-wrap"><nav className="navbar container" aria-label="Main navigation">
    <NavLink to="/" className="brand"><span className="brand-icon"><CloudSun size={23} /></span><span>RosishCast</span></NavLink>
    <div className="nav-links">
      <NavLink to="/" end>Weather</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </div>
  </nav></header>;
}
