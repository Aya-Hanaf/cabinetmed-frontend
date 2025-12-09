import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Modal,
  Paper,
  Grid,
  IconButton,
  Chip,
  InputAdornment
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";


// ------------------ SAMPLE DATA ------------------
const createDossier = (cin, nom, type, dateOuverture, dernierSuivi, statut) => {
  return { cin, nom, type, dateOuverture, dernierSuivi, statut };
};

const sampleDossiers = [
  createDossier("EE123456", "Amine Hassan", "Général", "2024-10-01", "2025-01-02", "ACTIF"),
  createDossier("HH789456", "Sara Ben Ali", "Cardiologie", "2023-06-15", "2024-12-10", "EN SUIVI"),
  createDossier("AA456789", "Youssef Karim", "Pédiatrie", "2022-02-20", "2024-09-05", "CLOTURÉ"),
];

const getStatusColor = (statut) => {
  switch (statut) {
    case "ACTIF":
      return { bg: "#DCFCE7", color: "#166534" };
    case "EN SUIVI":
      return { bg: "#DBEAFE", color: "#1D4ED8" };
    case "CLOTURÉ":
      return { bg: "#F3F4F6", color: "#4B5563" };
    default:
      return { bg: "#E5E7EB", color: "#4B5563" };
  }
};


export default function Dossiers() {
  const [dossiers, setDossiers] = useState(sampleDossiers);

  const [searchCin, setSearchCin] = useState("");
  const [searchNom, setSearchNom] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);


  // FILTRE
  const filtered = dossiers.filter(
    (d) =>
      d.cin.toLowerCase().includes(searchCin.toLowerCase()) &&
      d.nom.toLowerCase().includes(searchNom.toLowerCase())
  );

  // OUVERTURE / FERMETURE MODALE
  const openAdd = () => {
    setEditData(null);
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditData(row);
    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);


  return (
    <Box sx={{ padding: "20px 40px", background: "#F9FAFB", minHeight: "100vh" }}>

      {/* ------------------ TOP BAR ------------------ */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton
            href="/dashboard"
            sx={{
              background: "white",
              borderRadius: "12px",
              width: 48,
              height: 48,
              boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              border: "1px solid #E5E7EB",
              "&:hover": { background: "#F3F4F6", borderColor: "#D1D5DB" }
            }}
          >
            <ArrowBackIcon sx={{ fontSize: 22 }} />
          </IconButton>

          <Typography variant="h4" sx={{ fontWeight: 700, color: "#093062ff" }}>
            Dossiers médicaux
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
            "&:hover": { background: "#DC2626" }
          }}
        >
          Ajouter un dossier
        </Button>
      </Box>



      {/* ------------------ BARRE DE RECHERCHE ------------------ */}
      <Paper
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
          display: "flex",
          gap: 3,
          border: "1px solid #E5E7EB",
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
        }}
      >
        <TextField
          placeholder="Rechercher par CIN"
          value={searchCin}
          onChange={(e) => setSearchCin(e.target.value)}
          fullWidth
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#9CA3AF" }} />
              </InputAdornment>
            ),
            sx: {
              borderRadius: "10px",
              background: "#F9FAFB",
              "& fieldset": { border: "none" }
            }
          }}
        />

        <TextField
          placeholder="Rechercher par Nom"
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
            sx: {
              borderRadius: "10px",
              background: "#F9FAFB",
              "& fieldset": { border: "none" }
            }
          }}
        />
      </Paper>



      {/* ------------------ TABLEAU DES DOSSIERS ------------------ */}
      <Paper
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          border: "1px solid #E0E7FF",
          background: "linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 100%)"
        }}
      >

        {/* ENTÊTE */}
        <Box
          sx={{
            display: "flex",
            padding: "18px 22px",
            background: "#EEF2FF",
            fontWeight: 700,
            fontSize: 15,
            color: "#0c1e35",
            borderBottom: "2px solid #C7D2FE",
          }}
        >
          <Box sx={{ width: "16%" }}>CIN</Box>
          <Box sx={{ width: "22%" }}>Patient</Box>
          <Box sx={{ width: "18%" }}>Type de dossier</Box>
          <Box sx={{ width: "18%" }}>Date d'ouverture</Box>
          <Box sx={{ width: "16%" }}>Dernier suivi</Box>
          <Box sx={{ width: "10%", textAlign: "center" }}>Actions</Box>
        </Box>


        {/* LIGNES */}
        {filtered.map((row, index) => {
          const even = index % 2 === 0;
          const statusStyle = getStatusColor(row.statut);

          return (
            <Box
              key={index}
              sx={{
                display: "flex",
                padding: "18px 22px",
                background: even ? "#FAFBFF" : "#FFFFFF",
                transition: "0.2s",
                "&:hover": {
                  background: "#EEF2FF",
                  transform: "scale(1.004)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
                },
                borderBottom: "1px solid #E5E7EB",
                alignItems: "center",
                fontSize: 15
              }}
            >
              <Box sx={{ width: "16%", fontWeight: 600 }}>{row.cin}</Box>
              <Box sx={{ width: "22%" }}>{row.nom}</Box>
              <Box sx={{ width: "18%" }}>{row.type}</Box>
              <Box sx={{ width: "18%" }}>{row.dateOuverture}</Box>

              <Box sx={{ width: "16%" }}>
                <Chip
                  label={row.statut}
                  sx={{
                    background: statusStyle.bg,
                    color: statusStyle.color,
                    fontWeight: "600",
                    borderRadius: "8px",
                    fontSize: 13,
                    px: 1.5,
                  }}
                />
              </Box>

              {/* ACTIONS */}
              <Box
                sx={{
                  width: "10%",
                  display: "flex",
                  justifyContent: "center",
                  gap: 1
                }}
              >
                <IconButton
                  onClick={() => openEdit(row)}
                  sx={{
                    color: "#10B981",
                    "&:hover": { background: "#D1FAE5" }
                  }}
                >
                  <EditIcon sx={{ fontSize: 20 }} />
                </IconButton>

                <IconButton
                  sx={{
                    color: "#F59E0B",
                    "&:hover": { background: "#FEF3C7" }
                  }}
                >
                  <DeleteIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Box>
            </Box>
          );
        })}

      </Paper>



      {/* ------------------ MODALE AJOUT / MODIF ------------------ */}
      <Modal open={openForm} onClose={closeForm}>
        <Box
          sx={{
            background: "white",
            width: 520,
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
            {editData ? "Modifier le dossier" : "Ajouter un dossier"}
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="CIN"
                defaultValue={editData?.cin}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Nom complet du patient"
                defaultValue={editData?.nom}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Type de dossier (ex: Général, Cardio...)"
                defaultValue={editData?.type}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="date"
                label="Date d'ouverture"
                InputLabelProps={{ shrink: true }}
                defaultValue={editData?.dateOuverture}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Statut (ACTIF / EN SUIVI / CLOTURÉ)"
                defaultValue={editData?.statut}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button onClick={closeForm} sx={{ mr: 2, color: "#6B7280" }}>
              Annuler
            </Button>
            <Button
              variant="contained"
              sx={{
                background: "#EF4444",
                px: 3,
                "&:hover": { background: "#DC2626" }
              }}
            >
              Enregistrer
            </Button>
          </Box>
        </Box>
      </Modal>

    </Box>
  );
}
