// src/index.js ou src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import de Tailwind CSS
import "./index.css";

// Rendu de l'application
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
