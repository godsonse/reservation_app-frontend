import React, { useState, useEffect } from "react";
import "./Reservations.css";
import { useNavigate } from "react-router-dom";

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Simuler une récupération de données
    const fakeReservations = [
      {
        id: 1,
        room: "Salle Conférence A",
        date: "2025-08-25",
        time: "14h00 - 16h00",
        status: "Confirmée",
      },
      {
        id: 2,
        room: "Salle Réunion B",
        date: "2025-08-28",
        time: "10h00 - 12h00",
        status: "En attente",
      },
      {
        id: 3,
        room: "Salle Formation C",
        date: "2025-09-02",
        time: "09h00 - 13h00",
        status: "Annulée",
      },
    ];
    setReservations(fakeReservations);
  }, []);

  const handleNewReservation = () => {
    // Redirection vers la page BookingForm
    navigate("/booking");
  };

  return (
    <div className="reservations-page">
      <div className="reservations-card">
        <div className="reservations-header">
          <h2>Mes Réservations</h2>
          <button className="new-reservation-btn" onClick={handleNewReservation}>
            Nouvelle réservation
          </button>
        </div>

        {reservations.length === 0 ? (
          <p className="no-reservation">Aucune réservation trouvée.</p>
        ) : (
          <ul className="reservation-list">
            {reservations.map((res) => (
              <li
                key={res.id}
                className={`reservation-item ${res.status.toLowerCase()}`}
              >
                <div className="reservation-info">
                  <h3>{res.room}</h3>
                  <p>
                    <strong>Date :</strong> {res.date}
                  </p>
                  <p>
                    <strong>Heure :</strong> {res.time}
                  </p>
                </div>
                <div className="reservation-status">
                  <span>{res.status}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Reservations;
