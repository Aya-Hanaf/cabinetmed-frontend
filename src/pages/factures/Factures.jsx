import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Typography,
  Modal,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";

import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/image1.png";

// PDF professionnel
import { generateFacturePdf } from "../../utils/pdfFacture";

const API_FACTURES = "http://localhost:8080/api/factures";
const API_CONSULT = "http://localhost:8080/api/consultations";

export default function Factures() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const token = localStorage.getItem("token");

  if (!user) {
    return <div style={{ padding: 30 }}>Utilisateur non connecté</div>;
  }

  const [factures, setFactures] = useState([]);
  const [consultations, setConsultations] = useState([]);

  const [searchCin, setSearchCin] = useState("");
  const [searchNom, setSearchNom] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [form, setForm] = useState({
    consultationId: "",
    montant: "",
    modePaiement: "",
  });

  // ---------------------- LOAD DATA ----------------------
  const headers = { Authorization: `Bearer ${token}` };

  const fetchFactures = () => {
    axios
      .get(`${API_FACTURES}/cabinet/${user.cabinetId}`, { headers })
      .then((res) => setFactures(res.data))
      .catch((err) => console.error("Erreur chargement factures :", err));
  };

  const fetchConsultations = () => {
    axios
      .get(`${API_CONSULT}/cabinet/${user.cabinetId}`, { headers })
      .then((res) => setConsultations(res.data))
      .catch((err) => console.error("Erreur chargement consultations :", err));
  };

  useEffect(() => {
    fetchFactures();
    fetchConsultations();
  }, []);

  // ---------------------- FILTER ----------------------

  const filtered = factures.filter((f) => {
    const cin = (f.patientCin || "").toLowerCase();
    const nom = (f.patientNom || "").toLowerCase();
    return (
      cin.includes(searchCin.toLowerCase()) &&
      nom.includes(searchNom.toLowerCase())
    );
  });

  // ---------------------- CRUD HANDLERS ----------------------

  const openAdd = () => {
    setEditData(null);
    setForm({
      consultationId: "",
      montant: "",
      modePaiement: "",
    });
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditData(row);
    setForm({
      consultationId: row.consultationId || "",
      montant: row.montant ?? "",
      modePaiement: row.modePaiement || "",
    });
    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editData) {
      const payload = {
        montant: parseFloat(form.montant),
        modePaiement: form.modePaiement,
      };

      axios
        .put(`${API_FACTURES}/${editData.id}`, payload, { headers })
        .then(() => {
          fetchFactures();
          setOpenForm(false);
        })
        .catch((err) => console.error("Erreur update facture :", err));
    } else {
      const payload = {
        consultationId: Number(form.consultationId),
        montant: parseFloat(form.montant),
        modePaiement: form.modePaiement,
      };

      axios
        .post(API_FACTURES, payload, { headers })
        .then(() => {
          fetchFactures();
          setOpenForm(false);
        })
        .catch((err) => {
          console.error("Erreur création facture :", err);
          alert(
            err.response?.data?.message ||
              "Erreur lors de la création de la facture."
          );
        });
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm("Supprimer cette facture ?")) return;

    axios
      .delete(`${API_FACTURES}/${id}`, { headers })
      .then(() => fetchFactures())
      .catch((err) => console.error("Erreur suppression facture :", err));
  };

  // ---------------------- RENDER ----------------------

  return (
    <Box
      sx={{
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
              onClick={() => navigate("/dashboard")}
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
              Factures
            </Typography>
          </Box>

          {(user.role === "MEDECIN" || user.role === "SECRETAIRE") && (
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
              Ajouter une facture
            </Button>
          )}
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
            placeholder="Rechercher par Nom"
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
                gridTemplateColumns: "30% 25% 25% 20%",
                padding: "16px 20px",
                background: "#eef2ff",
                fontWeight: 700,
                borderBottom: "2px solid #dfe3f0",
              }}
            >
              <Box>Patient</Box>
              <Box>Date facture</Box>
              <Box>Montant</Box>
              <Box sx={{ textAlign: "center" }}>Actions</Box>
            </Box>

            {/* ROWS */}
            {filtered.map((row, index) => {
              const even = index % 2 === 0;
              const date = row.createdAt
                ? row.createdAt.replace("T", " ").substring(0, 16)
                : "-";

              return (
                <Box
                  key={row.id}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "30% 25% 25% 20%",
                    padding: "16px 20px",
                    background: even ? "#fafbff" : "white",
                    alignItems: "center",
                    borderBottom: "1px solid #e4e7f1",
                  }}
                >
                  <Box>
                    {row.patientNom} {row.patientPrenom}
                  </Box>

                  <Box>{date}</Box>

                  <Box sx={{ fontWeight: 600, color: "#ec1c24" }}>
                    {row.montant} DHs
                  </Box>

                  <Box
                    sx={{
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
                      onClick={() => generateFacturePdf(row)}
                      sx={{ color: "#3B82F6" }}
                    >
                      <DownloadIcon />
                    </IconButton>

                    <IconButton
                      onClick={() => handleDelete(row.id)}
                      sx={{ color: "#ef4444" }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* ------------------ MODAL AJOUT / EDIT ------------------ */}
      <Modal open={openForm} onClose={closeForm}>
        <Box
          component="form"
          onSubmit={handleSubmit}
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
            {editData ? "Modifier la facture" : "Ajouter une facture"}
          </Typography>

          <Grid container spacing={2}>
            {!editData && (
              <Grid item xs={12}>
                <TextField
                  label="Consultation"
                  select
                  fullWidth
                  required
                  value={form.consultationId}
                  onChange={(e) =>
                    setForm({ ...form, consultationId: e.target.value })
                  }
                >
                  {consultations.map((cons) => (
                    <MenuItem key={cons.id} value={cons.id}>
                      {cons.patientNom} {cons.patientPrenom} —{" "}
                      {cons.dateConsultation
                        ?.replace("T", " ")
                        .substring(0, 16)}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            )}

            <Grid item xs={12}>
              <TextField
                label="Montant (DH)"
                fullWidth
                required
                type="number"
                value={form.montant}
                onChange={(e) =>
                  setForm({ ...form, montant: e.target.value })
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Mode de paiement"
                select
                fullWidth
                required
                value={form.modePaiement}
                onChange={(e) =>
                  setForm({ ...form, modePaiement: e.target.value })
                }
              >
                <MenuItem value="ESPECES">Espèces</MenuItem>
                <MenuItem value="CARTE">Carte bancaire</MenuItem>
                <MenuItem value="CHEQUE">Chèque</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button onClick={closeForm} sx={{ mr: 2 }}>
              Annuler
            </Button>

            <Button
              type="submit"
              sx={{
                background: "#ec1c24",
                color: "white",
                px: 3,
                "&:hover": { background: "#c2151b" },
              }}
            >
              Enregistrer
            </Button>

            {editData && (
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                sx={{
                  ml: 2,
                  borderColor: "#3B82F6",
                  color: "#3B82F6",
                  "&:hover": {
                    background: "#EFF6FF",
                    borderColor: "#2563EB",
                  },
                }}
                onClick={() => generateFacturePdf(editData)}
              >
                Télécharger
              </Button>
            )}
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}