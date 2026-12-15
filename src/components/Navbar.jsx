
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Movie Collection</h2>

      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active-link' : ''}>
          Home
        </NavLink>
        {' | '}
        <NavLink to="/items" className={({ isActive }) => isActive ? 'active-link' : ''}>
          Movies
        </NavLink>
        {' | '}
        <NavLink to="/about" className={({ isActive }) => isActive ? 'active-link' : ''}>
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
