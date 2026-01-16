import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  Modal,
  MenuItem,
  Grid,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";

import bgImage from "../../assets/image1.png";
import { useNavigate } from "react-router-dom";
import { generateConsultationPdf } from "../../utils/pdfUtils";

const API_CONSULT = "http://localhost:8080/api/consultations";
const API_PATIENTS = "http://localhost:8080/api/patients";

export default function Consultations() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const token = localStorage.getItem("token");

  if (!user) return <div style={{ padding: 30 }}>Utilisateur non connecté</div>;

  const [consultations, setConsultations] = useState([]);
  const [patients, setPatients] = useState([]);
  const [searchCin, setSearchCin] = useState("");
  const [searchNom, setSearchNom] = useState("");
  const [openForm, setOpenForm] = useState(false);

  const [form, setForm] = useState({
    type: "",
    patientId: "",
    examenClinique: "",
    examenSupplementaire: "",
    diagnostic: "",
    traitement: [],
    observations: "",
    medecinSignatureUrl: user.signatureUrl || ""
  });

  useEffect(() => {
    axios
      .get(`${API_CONSULT}/cabinet/${user.cabinetId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setConsultations(res.data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    axios
      .get(`${API_PATIENTS}/cabinet/${user.cabinetId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setPatients(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = () => {
    const payload = {
      ...form,
      medecinId: user.userId,
      cabinetId: user.cabinetId,
      medecinSignatureUrl: user.signatureUrl
    };

    axios
      .post(API_CONSULT, payload, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        const created = res.data;
        setConsultations((prev) => [...prev, created]);
        generateConsultationPdf(created);
        setOpenForm(false);
      })
      .catch((err) => console.error(err));
  };

  const filtered = consultations.filter((c) => {
    const cinMatch = (c.patientCin || "").toLowerCase().includes(searchCin.toLowerCase());
    const nomMatch = (c.patientNom || "").toLowerCase().includes(searchNom.toLowerCase());
    return cinMatch && nomMatch;
  });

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
              Consultations
            </Typography>
          </Box>

          {user.role === "MEDECIN" && (
            <Button
              startIcon={<AddIcon />}
              onClick={() => setOpenForm(true)}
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
              Nouvelle Consultation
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
                gridTemplateColumns: "12% 20% 18% 38% 12%",
                padding: "16px",
                fontWeight: 700,
                background: "#eef2ff",
                borderBottom: "2px solid #dfe3f0",
              }}
            >
              <Box>CIN</Box>
              <Box>Patient</Box>
              <Box>Date</Box>
              <Box>Diagnostic</Box>
              <Box>Actions</Box>
            </Box>

            {/* ROWS */}
            {filtered.map((c, idx) => (
              <Box
                key={c.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "12% 20% 18% 38% 12%",
                  padding: "16px",
                  background: idx % 2 === 0 ? "#fafbff" : "white",
                  alignItems: "center",
                  borderBottom: "1px solid #e4e7f1",
                }}
              >
                <Box>{c.patientCin}</Box>

                <Box>
                  {c.patientNom} {c.patientPrenom}
                </Box>

                <Box>
                  {c.dateConsultation?.replace("T", " ").substring(0, 16)}
                </Box>

                <Box>
                  {c.diagnostic?.length > 45
                    ? c.diagnostic.substring(0, 45) + "..."
                    : c.diagnostic}
                </Box>

                <Box>
                  <IconButton
                    onClick={() => generateConsultationPdf(c)}
                    sx={{ color: "#2563EB" }}
                  >
                    <DownloadIcon />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* MODAL NOUVELLE CONSULTATION */}
      <Modal open={openForm} onClose={() => setOpenForm(false)}>
        <Box
          sx={{
            background: "white",
            width: 600,
            maxHeight: "90vh",
            overflowY: "auto",
            p: 4,
            borderRadius: 4,
            boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
            Nouvelle Consultation
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label="Type"
                select
                fullWidth
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <MenuItem value="NORMALE">Normale</MenuItem>
                <MenuItem value="CONTROLE">Contrôle</MenuItem>
                <MenuItem value="URGENCE">Urgence</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={6}>
              <TextField
                label="Patient"
                select
                fullWidth
                value={form.patientId}
                onChange={(e) => setForm({ ...form, patientId: e.target.value })}
              >
                {patients.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.nom} {p.prenom} — {p.cin}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Examen clinique"
                fullWidth
                multiline
                rows={3}
                value={form.examenClinique}
                onChange={(e) => setForm({ ...form, examenClinique: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Examens supplémentaires"
                fullWidth
                multiline
                rows={3}
                value={form.examenSupplementaire}
                onChange={(e) => setForm({ ...form, examenSupplementaire: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Diagnostic"
                fullWidth
                multiline
                rows={3}
                value={form.diagnostic}
                onChange={(e) => setForm({ ...form, diagnostic: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Traitement (séparé par virgules)"
                fullWidth
                value={form.traitement.join(", ")}
                onChange={(e) =>
                  setForm({
                    ...form,
                    traitement: e.target.value.split(",").map((t) => t.trim())
                  })
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Observations"
                fullWidth
                multiline
                rows={3}
                value={form.observations}
                onChange={(e) => setForm({ ...form, observations: e.target.value })}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button onClick={() => setOpenForm(false)} sx={{ mr: 2 }}>
              Annuler
            </Button>

            <Button
              onClick={handleSubmit}
              sx={{
                background: "#ec1c24",
                color: "white",
                px: 3,
                "&:hover": { background: "#c2151b" },
              }}
            >
              Enregistrer & PDF
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}