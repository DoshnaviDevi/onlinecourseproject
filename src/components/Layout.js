import { Link, NavLink } from 'react-router-dom';
import { FiBookOpen, FiHome, FiLogOut, FiSettings, FiUser, FiBarChart2 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: FiHome },
  { label: 'Courses', path: '/courses', icon: FiBookOpen },
  { label: 'My Courses', path: '/my-courses', icon: FiBookOpen },
  { label: 'Progress', path: '/progress', icon: FiBarChart2 },
  { label: 'Profile', path: '/profile', icon: FiUser },
  { label: 'Settings', path: '/settings', icon: FiSettings }
];

function Layout({ children }) {
  const { currentUser, logout, theme, setTheme } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-wrap">
          <div className="brand-mark">E</div>
          <div>
            <strong>EduBuddy</strong>
            <span>Learn smarter</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink key={path} to={path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Icon />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
          <button type="button" className="logout-button" onClick={logout}>
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Learning dashboard</p>
            <h1>EduBuddy</h1>
          </div>

          <div className="topbar-actions">
            <Link to="/courses" className="btn btn-secondary">Browse courses</Link>
            <div className="user-chip">
              <span className="user-avatar">{currentUser?.name?.charAt(0) || 'U'}</span>
              <span>{currentUser?.name || 'Student'}</span>
            </div>
          </div>
        </header>

        <main className="content-area">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
