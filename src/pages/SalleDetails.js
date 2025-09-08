// src/pages/SalleDetails.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./SalleDetails.css";

const SalleDetails = () => {
  const { id } = useParams();

  // Exemple de données (à remplacer par API/backend plus tard)
  const salles = [
    { id: 1, nom: "Salle de conférence A", capacite: 50, description: "Idéale pour les séminaires et réunions d’affaires." },
    { id: 2, nom: "Salle de réunion B", capacite: 20, description: "Parfaite pour les petites réunions privées." },
    { id: 3, nom: "Auditorium", capacite: 200, description: "Adapté aux conférences et grands événements." },
  ];

  const salle = salles.find((s) => s.id === parseInt(id));

  if (!salle) {
    return <h2>Salle introuvable</h2>;
  }

  return (
    <div className="salle-details-container">
      <h1>{salle.nom}</h1>
      <p><strong>Capacité :</strong> {salle.capacite} personnes</p>
      <p><strong>Description :</strong> {salle.description}</p>

      <div className="salle-actions">
        <Link to="/reservations">
          <button className="btn-reserver">Réserver cette salle</button>
        </Link>
        <Link to="/salles">
          <button className="btn-retour">Retour à la liste</button>
        </Link>
      </div>
    </div>
  );
};

export default SalleDetails;
