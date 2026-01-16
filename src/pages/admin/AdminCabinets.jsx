import { useState, useEffect } from "react";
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

import {
  getCabinets,
  addCabinet,
  updateCabinet,
  deleteCabinet,
  toggleCabinetActivation
} from "../../services/cabinetService";

import bgImage from "../../assets/image1.png";

export default function AdminCabinets() {
  const [cabinets, setCabinets] = useState([]);
  const [searchName, setSearchName] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  // ----------- LOGO UPLOAD --------------
  const [logoPreview, setLogoPreview] = useState(null);
  const [logoBase64, setLogoBase64] = useState("");

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
    });

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const base64 = await toBase64(file);
    setLogoBase64(base64);
    setLogoPreview(base64);
  };

  // Charger cabinets
  useEffect(() => {
    fetchCabinets();
  }, []);

  const fetchCabinets = async () => {
    try {
      const response = await getCabinets();
      setCabinets(response.data);
    } catch (error) {
      console.error("Erreur chargement cabinets :", error);
    }
  };

  // AJOUT / MODIF
  const handleSubmitCabinet = async (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const data = {
      nom: form.get("nom"),
      specialite: form.get("specialite"),
      adresse: form.get("adresse"),
      tel: form.get("telephone"),
      logoUrl: logoBase64 || editData?.logoUrl || "",
      activation: editData ? editData.activation : true
    };

    try {
      if (editData) {
        await updateCabinet(editData.id, data);
      } else {
        await addCabinet(data);
      }

      fetchCabinets();
      setOpenForm(false);

    } catch (err) {
      console.error("Erreur Ajouter/Modifier cabinet", err);
    }
  };

  // ACTIVATION
  const handleActivation = async (cab) => {
    try {
      await toggleCabinetActivation(cab.id, !cab.activation);
      fetchCabinets();
    } catch (error) {
      console.error("Erreur activation cabinet", error);
    }
  };

  // SUPPRESSION
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce cabinet ?")) return;

    try {
      await deleteCabinet(id);
      fetchCabinets();
    } catch (error) {
      console.error("Erreur suppression cabinet", error);
    }
  };

  const filtered = cabinets.filter((c) =>
    c.nom.toLowerCase().includes(searchName.toLowerCase())
  );

  const openAdd = () => {
    setEditData(null);
    setLogoPreview(null);
    setLogoBase64("");
    setOpenForm(true);
  };

  const openEdit = (row) => {
    setEditData(row);
    setLogoPreview(row.logoUrl || null);
    setLogoBase64(row.logoUrl || "");
    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);

  // ------------------------- RENDER ------------------------------
  return (
    <Box
      sx={{
        padding: "20px 40px",
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1100px",
          background: "rgba(255,255,255,0.92)",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
        }}
      >
        {/* ----- HEADER ----- */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton href="/admin/dashboard">
              <ArrowBackIcon />
            </IconButton>

            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Cabinets
            </Typography>
          </Box>

          <Button
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{ background: "#EF4444", color: "white" }}
          >
            Ajouter un cabinet
          </Button>
        </Box>

        {/* ----- SEARCH ----- */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <TextField
            placeholder="Rechercher par nom de cabinet"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Paper>

        {/* ----- TABLE ----- */}
        <Paper sx={{ borderRadius: 3, overflow: "hidden" }}>
          
          <Box
            sx={{
              display: "flex",
              padding: "18px 22px",
              background: "#EEF2FF",
              fontWeight: 700,
              borderBottom: "2px solid #C7D2FE",
            }}
          >
            <Box sx={{ width: "12%" }}>Logo</Box>
            <Box sx={{ width: "18%" }}>Nom</Box>
            <Box sx={{ width: "20%" }}>Spécialité</Box>
            <Box sx={{ width: "26%" }}>Adresse</Box>
            <Box sx={{ width: "14%" }}>Téléphone</Box>
            <Box sx={{ width: "10%" }}>Actions</Box>
          </Box>

          {filtered.map((row) => (
            <Box
              key={row.id}
              sx={{
                display: "flex",
                padding: "18px 22px",
                borderBottom: "1px solid #eee",
                alignItems: "center",
              }}
            >
              
              {/* LOGO */}
              <Box sx={{ width: "12%" }}>
                {row.logoUrl ? (
                  <img
                    src={row.logoUrl}
                    alt="logo"
                    style={{ width: 50, height: 50, objectFit: "contain" }}
                  />
                ) : (
                  "-"
                )}
              </Box>

              <Box sx={{ width: "18%" }}>{row.nom}</Box>
              <Box sx={{ width: "20%" }}>{row.specialite}</Box>
              <Box sx={{ width: "26%" }}>{row.adresse}</Box>
              <Box sx={{ width: "14%" }}>{row.tel}</Box>

              <Box sx={{ width: "10%", display: "flex", gap: 1 }}>
                <IconButton onClick={() => openEdit(row)}>
                  <EditIcon />
                </IconButton>

                <IconButton onClick={() => handleDelete(row.id)}>
                  <DeleteIcon />
                </IconButton>
              </Box>

            </Box>
          ))}
        </Paper>

        {/* ----- MODAL ADD/EDIT ----- */}
        <Modal open={openForm} onClose={closeForm}>
          <Box
            component="form"
            onSubmit={handleSubmitCabinet}
            sx={{
              background: "white",
              width: 500,
              p: 4,
              borderRadius: 3,
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2 }}>
              {editData ? "Modifier le cabinet" : "Ajouter un cabinet"}
            </Typography>

            <Grid container spacing={2}>

              <Grid item xs={12}>
                <TextField
                  name="nom"
                  label="Nom du cabinet"
                  fullWidth
                  defaultValue={editData?.nom}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  name="specialite"
                  label="Spécialité"
                  fullWidth
                  defaultValue={editData?.specialite}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  name="adresse"
                  label="Adresse"
                  fullWidth
                  defaultValue={editData?.adresse}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  name="telephone"
                  label="Téléphone"
                  fullWidth
                  defaultValue={editData?.tel}
                />
              </Grid>

              {/* LOGO UPLOAD */}
              <Grid item xs={12}>
                <Typography sx={{ fontWeight: 600, mb: 1 }}>
                  Logo du cabinet :
                </Typography>

                <Button component="label" variant="contained">
                  Importer un logo
                  <input type="file" accept="image/*" hidden onChange={handleLogoUpload} />
                </Button>

                {logoPreview && (
                  <Box sx={{ mt: 2 }}>
                    <img
                      src={logoPreview}
                      style={{ width: 120, objectFit: "contain" }}
                      alt="logo-preview"
                    />
                  </Box>
                )}
              </Grid>

            </Grid>

            <Box sx={{ mt: 4, textAlign: "right" }}>
              <Button onClick={closeForm} sx={{ mr: 2 }}>
                Annuler
              </Button>

              <Button variant="contained" type="submit">
                Enregistrer
              </Button>
            </Box>

          </Box>
        </Modal>

      </Box>
    </Box>
  );
}
