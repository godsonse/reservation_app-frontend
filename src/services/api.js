import axios from "axios";


const API_URL = "http://localhost:3000/api";

// Création d'une instance Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem("user");
    if (user) {
      const parsedUser = JSON.parse(user);
      if (parsedUser.token) {
        config.headers.Authorization = `Bearer ${parsedUser.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =========================
// 🔹 API Authentification
// =========================
export const registerUser = (userData) => api.post("/auth/register", userData);
export const loginUser = (credentials) => api.post("/auth/login", credentials);
export const getProfile = () => api.get("/auth/profile");

// =========================
// 🔹 API Salles
// =========================
export const getSalles = () => api.get("/salles");
export const getSalleById = (id) => api.get(`/salles/${id}`);
export const createSalle = (salleData) => api.post("/salles", salleData);
export const updateSalle = (id, salleData) => api.put(`/salles/${id}`, salleData);
export const deleteSalle = (id) => api.delete(`/salles/${id}`);

// =========================
// 🔹 API Réservations
// =========================
export const getReservations = () => api.get("/reservations");
export const getReservationById = (id) => api.get(`/reservations/${id}`);
export const createReservation = (data) => api.post("/reservations", data);
export const updateReservation = (id, data) => api.put(`/reservations/${id}`, data);
export const deleteReservation = (id) => api.delete(`/reservations/${id}`);


export default api;
