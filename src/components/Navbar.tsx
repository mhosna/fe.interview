import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!currentUser) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>User Management</h2>
      </div>
      <div className="navbar-menu">
        <Link to="/users" className="navbar-link">Users</Link>
        <div className="navbar-user">
          <span className="user-info">
            {currentUser.firstName} {currentUser.lastName}
            <span className={`role-badge ${currentUser.role}`}>
              {currentUser.role}
            </span>
          </span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};
