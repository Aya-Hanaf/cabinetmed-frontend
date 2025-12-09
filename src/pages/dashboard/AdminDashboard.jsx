// src/pages/dashboard/AdminDashboard.jsx

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Divider
} from "@mui/material";

import ApartmentIcon from "@mui/icons-material/Apartment";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import PlaceIcon from "@mui/icons-material/Place";

// ---------------- SAMPLE DATA ----------------
const createCabinet = (
  nom,
  specialite,
  adresse,
  tel,
  email,
  medecins,
  patients,
  actif
) => {
  return { nom, specialite, adresse, tel, email, medecins, patients, actif };
};

const cabinets = [
  createCabinet(
    "Cabinet Dr. Ahmed Mansour",
    "Généraliste",
    "123 Bd Mohammed V, Casablanca",
    "0522-123456",
    "contact@mansour.ma",
    2,
    456,
    true
  ),
  createCabinet(
    "Cabinet Dr. Fatima El Amri",
    "Ophtalmologue",
    "45 Avenue Hassan II, Rabat",
    "0537-789012",
    "contact@elamri.ma",
    1,
    234,
    true
  ),
  createCabinet(
    "Cabinet Dr. Hassan Khalil",
    "Cardiologue",
    "78 Rue de la Liberté, Marrakech",
    "0524-345678",
    "contact@khalil.ma",
    1,
    189,
    false
  ),
];

export default function AdminDashboard() {
  const stats = {
    totalCabinets: 8,
    totalMedecins: 24,
    totalSecretaires: 15,
    totalMedicaments: 320,
  };

  return (
    <Box sx={{ p: 4 }}>

      {/* --------------- TOP CARDS EXACT LIKE SCREENSHOT --------------- */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        
        {/* CABINETS */}
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: "12px" }}>
            <CardContent>
              <Typography variant="h6">Cabinets</Typography>
              <Typography variant="h4" sx={{ color: "#1E40AF", fontWeight: 700 }}>
                {stats.totalCabinets}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* MÉDECINS */}
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: "12px" }}>
            <CardContent>
              <Typography variant="h6">Médecins</Typography>
              <Typography variant="h4" sx={{ color: "#16A34A", fontWeight: 700 }}>
                {stats.totalMedecins}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* SECRÉTAIRES */}
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: "12px" }}>
            <CardContent>
              <Typography variant="h6">Secrétaires</Typography>
              <Typography variant="h4" sx={{ color: "#F97316", fontWeight: 700 }}>
                {stats.totalSecretaires}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* MÉDICAMENTS */}
        <Grid item xs={12} md={3}>
          <Card sx={{ borderRadius: "12px" }}>
            <CardContent>
              <Typography variant="h6">Médicaments</Typography>
              <Typography variant="h4" sx={{ color: "#9333EA", fontWeight: 700 }}>
                {stats.totalMedicaments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>


      {/* --------------- CABINETS CARDS (BEAUTIFUL DESIGN) --------------- */}
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700, color: "#093062" }}>
        Cabinets enregistrés
      </Typography>

      <Grid container spacing={3}>
        {cabinets.map((cab, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card
              sx={{
                p: 2,
                borderRadius: "16px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
                transition: "0.25s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.18)"
                }
              }}
            >
              <CardContent>

                {/* ---- ICON + STATUT ---- */}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box
                    sx={{
                      background: "#E3EFFF",
                      width: 50,
                      height: 50,
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <ApartmentIcon sx={{ color: "#3B82F6", fontSize: 28 }} />
                  </Box>

                  <Chip
                    label={cab.actif ? "Actif" : "Inactif"}
                    sx={{
                      background: cab.actif ? "#DCFCE7" : "#FEE2E2",
                      color: cab.actif ? "#15803D" : "#B91C1C",
                      fontWeight: 600
                    }}
                  />
                </Box>

                {/* ---- TITRE ---- */}
                <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>
                  {cab.nom}
                </Typography>

                <Typography sx={{ color: "#3B82F6", fontWeight: 600, mb: 2 }}>
                  {cab.specialite}
                </Typography>

                {/* ---- INFOS ---- */}
                <Box sx={{ mb: 2, color: "#475569" }}>
                  <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                    <PlaceIcon sx={{ fontSize: 20 }} />
                    <Typography>{cab.adresse}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                    <PhoneIcon sx={{ fontSize: 20 }} />
                    <Typography>{cab.tel}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <EmailIcon sx={{ fontSize: 20 }} />
                    <Typography>{cab.email}</Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* ---- STATISTICS ---- */}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box sx={{ textAlign: "center" }}>
                    <Typography sx={{ fontSize: 26, fontWeight: 700 }}>
                      {cab.medecins}
                    </Typography>
                    <Typography sx={{ fontSize: 13, color: "#6B7280" }}>
                      MÉDECINS
                    </Typography>
                  </Box>

                  <Box sx={{ textAlign: "center" }}>
                    <Typography sx={{ fontSize: 26, fontWeight: 700, color: "#2563EB" }}>
                      {cab.patients}
                    </Typography>
                    <Typography sx={{ fontSize: 13, color: "#6B7280" }}>
                      PATIENTS
                    </Typography>
                  </Box>
                </Box>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    </Box>
  );
}
