import React from "react";
import "./RoomCard.css"; 

const RoomCard = ({ image, nom, description, capacite, prix, reservation }) => {
  return (
    <div className="room-card">
      {/* Image */}
      <div className="room-card-image">
        <img src={image} alt={nom} />
      </div>

      {/* Contenu */}
      <div className="room-card-content">
        <h3 className="room-card-title">{nom}</h3>
        <p className="room-card-description">{description}</p>
        <p className="room-card-capacite">Capacité : {capacite} personnes</p>
        <p className="room-card-prix">Prix : {prix} HTG / heure</p>

        {/* Bouton */}
        <button className="room-card-button" onClick={Reserver}>
          Réserver
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
