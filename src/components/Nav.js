import { NavLink } from 'react-router-dom';

const Nav = () => (
  <nav className="nav">
    <NavLink to="/" className="nav-brand">Tarefas</NavLink>
    <div className="nav-links">
      <NavLink to="/"
        className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
        end
      >
        Lista
      </NavLink>
      <NavLink to="/adicionar"
        className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
      >
        + Nova
      </NavLink>
    </div>
  </nav>
);

export default Nav;
