import api from "./api";

const UserService = {
  /**
   * Récupère les infos du profil de l’utilisateur connecté
   */
  getProfile: () => {
    return api.get("/users/me");
  },

  /**
   * Met à jour les infos du profil de l’utilisateur connecté
   * @param {Object} data - { nom, email, password?, etc. }
   */
  updateProfile: (data) => {
    return api.put("/users/me", data);
  },

  /**
   * Liste tous les utilisateurs (admin uniquement)
   */
  getAllUsers: () => {
    return api.get("/users");
  },

  /**
   * Récupère un utilisateur par son ID
   * @param {number|string} id
   */
  getUserById: (id) => {
    return api.get(`/users/${id}`);
  },

  /**
   * Crée un nouvel utilisateur (admin ou inscription spéciale)
   * @param {Object} data
   */
  createUser: (data) => {
    return api.post("/users", data);
  },

  /**
   * Met à jour un utilisateur (admin)
   * @param {number|string} id
   * @param {Object} data
   */
  updateUser: (id, data) => {
    return api.put(`/users/${id}`, data);
  },

  /**
   * Supprime un utilisateur (admin)
   * @param {number|string} id
   */
  deleteUser: (id) => {
    return api.delete(`/users/${id}`);
  },
};

export default UserService;
