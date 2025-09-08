import React, { useState } from "react";
import "./ReservForm.css";

const ReservForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    salle: "",
    date: "",
    heureDebut: "",
    heureFin: "",
  });

  // Gérer le changement des inputs
  const handleChange = (e) => {
    const { nom, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [nom]: value,
    }));
  };

  // Gérer la soumission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    console.log("Réservation envoyée :", formData);
    alert("Votre réservation a été envoyée ");
    setFormData({
      nom: "",
      email: "",
      salle: "",
      date: "",
      heureDebut: "",
      heureFin: "",
    });
  };

  return (
    <form className="reserv-form" onSubmit={handleSubmit}>
      <h2>Réserver une salle</h2>

      {/* Nom */}
      <div className="form-group">
        <label htmlFor="nom">Nom complet</label>
        <input
          type="text"
          id="nom"
          name="nom"
          value={formData.nom}
          onChange={handleChange}
          required
        />
      </div>

      {/* Email */}
      <div className="form-group">
        <label htmlFor="email">Adresse email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      {/* Salle */}
      <div className="form-group">
        <label htmlFor="room">Salle</label>
        <select
          id="salle"
          name="salle"
          value={formData.salle}
          onChange={handleChange}
          required
        >
          <option value="">-- Sélectionnez une salle --</option>
          <option value="Salle A">Salle A</option>
          <option value="Salle B">Salle B</option>
          <option value="Salle C">Salle C</option>
        </select>
      </div>

      {/* Date */}
      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      {/* Heure de début */}
      <div className="form-group">
        <label htmlFor="startTime">Heure de début</label>
        <input
          type="time"
          id="heureDebut"
          name="heureDebut"
          value={formData.heureDebut}
          onChange={handleChange}
          required
        />
      </div>

      {/* Heure de fin */}
      <div className="form-group">
        <label htmlFor="endTime">Heure de fin</label>
        <input
          type="time"
          id="heureFin"
          name="heureFin"
          value={formData.heureFin}
          onChange={handleChange}
          required
        />
      </div>

      {/* Bouton */}
      <button type="submit" className="btn-submit">
        Réserver
      </button>
    </form>
  );
};

export default ReservForm;
