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
  InputAdornment
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";

import bgImage from "../../assets/image1.png";

// ------------------ SAMPLE DATA ------------------
const createConsultation = (cin, nom, date, diagnostic, medecin) => {
  return { cin, nom, date, diagnostic, medecin };
};

const sampleConsultations = [
  createConsultation("EE123456", "Amine Hassan", "2025-01-12", "Grippe", "Dr. Karim"),
  createConsultation("HH789456", "Sara Ben Ali", "2025-02-02", "Allergie", "Dr. Leila"),
  createConsultation("AA456789", "Youssef Karim", "2025-02-10", "Douleurs", "Dr. Omar"),
];

// -------- PDF GENERATION --------
const downloadPDF = (consultation) => {
  const content = `
  --------- CONSULTATION MEDICALE ---------
  CIN : ${consultation.cin}
  Patient : ${consultation.nom}
  Date : ${consultation.date}
  Diagnostic : ${consultation.diagnostic}
  Médecin : ${consultation.medecin}
  ------------------------------------------
  `;

  const blob = new Blob([content], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `consultation_${consultation.cin}.pdf`;
  a.click();

  URL.revokeObjectURL(url);
};

export default function Consultations() {
  const [consultations, setConsultations] = useState(sampleConsultations);

  const [searchCin, setSearchCin] = useState("");
  const [searchNom, setSearchNom] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const filtered = consultations.filter(
    (c) =>
      c.cin.toLowerCase().includes(searchCin.toLowerCase()) &&
      c.nom.toLowerCase().includes(searchNom.toLowerCase())
  );

  // Open / Close modale
  const openAdd = () => { setEditData(null); setOpenForm(true); };
  const openEdit = (row) => { setEditData(row); setOpenForm(true); };
  const closeForm = () => setOpenForm(false);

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

      {/* --------- DIV CENTRAL --------- */}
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

        {/* ----------- TOP BAR ----------- */}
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
              href="/dashboard"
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
              Consultations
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
            Ajouter une consultation
          </Button>
        </Box>

        {/* ----------- SEARCH BAR ----------- */}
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
              sx: { borderRadius: "10px", background: "#F9FAFB", "& fieldset": { border: "none" } },
            }}
          />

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
              sx: { borderRadius: "10px", background: "#F9FAFB", "& fieldset": { border: "none" } },
            }}
          />
        </Paper>

        {/* ----------- TABLE ----------- */}
        <Paper
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            border: "1px solid #E0E7FF",
            background: "linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 100%)",
          }}
        >

          {/* TABLE HEADER */}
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
            <Box sx={{ width: "18%" }}>CIN</Box>
            <Box sx={{ width: "22%" }}>Patient</Box>
            <Box sx={{ width: "18%" }}>Date</Box>
            <Box sx={{ width: "26%" }}>Diagnostic</Box>
            <Box sx={{ width: "14%" }}>Médecin</Box>
            <Box sx={{ width: "12%", textAlign: "center" }}>Actions</Box>
          </Box>

          {/* TABLE ROWS */}
          {filtered.map((row, index) => {
            const even = index % 2 === 0;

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
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  },
                  borderBottom: "1px solid #E5E7EB",
                  alignItems: "center",
                  fontSize: 15,
                }}
              >
                <Box sx={{ width: "18%", fontWeight: 600 }}>{row.cin}</Box>
                <Box sx={{ width: "22%" }}>{row.nom}</Box>
                <Box sx={{ width: "18%" }}>{row.date}</Box>
                <Box sx={{ width: "26%" }}>{row.diagnostic}</Box>
                <Box sx={{ width: "14%" }}>{row.medecin}</Box>

                {/* ACTIONS */}
                <Box sx={{ width: "12%", display: "flex", justifyContent: "center", gap: 1 }}>
                  <IconButton
                    onClick={() => openEdit(row)}
                    sx={{ color: "#10B981", "&:hover": { background: "#D1FAE5" } }}
                  >
                    <EditIcon sx={{ fontSize: 20 }} />
                  </IconButton>

                  <IconButton
                    onClick={() => downloadPDF(row)}
                    sx={{ color: "#3B82F6", "&:hover": { background: "#DBEAFE" } }}
                  >
                    <DownloadIcon sx={{ fontSize: 20 }} />
                  </IconButton>

                  <IconButton
                    sx={{ color: "#F59E0B", "&:hover": { background: "#FEF3C7" } }}
                  >
                    <DeleteIcon sx={{ fontSize: 20 }} />
                  </IconButton>
                </Box>
              </Box>
            );
          })}

        </Paper>

        {/* ----------- MODAL ADD / EDIT ----------- */}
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
              {editData ? "Modifier la consultation" : "Ajouter une consultation"}
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="CIN" fullWidth defaultValue={editData?.cin} />
              </Grid>

              <Grid item xs={6}>
                <TextField label="Patient" fullWidth defaultValue={editData?.nom} />
              </Grid>

              <Grid item xs={12}>
                <TextField type="date" fullWidth label="Date" defaultValue={editData?.date} />
              </Grid>

              <Grid item xs={12}>
                <TextField label="Diagnostic" fullWidth defaultValue={editData?.diagnostic} />
              </Grid>

              <Grid item xs={12}>
                <TextField label="Médecin" fullWidth defaultValue={editData?.medecin} />
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, textAlign: "right" }}>
              <Button onClick={closeForm} sx={{ mr: 2, color: "#6B7280" }}>
                Annuler
              </Button>

              <Button
                sx={{
                  background: "#EF4444",
                  color: "white",
                  px: 3,
                  "&:hover": { background: "#DC2626" },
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
                    "&:hover": { background: "#EFF6FF", borderColor: "#2563EB" },
                  }}
                  onClick={() => downloadPDF(editData)}
                >
                  Télécharger
                </Button>
              )}
            </Box>
          </Box>
        </Modal>

      </Box>
    </Box>
  );
}
