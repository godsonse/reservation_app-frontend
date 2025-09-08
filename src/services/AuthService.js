// URL de ton backend (à adapter)
const API_URL = "http://localhost:3000/api/auth";

/**
 * Connexion de l'utilisateur
 * @param {string} email
 * @param {string} password
 * @returns {Promise<object>} { token, user }
 */
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error("Échec de connexion. Vérifie ton identifiant.");
    }

    const data = await response.json();

    // Sauvegarde du token en localStorage
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    throw error;
  }
};

/**
 * Déconnexion de l'utilisateur
 */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

/**
 * Récupérer l'utilisateur connecté
 * @returns {object|null}
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

/**
 * Récupérer le token
 * @returns {string|null}
 */
export const getToken = () => {
  return localStorage.getItem("token");
};

/**
 * Vérifie si l'utilisateur est authentifié
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  return !!getToken();
};
