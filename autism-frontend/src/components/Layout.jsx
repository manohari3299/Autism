import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./HomePage.css"; // reuse the same styles for navbar

const Layout = () => {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h1>Autism Support App</h1>
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/game">Game</Link>
          </li>
          <li>
            <Link to="/face-prediction">Face Prediction</Link>
          </li>
        </ul>
      </nav>
      <div className="home-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
