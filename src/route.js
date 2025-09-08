import React from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Reservations from "./pages/Reservations";
import Salle from "./pages/Salle";
import SalleDetails from "./pages/SalleDetails";

// Route sécurisée
import ProtectedRoute from "./components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Routes publiques */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Routes protégées */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reservations"
        element={
          <ProtectedRoute>
            <Reservations />
          </ProtectedRoute>
        }
      />

      <Route
        path="/salles"
        element={
          <ProtectedRoute>
            <Salle />
          </ProtectedRoute>
        }
      />

      <Route
        path="/salles/:id"
        element={
          <ProtectedRoute>
            <SalleDetails />
          </ProtectedRoute>
        }
      />

      {/* Route fallback si rien n’existe */}
      <Route path="*" element={<h2>404 - Page non trouvée</h2>} />
    </Routes>
  );
};

export default AppRoutes;
