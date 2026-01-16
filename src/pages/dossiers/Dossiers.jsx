import { useState, useEffect } from "react";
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
  Divider,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import FolderIcon from "@mui/icons-material/Folder";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";

import bgImage from "../../assets/image1.png";

const API_DOSSIERS = "http://localhost:8080/api/dossiers";
const API_PATIENTS = "http://localhost:8080/api/patients";

export default function DossiersMedicaux() {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const token = localStorage.getItem("token");

  if (!user) return <div style={{ padding: 30 }}>Utilisateur non connecté</div>;

  const [patients, setPatients] = useState([]);
  const [searchCin, setSearchCin] = useState("");
  const [searchNom, setSearchNom] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [editData, setEditData] = useState(null);
  const [selectedDossier, setSelectedDossier] = useState(null);

  const [form, setForm] = useState({
    patientId: "",
    antMedicaux: "",
    antChirurg: "",
    allergies: "",
    traitement: "",
    habitudes: "",
    documentsMedicaux: [],
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);

  // ===================== LOAD PATIENTS =====================
  const loadPatients = async () => {
    try {
      const res = await axios.get(`${API_PATIENTS}/cabinet/${user.cabinetId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Charger le dossier pour chaque patient
      const patientsWithDossier = await Promise.all(
        res.data.map(async (p) => {
          try {
            const dossierRes = await axios.get(API_DOSSIERS, {
              params: { patientId: p.id, cabinetId: user.cabinetId },
              headers: { Authorization: `Bearer ${token}` },
            });
            return { ...p, dossier: dossierRes.data };
          } catch (err) {
            return { ...p, dossier: null };
          }
        })
      );
      
      setPatients(patientsWithDossier);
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

  // ===================== OPEN FORMS =====================
  const openAdd = (patient) => {
    setEditData(null);
    setForm({
      patientId: patient.id,
      antMedicaux: "",
      antChirurg: "",
      allergies: "",
      traitement: "",
      habitudes: "",
      documentsMedicaux: [],
    });
    setUploadedFiles([]);
    setOpenForm(true);
  };

  const openEdit = (patient) => {
    const dossier = patient.dossier;
    setEditData(dossier);
    setForm({
      patientId: patient.id,
      antMedicaux: dossier.antMedicaux || "",
      antChirurg: dossier.antChirurg || "",
      allergies: dossier.allergies || "",
      traitement: dossier.traitement || "",
      habitudes: dossier.habitudes || "",
      documentsMedicaux: dossier.documentsMedicaux || [],
    });
    setUploadedFiles([]);
    setOpenForm(true);
  };

  const viewDossier = (patient) => {
    setSelectedDossier(patient.dossier);
    setOpenView(true);
  };

  const closeForm = () => {
    setOpenForm(false);
    setEditData(null);
    setUploadedFiles([]);
  };

  const closeView = () => {
    setOpenView(false);
    setSelectedDossier(null);
  };

  // ===================== FILE UPLOAD =====================
  const handleFileUpload = async (event) => {
    const files = Array.from(event.target.files);
    
    const newFiles = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      file: file
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    const urls = newFiles.map(f => f.url);
    setForm(prev => ({
      ...prev,
      documentsMedicaux: [...prev.documentsMedicaux, ...urls]
    }));
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setForm(prev => ({
      ...prev,
      documentsMedicaux: prev.documentsMedicaux.filter((_, i) => i !== index)
    }));
  };

  // ===================== SAVE =====================
  const saveDossier = async () => {
    try {
      if (editData) {
        await axios.put(`${API_DOSSIERS}/${editData.id}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(API_DOSSIERS, form, {
          params: { patientId: form.patientId, cabinetId: user.cabinetId },
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      loadPatients();
      closeForm();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de l'enregistrement");
    }
  };

  // ===================== DELETE =====================
  const deleteDossier = async (dossierId) => {
    if (!window.confirm("Supprimer ce dossier médical ?")) return;

    try {
      await axios.delete(`${API_DOSSIERS}/${dossierId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadPatients();
    } catch (err) {
      alert("Impossible de supprimer ce dossier.");
    }
  };

  // ===================== UI =====================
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
              Dossiers Médicaux
            </Typography>
          </Box>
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
                gridTemplateColumns: "12% 18% 18% 12% 20% 20%",
                padding: "16px",
                fontWeight: 700,
                background: "#eef2ff",
                borderBottom: "2px solid #dfe3f0",
              }}
            >
              <Box>CIN</Box>
              <Box>Nom</Box>
              <Box>Prénom</Box>
              <Box>Statut</Box>
              <Box>Date Création</Box>
              <Box>Actions</Box>
            </Box>

            {/* ROWS */}
            {filteredPatients.map((p, idx) => {
              const hasDossier = !!p.dossier;

              return (
                <Box
                  key={idx}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "12% 18% 18% 12% 20% 20%",
                    padding: "16px",
                    background: idx % 2 === 0 ? "#fafbff" : "white",
                    alignItems: "center",
                    borderBottom: "1px solid #e4e7f1",
                  }}
                >
                  <Box>{p.cin}</Box>
                  <Box>{p.nom}</Box>
                  <Box>{p.prenom}</Box>

                  {/* Statut Chip */}
                  <Chip
                    icon={<FolderIcon />}
                    label={hasDossier ? "Existe" : "Aucun"}
                    sx={{
                      backgroundColor: hasDossier ? "#DCFCE7" : "#FEE2E2",
                      color: hasDossier ? "#166534" : "#991B1B",
                      fontWeight: 600,
                      borderRadius: "999px",
                      px: 1.5,
                    }}
                  />

                  <Box>
                    {hasDossier
                      ? new Date(p.dossier.dateCreation).toLocaleDateString("fr-FR")
                      : "-"}
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    {hasDossier ? (
                      <>
                        <IconButton
                          color="info"
                          onClick={() => viewDossier(p)}
                          title="Consulter"
                        >
                          <VisibilityIcon />
                        </IconButton>

                        <IconButton
                          color="primary"
                          onClick={() => openEdit(p)}
                          title="Modifier"
                        >
                          <EditIcon />
                        </IconButton>

                        <IconButton
                          sx={{ color: "red" }}
                          onClick={() => deleteDossier(p.dossier.id)}
                          title="Supprimer"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </>
                    ) : (
                      <Button
                        startIcon={<AddIcon />}
                        size="small"
                        onClick={() => openAdd(p)}
                        sx={{
                          background: "#ec1c24",
                          color: "white",
                          borderRadius: "8px",
                          px: 2,
                          fontWeight: 600,
                          textTransform: "none",
                          "&:hover": { background: "#c2151b" },
                        }}
                      >
                        Créer Dossier
                      </Button>
                    )}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* ===================== MODAL FORM (CREATE/EDIT) ===================== */}
      <Modal open={openForm} onClose={closeForm}>
        <Box
          sx={{
            background: "white",
            width: 700,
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
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
            {editData ? "Modifier le dossier médical" : "Créer un dossier médical"}
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Antécédents médicaux"
                fullWidth
                multiline
                rows={3}
                value={form.antMedicaux}
                onChange={(e) => setForm({ ...form, antMedicaux: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Antécédents chirurgicaux"
                fullWidth
                multiline
                rows={3}
                value={form.antChirurg}
                onChange={(e) => setForm({ ...form, antChirurg: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Allergies"
                fullWidth
                multiline
                rows={2}
                value={form.allergies}
                onChange={(e) => setForm({ ...form, allergies: e.target.value })}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Traitement en cours"
                fullWidth
                multiline
                rows={3}
                value={form.traitement}
                onChange={(e) => setForm({ ...form, traitement: e.target.value })}
                helperText="Ex: Paracétamol 500mg 3x/jour, Doliprane le soir"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Habitudes de vie"
                fullWidth
                multiline
                rows={2}
                value={form.habitudes}
                onChange={(e) => setForm({ ...form, habitudes: e.target.value })}
                helperText="Ex: Tabac, Alcool, Sport, etc."
              />
            </Grid>

            <Grid item xs={12}>
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                  Documents médicaux
                </Typography>
                
                <Button
                  component="label"
                  variant="outlined"
                  startIcon={<CloudUploadIcon />}
                  sx={{
                    borderColor: "#ec1c24",
                    color: "#ec1c24",
                    "&:hover": {
                      borderColor: "#c2151b",
                      backgroundColor: "rgba(236, 28, 36, 0.04)",
                    },
                  }}
                >
                  Importer des fichiers
                  <input
                    type="file"
                    hidden
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={handleFileUpload}
                  />
                </Button>

                {uploadedFiles.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    {uploadedFiles.map((file, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          p: 1.5,
                          mb: 1,
                          backgroundColor: "#F3F4F6",
                          borderRadius: "8px",
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          📎 {file.name}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => removeFile(idx)}
                          sx={{ color: "#ef4444" }}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button onClick={closeForm} sx={{ mr: 2 }}>
              Annuler
            </Button>

            <Button
              onClick={saveDossier}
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

      {/* ===================== MODAL VIEW (CONSULTATION) ===================== */}
      <Modal open={openView} onClose={closeView}>
        <Box
          sx={{
            background: "white",
            width: 700,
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
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 700, color: "#0a1d44" }}>
            📋 Dossier Médical
          </Typography>

          {selectedDossier && (
            <>
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Date de création
                </Typography>
                <Typography variant="body1" fontWeight={600}>
                  {new Date(selectedDossier.dateCreation).toLocaleString("fr-FR")}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  🏥 Antécédents médicaux
                </Typography>
                <Typography variant="body1">
                  {selectedDossier.antMedicaux || "Aucun"}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  ✂️ Antécédents chirurgicaux
                </Typography>
                <Typography variant="body1">
                  {selectedDossier.antChirurg || "Aucun"}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  ⚠️ Allergies
                </Typography>
                <Typography variant="body1">
                  {selectedDossier.allergies || "Aucune"}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  💊 Traitement en cours
                </Typography>
                <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                  {selectedDossier.traitement || "Aucun"}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  🚶 Habitudes de vie
                </Typography>
                <Typography variant="body1">
                  {selectedDossier.habitudes || "Non renseigné"}
                </Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  📎 Documents médicaux
                </Typography>
                {selectedDossier.documentsMedicaux?.length > 0 ? (
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 1 }}>
                    {selectedDossier.documentsMedicaux.map((doc, idx) => (
                      <a
                        key={idx}
                        href={doc}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "#2563EB",
                          textDecoration: "none",
                          fontWeight: 500,
                        }}
                      >
                        📄 Document {idx + 1}
                      </a>
                    ))}
                  </Box>
                ) : (
                  <Typography variant="body1">Aucun document</Typography>
                )}
              </Box>
            </>
          )}

          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button
              onClick={closeView}
              sx={{
                background: "#ec1c24",
                color: "white",
                px: 3,
                "&:hover": { background: "#c2151b" },
              }}
            >
              Fermer
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}