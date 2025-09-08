import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/RoomX_logo.png";
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
        <img src={logo} alt="RoomX_logo" className="logo-img" />
          RoomX
        </Link>

        {/* Liens */}
        <ul className="navbar-links">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Accueil
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Salle"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Salles
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/Reservations"
              className={({ isActive }) => (isActive ? "active-link" : "")}
            >
              Réservations
            </NavLink>
          </li>
        </ul>

        {/* Auth */}
        <div className="navbar-auth">
          <NavLink
            to="/Login"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Connexion
          </NavLink>
          <NavLink
            to="/Register"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Inscription
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;