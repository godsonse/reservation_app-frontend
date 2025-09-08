import React, { useEffect, useState } from "react";
import UserService from "../services/UserService";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(true);

  // Charger les infos utilisateur
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await UserService.getProfile();
        setUser(response.data); // API doit renvoyer { name, email, ... }
      } catch (error) {
        console.error("Erreur lors du chargement du profil :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Gestion de la modification des champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  // Sauvegarde du profil
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await UserService.updateProfile(user);
      alert("✅ Profil mis à jour avec succès !");
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  };

  if (loading) {
    return <p className="profile-loading">Chargement du profil...</p>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Mon Profil</h2>
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label htmlFor="name">Nom</label>
            <input
              type="text"
              id="name"
              name="name"
              value={user.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="profile-btn">
            Mettre à jour le profil
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
