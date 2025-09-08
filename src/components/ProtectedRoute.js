import React from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../services/AuthService";

/**
 * ProtectedRoute
 * Vérifie si l'utilisateur est connecté via authService.
 * Si non connecté => redirection vers /login
 * Si connecté => affiche la page enfant
 */
const ProtectedRoute = ({ children }) => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
