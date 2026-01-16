import api from "./api";

// Récupérer tous les cabinets
export function getCabinets() {
  return api.get("/api/cabinets");
}

// Ajouter un cabinet
export function addCabinet(data) {
  return api.post("/api/cabinets", data);
}

// Modifier un cabinet
export function updateCabinet(id, data) {
  return api.put(`/api/cabinets/${id}`, data);
}

// Activer / Désactiver
export function toggleCabinetActivation(id, newValue) {
  return api.put(`/api/cabinets/${id}/activation?active=${newValue}`);
}

// Supprimer un cabinet
export function deleteCabinet(id) {
  return api.delete(`/api/cabinets/${id}`);
}
