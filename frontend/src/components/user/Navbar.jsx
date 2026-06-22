import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav>
      {/* Logo */}
      <Link to="/">
        <div className="logo">
          <img
            src="https://www.github.com/images/modules/logos_page/GitHub-Mark.png"
            alt="GitHub Logo"
          />
          <h3>GitHub Clone</h3>
        </div>
      </Link>

      {/* Menu */}
      <div className="navLinks">
        <Link to="/repositories">
          <p>Repositories</p>
        </Link>

        <Link to="/create-repository">
          <button className="newRepoBtn">+ New Repository</button>
        </Link>

        <Link to="/profile">
          <p>Profile</p>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
