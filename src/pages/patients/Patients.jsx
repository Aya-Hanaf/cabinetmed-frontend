import { useState, useEffect } from "react";
import axios from "axios";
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
  InputAdornment,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

import bgImage from "../../assets/image1.png";

const API_URL = "http://localhost:8080/api/patients";
const API_DEMANDE = "http://localhost:8080/api/demandes-entree";

// Couleurs Mutuelle
const MUTUELLE_COLORS = {
  CNOPS: { bg: "#E0EAFF", color: "#1E40AF" },
  CNSS: { bg: "#DCFCE7", color: "#166534" },
  RAMED: { bg: "#FEF3C7", color: "#92400E" },
  AUTRE: { bg: "#E5E7EB", color: "#374151" },
};

const getMutuelleStyle = (type) => {
  return MUTUELLE_COLORS[type] || MUTUELLE_COLORS["AUTRE"];
};

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [searchCin, setSearchCin] = useState("");
  const [searchNom, setSearchNom] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [form, setForm] = useState({
    cin: "",
    nom: "",
    prenom: "",
    dateNaissance: "",
    sexe: "",
    numTel: "",
    typeMutuelle: "",
  });

  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const isSecretaire = user?.role === "SECRETAIRE";

  // ===================== LOAD PATIENTS =====================
  const loadPatients = async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPatients(res.data);
    } catch (err) {
      console.error("Erreur load patients:", err);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  // ===================== FILTER =====================
  const filteredPatients = patients.filter(
    (p) =>
      p.cin.toLowerCase().includes(searchCin.toLowerCase()) &&
      p.nom.toLowerCase().includes(searchNom.toLowerCase())
  );

  // ===================== DEMANDER ENTRÉE =====================
  const demanderEntree = async (patientId) => {
    try {
      await axios.post(
        `${API_DEMANDE}/demander?patientId=${patientId}`,
        null,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setSnackbar({
        open: true,
        message: "✅ Demande envoyée au médecin avec succès",
        severity: "success",
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "❌ Erreur lors de l'envoi",
        severity: "error",
      });
    }
  };

  // ===================== OPEN FORMS =====================
  const openAdd = () => {
    setEditData(null);
    setForm({
      cin: "",
      nom: "",
      prenom: "",
      dateNaissance: "",
      sexe: "",
      numTel: "",
      typeMutuelle: "",
    });
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditData(row);
    setForm({
      cin: row.cin,
      nom: row.nom,
      prenom: row.prenom,
      dateNaissance: row.dateNaissance || "",
      sexe: row.sexe || "",
      numTel: row.numTel,
      typeMutuelle: row.typeMutuelle,
    });
    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);

  // ===================== SAVE =====================
  const savePatient = async () => {
    try {
      if (editData) {
        await axios.put(`${API_URL}/${editData.id}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(API_URL, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      loadPatients();
      closeForm();
      setSnackbar({
        open: true,
        message: "✅ Patient enregistré avec succès",
        severity: "success",
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "❌ Erreur lors de l'enregistrement",
        severity: "error",
      });
    }
  };

  // ===================== DELETE =====================
  const deletePatient = async (id) => {
    if (!window.confirm("Supprimer ce patient ?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadPatients();
      setSnackbar({
        open: true,
        message: "✅ Patient supprimé",
        severity: "success",
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: "❌ Impossible de supprimer ce patient",
        severity: "error",
      });
    }
  };

  // ===================== UI =====================
  return (
    <Box
      sx={{
        // SUPPRIME LE PADDING ET CENTRE
        p: 0,
        m: 0,
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Box
        sx={{
          // PREND TOUTE LA LARGEUR
          width: "100%",
          minHeight: "100vh",
          background: "rgba(255,255,255,0.6)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 3,
            borderBottom: "1px solid #e4e7f1",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton
              href="/dashboard"
              sx={{
                background: "white",
                borderRadius: "12px",
                width: 48,
                height: 48,
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
              }}
            >
              <ArrowBackIcon />
            </IconButton>

            <Typography variant="h4" sx={{ fontWeight: 700, color: "#0a1d44" }}>
              Patients
            </Typography>
          </Box>

          <Button
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{
              background: "#ec1c24",
              color: "white",
              borderRadius: "10px",
              px: 3,
              py: 1.2,
              fontWeight: 600,
              "&:hover": { background: "#c2151b" },
            }}
          >
            Ajouter Patient
          </Button>
        </Box>

        {/* SEARCH */}
        <Box sx={{ p: 3, display: "flex", gap: 3 }}>
          <TextField
            fullWidth
            placeholder="Rechercher par CIN"
            value={searchCin}
            onChange={(e) => setSearchCin(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            placeholder="Rechercher par nom"
            value={searchNom}
            onChange={(e) => setSearchNom(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* TABLE - PLEINE LARGEUR */}
        <Box sx={{ flex: 1, overflow: "auto" }}>
          <Box
            sx={{
              minWidth: "100%",
              border: "1px solid #dfe3f0",
            }}
          >
            {/* HEADER */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: isSecretaire
                  ? "11% 12% 12% 12% 9% 11% 11% 22%"
                  : "12% 14% 14% 14% 10% 12% 12% 12%",
                padding: "16px",
                fontWeight: 700,
                background: "#eef2ff",
                borderBottom: "2px solid #dfe3f0",
              }}
            >
              <Box>CIN</Box>
              <Box>Nom</Box>
              <Box>Prénom</Box>
              <Box>Date Naissance</Box>
              <Box>Sexe</Box>
              <Box>Téléphone</Box>
              <Box>Mutuelle</Box>
              <Box>Actions</Box>
            </Box>

            {/* ROWS */}
            {filteredPatients.map((p, idx) => {
              const style = getMutuelleStyle(p.typeMutuelle);

              return (
                <Box
                  key={idx}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: isSecretaire
                      ? "11% 12% 12% 12% 9% 11% 11% 22%"
                      : "12% 14% 14% 14% 10% 12% 12% 12%",
                    padding: "16px",
                    background: idx % 2 === 0 ? "#fafbff" : "white",
                    alignItems: "center",
                    borderBottom: "1px solid #e4e7f1",
                  }}
                >
                  <Box>{p.cin}</Box>
                  <Box>{p.nom}</Box>
                  <Box>{p.prenom}</Box>
                  <Box>{p.dateNaissance || "-"}</Box>
                  <Box>{p.sexe}</Box>
                  <Box>{p.numTel}</Box>

                  {/* Mutuelle Chip */}
                  <Chip
                    label={p.typeMutuelle || "—"}
                    sx={{
                      backgroundColor: style.bg,
                      color: style.color,
                      fontWeight: 600,
                      borderRadius: "999px",
                      px: 1.5,
                    }}
                  />

                  <Box sx={{ display: "flex", gap: 1 }}>
                    {/* Bouton Demander Entrée (secrétaire uniquement) */}
                    {isSecretaire && (
                      <Button
                        size="small"
                        startIcon={<NotificationsActiveIcon />}
                        onClick={() => demanderEntree(p.id)}
                        sx={{
                          background: "#10b981",
                          color: "white",
                          fontSize: "0.75rem",
                          px: 1.5,
                          py: 0.5,
                          borderRadius: "8px",
                          fontWeight: 600,
                          "&:hover": { background: "#059669" },
                        }}
                      >
                        Faire entrer
                      </Button>
                    )}

                    <IconButton color="primary" onClick={() => openEdit(p)}>
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      sx={{ color: "red" }}
                      onClick={() => deletePatient(p.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* ===================== MODAL FORM ===================== */}
        <Modal open={openForm} onClose={closeForm}>
          <Box
            sx={{
              background: "white",
              width: 520,
              p: 4,
              borderRadius: 4,
              boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              {editData ? "Modifier le patient" : "Ajouter un patient"}
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="CIN"
                  fullWidth
                  value={form.cin}
                  onChange={(e) => setForm({ ...form, cin: e.target.value })}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Nom"
                  fullWidth
                  value={form.nom}
                  onChange={(e) => setForm({ ...form, nom: e.target.value })}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Prénom"
                  fullWidth
                  value={form.prenom}
                  onChange={(e) =>
                    setForm({ ...form, prenom: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Date de naissance"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  value={form.dateNaissance}
                  onChange={(e) =>
                    setForm({ ...form, dateNaissance: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Sexe"
                  fullWidth
                  select
                  value={form.sexe}
                  onChange={(e) => setForm({ ...form, sexe: e.target.value })}
                >
                  <MenuItem value="H">Homme</MenuItem>
                  <MenuItem value="F">Femme</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Téléphone"
                  fullWidth
                  value={form.numTel}
                  onChange={(e) =>
                    setForm({ ...form, numTel: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  label="Mutuelle"
                  fullWidth
                  select
                  value={form.typeMutuelle}
                  onChange={(e) =>
                    setForm({ ...form, typeMutuelle: e.target.value })
                  }
                >
                  <MenuItem value="CNOPS">CNOPS</MenuItem>
                  <MenuItem value="CNSS">CNSS</MenuItem>
                  <MenuItem value="RAMED">RAMED</MenuItem>
                  <MenuItem value="AUTRE">Autre</MenuItem>
                </TextField>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: "right" }}>
              <Button onClick={closeForm} sx={{ mr: 2 }}>
                Annuler
              </Button>

              <Button
                onClick={savePatient}
                sx={{
                  background: "#ec1c24",
                  color: "white",
                  px: 3,
                  "&:hover": { background: "#c2151b" },
                }}
              >
                Enregistrer
              </Button>
            </Box>
          </Box>
        </Modal>

        {/* SNACKBAR */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            severity={snackbar.severity}
            sx={{ width: "100%" }}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}