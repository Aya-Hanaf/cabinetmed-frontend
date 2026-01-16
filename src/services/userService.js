import api from "./api";

// Récupérer tous les utilisateurs
export function fetchUsers() {
  return api.get("/api/users");
}

// Supprimer un utilisateur
export function deleteUser(id) {
  return api.delete(`/api/users/${id}`);
}

// Récupérer tous les cabinets
export function fetchCabinets() {
  return api.get("/api/cabinets");
}

// Ajouter un médecin
export function createMedecin(data) {
  return api.post("/api/medecins", data);
}

// Ajouter une secrétaire
export function createSecretaire(data) {
  return api.post("/api/secretaires", data);
}

// Mettre à jour un utilisateur (nom, prenom, numTel)
export function updateUser(id, data) {
  return api.put(`/api/users/${id}`, data);
}

export function detachUserCabinet(id) {
  return api.put(`/api/users/${id}/detach`);
}
