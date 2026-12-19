import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2>Employee Manager</h2>

      <div>
        <Link to="/">Home</Link>

        <Link to="/add">Add Employee</Link>
      </div>

    </nav>
  );
}

export default Navbar;