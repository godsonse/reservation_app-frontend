import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css"; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo et nom */}
        <div className="footer-logo">
          <Link to="/" className="footer-logo-text">
            RoomX
          </Link>
          <p className="footer-tagline">Simplifiez vos réservations de salles</p>
        </div>

        {/* Liens de navigation */}
        <div className="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/Salle">Salles</Link></li>
            <li><Link to="/Reservations">Réservations</Link></li>
            <li><Link to="/Login">Connexion</Link></li>
            <li><Link to="/Register">Inscription</Link></li>
          </ul>
        </div>

        {/* Infos de contact */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email : support@roomx.com</p>
          <p>Téléphone : +509 47430335</p>
          <p>Adresse : 98, Christ Roi, Port-au-Prince, Haïti</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RoomX. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;