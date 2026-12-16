import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { API_URL } from '../api/client';

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Layout({ children }) {
  return (
    <div className="app">
      <header className="app-header">
        <NavLink to="/" className="brand">
          PDF Toolkit
        </NavLink>
        <nav>
          <NavLink to="/" end className={navClass}>
            PDF tools
          </NavLink>
          <NavLink to="/vcs" className={navClass}>
            Version control
          </NavLink>
        </nav>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        API: <code>{API_URL}</code>
      </footer>
    </div>
  );
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};
