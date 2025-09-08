import api from "./api";

// =========================
// 🔹 Service Salles
// =========================

// Récupérer toutes les salles
export const getSalles = () => {
  return api.get("/salles");
};

// Récupérer une salle par ID
export const getSalleById = (id) => {
  return api.get(`/salles/${id}`);
};

// Créer une nouvelle salle
export const createSalle = (salleData) => {
  return api.post("/salles", salleData);
};

// Mettre à jour une salle
export const updateSalle = (id, salleData) => {
  return api.put(`/salles/${id}`, salleData);
};

// Supprimer une salle
export const deleteSalle = (id) => {
  return api.delete(`/salles/${id}`);
};

// Rechercher une salle (optionnel si ton backend a un endpoint de recherche)
export const searchSalles = (query) => {
  return api.get(`/salles/search?q=${query}`);
};

export default {
  getSalles,
  getSalleById,
  createSalle,
  updateSalle,
  deleteSalle,
  searchSalles,
};
