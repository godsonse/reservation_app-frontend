import api from "./api";

// =========================
// 🔹 Service Réservations
// =========================

// Récupérer toutes les réservations
export const getReservations = () => {
  return api.get("/reservations");
};

// Récupérer une réservation par ID
export const getReservationById = (id) => {
  return api.get(`/reservations/${id}`);
};

// Créer une nouvelle réservation
export const createReservation = (reservationData) => {
  return api.post("/reservations", reservationData);
};

// Mettre à jour une réservation existante
export const updateReservation = (id, reservationData) => {
  return api.put(`/reservations/${id}`, reservationData);
};

// Supprimer une réservation
export const deleteReservation = (id) => {
  return api.delete(`/reservations/${id}`);
};

// Vérifier les disponibilités d’une salle (optionnel, si ton backend le gère)
export const checkAvailability = (salleId, date, heureDebut, heureFin) => {
  return api.post("/reservations/check", {
    salleId,
    date,
    heureDebut,
    heureFin,
  });
};

export default {
  getReservations,
  getReservationById,
  createReservation,
  updateReservation,
  deleteReservation,
  checkAvailability,
};
