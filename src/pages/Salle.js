import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SalleService from "../services/SalleService";
import "./Salle.css";

function Salle() {
  const [salles, setSalles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Charger les salles depuis l’API
    SalleService.getSalles()
      .then((res) => {
        setSalles(res.data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="salles-loading">Chargement des salles...</div>;
  }

  return (
    <div className="salles-container">
      <div className="salles-header">
        <h2>Liste des Salles</h2>
        <button
          className="btn-nouvelle-salle"
          onClick={() => alert("Formulaire création salle (à implémenter)")}
        >
          + Nouvelle Salle
        </button>
      </div>

      {salles.length === 0 ? (
        <p>Aucune salle disponible.</p>
      ) : (
        <ul className="salles-list">
          {salles.map((salle) => (
            <li key={salle.id} className="salle-item">
              <Link to={`/salles/${salle.id}`} className="salle-link">
                <div className="salle-card">
                  <h3>{salle.nom}</h3>
                  <p>Capacité : {salle.capacite}</p>
                  <p>{salle.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Salle;
