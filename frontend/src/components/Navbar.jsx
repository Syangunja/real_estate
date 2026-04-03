import './Navbar.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🏠</span>
        <span className="brand-text">Buyer Portal</span>
      </div>
      <div className="navbar-user">
        <span className="user-name">{user.name}</span>
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
