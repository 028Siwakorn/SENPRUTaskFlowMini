import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { FiLogOut, FiUser, FiCheckSquare } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
        <FiCheckSquare className="navbar-icon" />
        <span>TaskFlow</span>
      </div>

      <div className="navbar-user">
        <div className="navbar-user-info">
          <FiUser className="user-icon" />
          <span className="user-name">{user?.name}</span>
        </div>
        <button className="btn-logout" onClick={handleLogout} id="btn-logout">
          <FiLogOut />
          <span>ออกจากระบบ</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
