import { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Modal,
  Paper,
  Grid,
  IconButton,
  InputAdornment,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";

import {
  getMedicaments,
  addMedicament,
  updateMedicament,
  deleteMedicament,
  searchMedicaments,
} from "../../services/medicamentService";

import bgImage from "../../assets/image1.png";

export default function AdminMedicaments() {
  const [medicaments, setMedicaments] = useState([]);
  const [searchNom, setSearchNom] = useState("");
  const [searchCategorie, setSearchCategorie] = useState("");   // ⭐ NOUVEAU

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null); 

  const [formData, setFormData] = useState({
    nom: "",
    categorie: "",
    dosage: "",
  });

  // ------------------ LOAD DATA ------------------
  useEffect(() => {
    loadMedicaments();
  }, []);

  const loadMedicaments = async () => {
    try {
      const res = await getMedicaments();
      setMedicaments(res.data);
    } catch (err) {
      console.error("Erreur chargement médicaments", err);
      alert("Erreur lors du chargement des médicaments.");
    }
  };

  // ------------------ FILTRE (nom + catégorie) ------------------
  const filtered = medicaments.filter((m) =>
    m.nom?.toLowerCase().includes(searchNom.toLowerCase()) &&
    m.categorie?.toLowerCase().includes(searchCategorie.toLowerCase())   // ⭐ AJOUT
  );

  // ------------------ MODALE ------------------
  const openAdd = () => {
    setEditData(null);
    setFormData({
      nom: "",
      categorie: "",
      dosage: "",
    });
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditData(row);
    setFormData({
      nom: row.nom || "",
      categorie: row.categorie || "",
      dosage: row.dosage || "",
    });
    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);

  // ------------------ DELETE ------------------
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce médicament ?")) return;
    try {
      await deleteMedicament(id);
      setMedicaments((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error("Erreur suppression médicament", err);
      alert(err.response?.data?.message || "Erreur lors de la suppression.");
    }
  };

  // ------------------ SAVE (ADD / EDIT) ------------------
  const handleSave = async () => {
    if (!formData.nom.trim()) {
      alert("Le nom du médicament est obligatoire.");
      return;
    }

    try {
      if (editData) {
        await updateMedicament(editData.id, {
          nom: formData.nom,
          categorie: formData.categorie,
          dosage: formData.dosage,
        });
      } else {
        await addMedicament({
          nom: formData.nom,
          categorie: formData.categorie,
          dosage: formData.dosage,
        });
      }

      closeForm();
      loadMedicaments();
    } catch (err) {
      console.error("Erreur enregistrement médicament", err);
      alert(err.response?.data?.message || "Erreur lors de l'enregistrement.");
    }
  };

  return (
    <Box
      sx={{
        padding: "20px 40px",
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        display: "flex",
        justifyContent: "center",
      }}
    >
      {/* ---------- DIV CENTRAL ---------- */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "1100px",
          background: "rgba(255,255,255,0.92)",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
          backdropFilter: "blur(4px)",
        }}
      >
        {/* ------------------ TOP BAR ------------------ */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton
              href="/admin/dashboard"
              sx={{
                background: "white",
                borderRadius: "12px",
                width: 48,
                height: 48,
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                border: "1px solid #E5E7EB",
                "&:hover": { background: "#F3F4F6", borderColor: "#D1D5DB" },
              }}
            >
              <ArrowBackIcon sx={{ fontSize: 22 }} />
            </IconButton>

            <Typography variant="h4" sx={{ fontWeight: 700, color: "#093062ff" }}>
              Médicaments
            </Typography>
          </Box>

          <Button
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{
              background: "#EF4444",
              color: "white",
              borderRadius: "10px",
              px: 3,
              py: 1.3,
              textTransform: "none",
              fontSize: 15,
              fontWeight: 600,
              boxShadow: "0 3px 10px rgba(239,68,68,0.3)",
              "&:hover": { background: "#DC2626" },
            }}
          >
            Ajouter un médicament
          </Button>
        </Box>

        {/* ------------------ SEARCH BAR (DOUBLE) ------------------ */}
        <Paper
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 3,
            display: "flex",
            gap: 3,
            border: "1px solid #E5E7EB",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          {/* Recherche par nom */}
          <TextField
            placeholder="Rechercher par nom"
            value={searchNom}
            onChange={(e) => setSearchNom(e.target.value)}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#9CA3AF" }} />
                </InputAdornment>
              ),
              sx: { borderRadius: "10px", background: "#F9FAFB" },
            }}
          />

          {/* ⭐ Recherche par catégorie */}
          <TextField
            placeholder="Rechercher par catégorie"
            value={searchCategorie}
            onChange={(e) => setSearchCategorie(e.target.value)}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#9CA3AF" }} />
                </InputAdornment>
              ),
              sx: { borderRadius: "10px", background: "#F9FAFB" },
            }}
          />
        </Paper>

        {/* ------------------ TABLE ------------------ */}
        <Paper
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            border: "1px solid #E0E7FF",
          }}
        >
          {/* HEADER */}
          <Box
            sx={{
              display: "flex",
              padding: "18px 22px",
              background: "#EEF2FF",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            <Box sx={{ width: "34%" }}>Nom</Box>
            <Box sx={{ width: "33%" }}>Catégorie</Box>
            <Box sx={{ width: "23%" }}>Dosage</Box>
            <Box sx={{ width: "10%", textAlign: "center" }}>Actions</Box>
          </Box>

          {/* ROWS */}
          {filtered.map((row, index) => (
            <Box
              key={row.id ?? index}
              sx={{
                display: "flex",
                padding: "18px 22px",
                background: index % 2 ? "#FFFFFF" : "#FAFBFF",
                borderBottom: "1px solid #E5E7EB",
                alignItems: "center",
              }}
            >
              <Box sx={{ width: "34%" }}>{row.nom}</Box>
              <Box sx={{ width: "33%" }}>{row.categorie || "—"}</Box>
              <Box sx={{ width: "23%" }}>{row.dosage || "—"}</Box>

              <Box
                sx={{
                  width: "10%",
                  display: "flex",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                <IconButton
                  onClick={() => openEdit(row)}
                  sx={{ color: "#10B981" }}
                >
                  <EditIcon />
                </IconButton>

                <IconButton
                  onClick={() => handleDelete(row.id)}
                  sx={{ color: "#F59E0B" }}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Paper>

        {/* ------------------ MODAL ADD / EDIT ------------------ */}
        <Modal open={openForm} onClose={closeForm}>
          <Box
            sx={{
              background: "white",
              width: 500,
              p: 4,
              borderRadius: 3,
              boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              {editData ? "Modifier le médicament" : "Ajouter un médicament"}
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Nom *"
                  fullWidth
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Catégorie"
                  fullWidth
                  value={formData.categorie}
                  onChange={(e) =>
                    setFormData({ ...formData, categorie: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Dosage"
                  fullWidth
                  value={formData.dosage}
                  onChange={(e) =>
                    setFormData({ ...formData, dosage: e.target.value })
                  }
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: "right" }}>
              <Button onClick={closeForm} sx={{ mr: 2 }}>
                Annuler
              </Button>

              <Button
                variant="contained"
                sx={{ background: "#EF4444" }}
                onClick={handleSave}
              >
                Enregistrer
              </Button>
            </Box>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
}
