import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

// Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Routes centralisées
import AppRoutes from "./routes";

// Styles globaux (si tu en as un, ex: App.css)
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Barre de navigation */}
        <Navbar />

        {/* Contenu principal */}
        <main className="main-content">
          <AppRoutes />
        </main>

        {/* Pied de page */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
