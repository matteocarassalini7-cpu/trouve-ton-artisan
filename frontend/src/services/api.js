// src/services/api.js — Couche d'accès à l'API REST
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const API_KEY = import.meta.env.VITE_API_KEY || '';

/**
 * Fonction générique pour appeler l'API
 * Gère les erreurs et ajoute l'en-tête d'authentification
 */
const fetchAPI = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Erreur HTTP ${response.status}`);
  }

  return response.json();
};

// -------------------------------------------------------
// Catégories
// -------------------------------------------------------
export const getCategories = () => fetchAPI('/categories');
export const getCategorieById = (id) => fetchAPI(`/categories/${id}`);

// -------------------------------------------------------
// Artisans
// -------------------------------------------------------
export const getArtisans = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return fetchAPI(`/artisans${query ? `?${query}` : ''}`);
};

export const getArtisansDuMois = () => fetchAPI('/artisans/mois');

export const getArtisanById = (id) => fetchAPI(`/artisans/${id}`);

// -------------------------------------------------------
// Contact
// -------------------------------------------------------
export const envoyerContact = (artisanId, formData) =>
  fetchAPI(`/contact/${artisanId}`, {
    method: 'POST',
    body: JSON.stringify(formData),
  });
