// src/pages/admin/AdminUsers.jsx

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
  Chip,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LinkOffIcon from "@mui/icons-material/LinkOff";
import SearchIcon from "@mui/icons-material/Search";

import {
  fetchUsers,
  deleteUser,
  createMedecin,
  createSecretaire,
  updateUser,
  detachUserCabinet,
} from "../../services/userService";

import { getCabinets } from "../../services/cabinetService";

import bgImage from "../../assets/image1.png";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [cabinets, setCabinets] = useState([]);
  const [search, setSearch] = useState("");

  const [openForm, setOpenForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [role, setRole] = useState("");

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    login: "",
    pwd: "",
    numTel: "",
    cabinetId: "",
    signatureUrl: "",
  });

  // Preview signature
  const [signaturePreview, setSignaturePreview] = useState(null);

  // Convert File -> base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (err) => reject(err);
    });

  const handleSignatureUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const base64Img = await toBase64(file);

    setSignaturePreview(base64Img);
    setFormData((prev) => ({ ...prev, signatureUrl: base64Img }));
  };

  // Chargement users + cabinets
  useEffect(() => {
    loadUsers();
    loadCabinets();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await fetchUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("Erreur chargement utilisateurs", err);
    }
  };

  const loadCabinets = async () => {
    try {
      const res = await getCabinets();
      setCabinets(res.data);
    } catch (err) {
      console.error("Erreur chargement cabinets", err);
    }
  };

  // SUPPRESSION
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;

    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur suppression");
    }
  };

  // DETACHEMENT
  const handleDetach = async (id) => {
    if (!window.confirm("Détacher cet utilisateur du cabinet ?")) return;

    try {
      await detachUserCabinet(id);
      loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur détachement");
    }
  };

  // OUVERTURE FORM AJOUT
  const openAdd = () => {
    setIsEdit(false);
    setEditingId(null);
    setRole("");
    setSignaturePreview(null);

    setFormData({
      nom: "",
      prenom: "",
      login: "",
      pwd: "",
      numTel: "",
      cabinetId: "",
      signatureUrl: "",
    });

    setOpenForm(true);
  };

  // OUVERTURE FORM EDITION
  const openEdit = (user) => {
    setIsEdit(true);
    setEditingId(user.id);

    setFormData({
      nom: user.nom,
      prenom: user.prenom,
      login: user.login,
      pwd: "",
      numTel: user.numTel,
      cabinetId: user.cabinetId ?? "",
      signatureUrl: user.signatureUrl ?? "",
    });

    setSignaturePreview(
      user.role === "MEDECIN" ? user.signatureUrl ?? null : null
    );

    setRole(user.role.toString());

    setOpenForm(true);
  };

  const closeForm = () => setOpenForm(false);

  // ENREGISTREMENT
  const handleSave = async () => {
    if (!formData.nom.trim() || !formData.prenom.trim()) {
      alert("Nom et prénom obligatoires.");
      return;
    }

    // UPDATE
    if (isEdit) {
      try {
        await updateUser(editingId, {
          nom: formData.nom,
          prenom: formData.prenom,
          numTel: formData.numTel,
          cabinetId: formData.cabinetId,
          signatureUrl: formData.signatureUrl || undefined,
        });

        closeForm();
        loadUsers();
      } catch (err) {
        alert(err.response?.data?.message || "Erreur mise à jour");
      }
      return;
    }

    // CREATE
    if (!formData.login.trim() || !formData.pwd.trim()) {
      alert("Login et mot de passe obligatoires.");
      return;
    }

    if (!role) {
      alert("Choisissez un rôle.");
      return;
    }

    if (!formData.cabinetId) {
      alert("Choisissez un cabinet.");
      return;
    }

    if (role === "MEDECIN" && !formData.signatureUrl) {
      alert("La signature du médecin est obligatoire.");
      return;
    }

    try {
      if (role === "MEDECIN") {
        await createMedecin({
          ...formData,
        });
      } else {
        await createSecretaire({
          ...formData,
        });
      }

      closeForm();
      loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Erreur création utilisateur");
    }
  };

  // Recherche
  const filtered = users.filter((u) =>
    (u.nom + " " + u.prenom).toLowerCase().includes(search.toLowerCase())
  );

  const roleColors = {
    MEDECIN: "#DBEAFE",
    SECRETAIRE: "#FDE2E4",
    ADMIN: "#E5E7EB",
  };

  return (
    <Box
      sx={{
        padding: "20px 40px",
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1100px",
          margin: "0 auto",
          background: "rgba(255,255,255,0.92)",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
        }}
      >
        {/* HEADER */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton href="/admin/dashboard">
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#093062" }}>
              Utilisateurs
            </Typography>
          </Box>

          <Button
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{ background: "#EF4444", color: "white" }}
          >
            Ajouter un utilisateur
          </Button>
        </Box>

        {/* SEARCH */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <TextField
            placeholder="Rechercher par nom"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            fullWidth
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#9CA3AF" }} />
                </InputAdornment>
              ),
            }}
          />
        </Paper>

        {/* TABLE */}
        <Paper sx={{ borderRadius: 3 }}>
          <Box
            sx={{
              display: "flex",
              padding: 2,
              background: "#EEF2FF",
              fontWeight: 700,
            }}
          >
            <Box sx={{ width: "18%" }}>Nom</Box>
            <Box sx={{ width: "18%" }}>Prénom</Box>
            <Box sx={{ width: "18%" }}>Login</Box>
            <Box sx={{ width: "16%" }}>Rôle</Box>
            <Box sx={{ width: "20%" }}>Cabinet</Box>
            <Box sx={{ width: "14%", textAlign: "center" }}>Actions</Box>
          </Box>

          {filtered.map((u) => (
            <Box
              key={u.id}
              sx={{
                display: "flex",
                padding: 2,
                borderBottom: "1px solid #eee",
                alignItems: "center",
              }}
            >
              <Box sx={{ width: "18%" }}>{u.nom}</Box>
              <Box sx={{ width: "18%" }}>{u.prenom}</Box>
              <Box sx={{ width: "18%" }}>{u.login}</Box>

              <Box sx={{ width: "16%" }}>
                <Chip
                  label={u.role}
                  sx={{ background: roleColors[u.role] || "#E5E7EB" }}
                />
              </Box>

              <Box sx={{ width: "20%" }}>{u.cabinetNom || "—"}</Box>

              <Box
                sx={{
                  width: "14%",
                  display: "flex",
                  justifyContent: "center",
                  gap: 1,
                }}
              >
                <IconButton
                  onClick={() => openEdit(u)}
                  sx={{ color: "#10B981" }}
                >
                  <EditIcon />
                </IconButton>

                <IconButton
                  onClick={() => handleDetach(u.id)}
                  sx={{ color: "#3B82F6" }}
                >
                  <LinkOffIcon />
                </IconButton>

                <IconButton
                  onClick={() => handleDelete(u.id)}
                  sx={{ color: "#F59E0B" }}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Paper>

        {/* FORM MODAL */}
        <Modal open={openForm} onClose={closeForm}>
          <Box
            sx={{
              background: "white",
              width: 520,
              maxHeight: "85vh",
              overflowY: "auto",
              p: 4,
              borderRadius: 3,
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              {isEdit ? "Modifier l'utilisateur" : "Ajouter un utilisateur"}
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Nom *"
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Prénom *"
                  value={formData.prenom}
                  onChange={(e) =>
                    setFormData({ ...formData, prenom: e.target.value })
                  }
                />
              </Grid>

              {!isEdit && (
                <>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Login *"
                      value={formData.login}
                      onChange={(e) =>
                        setFormData({ ...formData, login: e.target.value })
                      }
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      type="password"
                      label="Mot de passe *"
                      value={formData.pwd}
                      onChange={(e) =>
                        setFormData({ ...formData, pwd: e.target.value })
                      }
                    />
                  </Grid>
                </>
              )}

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Téléphone"
                  value={formData.numTel}
                  onChange={(e) =>
                    setFormData({ ...formData, numTel: e.target.value })
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth disabled={isEdit}>
                  <InputLabel>Rôle</InputLabel>
                  <Select
                    value={role}
                    label="Rôle"
                    onChange={(e) => {
                      const value = e.target.value;
                      setRole(value);
                      if (value !== "MEDECIN") {
                        setSignaturePreview(null);
                        setFormData((prev) => ({
                          ...prev,
                          signatureUrl: "",
                        }));
                      }
                    }}
                  >
                    <MenuItem value="MEDECIN">Médecin</MenuItem>
                    <MenuItem value="SECRETAIRE">Secrétaire</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {!isEdit && (
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Cabinet</InputLabel>
                    <Select
                      value={formData.cabinetId}
                      label="Cabinet"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          cabinetId: e.target.value,
                        })
                      }
                    >
                      {cabinets.map((c) => (
                        <MenuItem key={c.id} value={c.id}>
                          {c.nom} — {c.specialite}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              )}

              {/* SIGNATURE MEDECIN */}
              {role === "MEDECIN" && (
                <Grid item xs={12}>
                  <Typography sx={{ fontWeight: 600, mb: 1 }}>
                    Signature :
                  </Typography>

                  <Button variant="contained" component="label">
                    Importer une signature
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleSignatureUpload}
                    />
                  </Button>

                  {signaturePreview && (
                    <Box sx={{ mt: 2, textAlign: "center" }}>
                      <img
                        src={signaturePreview}
                        alt="signature"
                        style={{
                          maxWidth: 200,
                          maxHeight: 100,
                          border: "1px solid #ccc",
                        }}
                      />
                    </Box>
                  )}
                </Grid>
              )}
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
