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
  Chip,
  InputAdornment,
  MenuItem,
  Menu,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

import bgImage from "../../assets/image1.png";

const API_BASE = "http://localhost:8080";
const API_RDV = `${API_BASE}/api/rdv`;
const API_PATIENTS = `${API_BASE}/api/patients`;

const STATUT_LABELS = {
  EN_ATTENTE: "En attente",
  CONFIRME: "Confirmé",
  ANNULE: "Annulé",
  TERMINE: "Terminé",
};

const STATUT_COLORS = {
  EN_ATTENTE: { bg: "#FEF9C3", color: "#854D0E" },
  CONFIRME: { bg: "#DCFCE7", color: "#166534" },
  ANNULE: { bg: "#FEE2E2", color: "#991B1B" },
  TERMINE: { bg: "#DBEAFE", color: "#1D4ED8" },
};

const MOTIF_COLORS = {
  CONSULTATION: { bg: "#E5EDFF", color: "#1D4ED8" },
  CONTROLE: { bg: "#FEF3C7", color: "#92400E" },
};

export default function Rdv() {
  const token = localStorage.getItem("token");

  const axiosInstance = axios.create({
    headers: { Authorization: token ? `Bearer ${token}` : undefined },
  });

  const [rdvs, setRdvs] = useState([]);
  const [patients, setPatients] = useState([]);

  const [searchNom, setSearchNom] = useState("");
  const [searchDate, setSearchDate] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const [form, setForm] = useState({
    patientId: "",
    dateRdv: "",
    heureRdv: "",
    motif: "",
    notes: "",
  });

  const [statusAnchor, setStatusAnchor] = useState(null);

  // ---------------- LOAD DATA ----------------
  const loadPatients = async () => {
    try {
      const res = await axiosInstance.get(API_PATIENTS);
      setPatients(res.data || []);
    } catch {
      alert("Erreur chargement patients");
    }
  };

  const loadRdvs = async () => {
    try {
      const res = await axiosInstance.get(API_RDV);
      setRdvs(res.data || []);
    } catch {
      alert("Erreur chargement RDV");
    }
  };

  useEffect(() => {
    loadPatients();
    loadRdvs();
  }, []);

  // ---------------- FILTER ----------------
  const filteredRdvs = rdvs.filter((r) => {
    const name = `${r.patientNom || ""} ${r.patientPrenom || ""}`
      .toLowerCase()
      .trim();

    const matchNom = name.includes(searchNom.toLowerCase());
    const matchDate = !searchDate || r.dateRdv === searchDate;

    return matchNom && matchDate;
  });

  // ---------------- FORM ----------------
  const openAdd = () => {
    setEditData(null);
    setForm({
      patientId: "",
      dateRdv: "",
      heureRdv: "",
      motif: "",
      notes: "",
    });
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditData(row);
    setForm({
      patientId: row.patientId,
      dateRdv: row.dateRdv,
      heureRdv: row.heureRdv,
      motif: row.motif,
      notes: row.notes,
    });
    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);

  const saveRdv = async () => {
    if (!form.patientId || !form.dateRdv || !form.heureRdv || !form.motif) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    const payload = {
      patientId: form.patientId,
      dateRdv: form.dateRdv,
      heureRdv: form.heureRdv,
      motif: form.motif,
      notes: form.notes || "",
    };

    try {
      if (editData) {
        await axiosInstance.put(`${API_RDV}/${editData.id}`, payload);
      } else {
        await axiosInstance.post(API_RDV, payload);
      }
      await loadRdvs();
      closeForm();
    } catch {
      alert("Erreur lors de l'enregistrement.");
    }
  };

  // ---------------- DELETE ----------------
  const deleteRdv = async (id) => {
    if (!window.confirm("Supprimer ce rendez-vous ?")) return;

    try {
      await axiosInstance.delete(`${API_RDV}/${id}`);
      loadRdvs();
    } catch {
      alert("Erreur suppression RDV");
    }
  };

  // ---------------- CHANGE STATUS ----------------
  const handleStatutChange = async (id, newStatut) => {
    try {
      await axiosInstance.put(
        `${API_RDV}/${id}/statut`,
        {},
        { params: { statut: newStatut } }
      );

      setRdvs((prev) =>
        prev.map((r) => (r.id === id ? { ...r, statut: newStatut } : r))
      );
    } catch {
      alert("Erreur changement statut");
    }
  };

  // ---------------- UI ----------------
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
              Rendez-vous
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
            Ajouter un RDV
          </Button>
        </Box>

        {/* SEARCH */}
        <Box sx={{ p: 3, display: "flex", gap: 3 }}>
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

          <TextField
            fullWidth
            type="date"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarMonthIcon />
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
                gridTemplateColumns: "26% 14% 12% 13% 15% 12% 8%",
                padding: "16px 20px",
                background: "#EEF2FF",
                fontWeight: 700,
                borderBottom: "2px solid #dfe3f0",
              }}
            >
              <Box>Patient</Box>
              <Box>Date</Box>
              <Box>Heure</Box>
              <Box>Motif</Box>
              <Box>Statut</Box>
              <Box>Notes</Box>
              <Box sx={{ textAlign: "center" }}>Actions</Box>
            </Box>

            {/* ROWS */}
            {filteredRdvs.map((r, idx) => {
              const even = idx % 2 === 0;
              const motifStyle = MOTIF_COLORS[r.motif] || {};
              const statutStyle = STATUT_COLORS[r.statut] || {};

              return (
                <Box
                  key={r.id}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "26% 14% 12% 13% 15% 12% 8%",
                    padding: "14px 20px",
                    background: even ? "#FAFBFF" : "#FFFFFF",
                    borderBottom: "1px solid #E5E7EB",
                    alignItems: "center",
                  }}
                >
                  {/* PATIENT */}
                  <Box sx={{ fontWeight: 600 }}>
                    {r.patientNom} {r.patientPrenom}
                  </Box>

                  {/* DATE */}
                  <Box>{r.dateRdv}</Box>

                  {/* HEURE */}
                  <Box>{r.heureRdv}</Box>

                  {/* MOTIF */}
                  <Box sx={{ ml: -3 }}>
                    <Chip
                      label={r.motif}
                      sx={{
                        background: motifStyle.bg,
                        color: motifStyle.color,
                        fontWeight: 700,
                        borderRadius: "999px",
                        px: 2,
                      }}
                    />
                  </Box>

                  {/* STATUT — CLIQUABLE */}
                  <Chip
                    label={STATUT_LABELS[r.statut]}
                    onClick={(e) =>
                      setStatusAnchor({ anchor: e.currentTarget, rdvId: r.id })
                    }
                    sx={{
                      backgroundColor: statutStyle.bg,
                      color: statutStyle.color,
                      fontWeight: 700,
                      borderRadius: "999px",
                      px: 2,
                      py: 1,
                      cursor: "pointer",
                      "&:hover": { opacity: 0.85 },
                    }}
                  />

                  {/* NOTES */}
                  <Box
                    sx={{
                      maxWidth: 180,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {r.notes || "—"}
                  </Box>

                  {/* ACTIONS */}
                  <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                    <IconButton onClick={() => openEdit(r)}>
                      <EditIcon sx={{ color: "#10B981" }} />
                    </IconButton>
                    <IconButton onClick={() => deleteRdv(r.id)}>
                      <DeleteIcon sx={{ color: "#EF4444" }} />
                    </IconButton>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* -------- STATUT MENU -------- */}
        <Menu
          anchorEl={statusAnchor?.anchor}
          open={Boolean(statusAnchor)}
          onClose={() => setStatusAnchor(null)}
        >
          {Object.keys(STATUT_LABELS).map((st) => (
            <MenuItem
              key={st}
              onClick={() => {
                handleStatutChange(statusAnchor.rdvId, st);
                setStatusAnchor(null);
              }}
            >
              {STATUT_LABELS[st]}
            </MenuItem>
          ))}
        </Menu>

        {/* -------- MODAL FORM -------- */}
        <Modal open={openForm} onClose={closeForm}>
          <Box
            sx={{
              background: "white",
              width: 520,
              p: 4,
              borderRadius: 4,
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
              {editData ? "Modifier le rendez-vous" : "Ajouter un rendez-vous"}
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  select
                  fullWidth
                  label="Patient"
                  value={form.patientId}
                  onChange={(e) =>
                    setForm({ ...form, patientId: e.target.value })
                  }
                >
                  {patients.map((p) => (
                    <MenuItem key={p.id} value={p.id}>
                      {p.nom} {p.prenom} — {p.cin}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={form.dateRdv}
                  onChange={(e) =>
                    setForm({ ...form, dateRdv: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Heure"
                  type="time"
                  InputLabelProps={{ shrink: true }}
                  value={form.heureRdv}
                  onChange={(e) =>
                    setForm({ ...form, heureRdv: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  select
                  fullWidth
                  label="Motif"
                  value={form.motif}
                  onChange={(e) =>
                    setForm({ ...form, motif: e.target.value })
                  }
                >
                  <MenuItem value="CONSULTATION">Consultation</MenuItem>
                  <MenuItem value="CONTROLE">Contrôle</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  multiline
                  rows={3}
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: "right" }}>
              <Button onClick={closeForm} sx={{ mr: 2 }}>
                Annuler
              </Button>

              <Button
                onClick={saveRdv}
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
      </Box>
    </Box>
  );
}