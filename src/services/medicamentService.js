import api from "./api";

// Récupérer tous les médicaments
export function getMedicaments() {
  return api.get("/api/medicaments");
}

// Rechercher par nom (optionnel)
export function searchMedicaments(q) {
  return api.get("/api/medicaments/search", {
    params: { q },
  });
}

// Ajouter un médicament
export function addMedicament(data) {
  return api.post("/api/medicaments", data);
}

// Modifier un médicament
export function updateMedicament(id, data) {
  return api.put(`/api/medicaments/${id}`, data);
}

// Supprimer un médicament
export function deleteMedicament(id) {
  return api.delete(`/api/medicaments/${id}`);
}
