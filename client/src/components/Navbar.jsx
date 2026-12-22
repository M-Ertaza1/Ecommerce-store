import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import useAuth from "../hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">E-Store</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          {user?.role === "seller" && (
            <Link to="/manage-products">Manage Products</Link>
          )}
        </div>

        <div className="search-box">
          <input type="text" placeholder="Search products..." />
          <button><FaSearch /></button>
        </div>

        <div className="nav-icons">
          {user ? (
            <>
              <span className="nav-user">
                {user.fullName} ({user.role === "seller" ? "Seller" : "Buyer"})
              </span>
              <button className="nav-button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link-plain">Login</Link>
              <Link to="/signup" className="nav-button">Sign Up</Link>
            </>
          )}
          <FaShoppingCart />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;