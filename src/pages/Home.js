import React from "react";
import RoomCard from "../components/RoomCard";
import "../pages/Home.css"; 

const Home = () => {
  
  const rooms = [
    {
      id: 1,
      name: "Salle de Conférence",
      capacity: 50,
      price: 120,
      image: "/assets/room1.jpg",
    },
    {
      id: 2,
      name: "Salle de Réunion",
      capacity: 20,
      price: 80,
      image: "/assets/room2.jpg",
    },
    {
      id: 3,
      name: "Salle de Formation",
      capacity: 30,
      price: 100,
      image: "/assets/room3.jpg",
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <header className="home-hero">
        <h1>Bienvenue sur <span className="highlight">RoomX</span></h1>
        <p>La solution simple et rapide pour réserver vos salles.</p>
        <button className="btn-primary">Voir les Salles</button>
      </header>

      {/* Présentation */}
      <section className="home-about">
        <h2>Pourquoi choisir RoomX ?</h2>
        <p>
          RoomX vous permet de réserver facilement des salles de réunion,
          conférences ou événements en quelques clics. Gagnez du temps et
          concentrez-vous sur l'essentiel.
        </p>
      </section>

      {/* Liste des salles */}
      <section className="home-rooms">
        <h2>Nos Salles Disponibles</h2>
        <div className="rooms-grid">
          {rooms.map((salle) => (
            <RoomCard
              key={salle.id}
              name={salle.nom}
              capacity={salle.capacite}
              price={salle.prix}
              image={salle.image}
            />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="home-cta">
        <h2>Prêt à réserver ?</h2>
        <p>Choisissez une salle et complétez votre réservation en ligne.</p>
        <button className="btn-primary">Réserver Maintenant</button>
      </section>
    </div>
  );
};

export default Home;
