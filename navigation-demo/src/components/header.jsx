import { Link } from "react-router-dom";

function Header({ cartCount }) {
  return (
    <header className="header">

      <h2>My Book Store</h2>

      <nav className="navbar">

        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/about">About</Link>

        <Link to="/cart">
          Cart ({cartCount})
        </Link>

      </nav>

    </header>
  );
}

export default Header;