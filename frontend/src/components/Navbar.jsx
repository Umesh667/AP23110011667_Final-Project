import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Users</Link>
      <Link to="/products">Products</Link>
      <Link to="/orders">Orders</Link>
    </nav>
  );
}

export default Navbar;