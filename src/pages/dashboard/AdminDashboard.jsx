import { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

import ApartmentIcon from "@mui/icons-material/Apartment";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceIcon from "@mui/icons-material/Place";

import { getCabinets } from "../../services/cabinetService";
import { fetchUsers } from "../../services/userService";
import { getMedicaments } from "../../services/medicamentService";

import bgImage from "../../assets/image1.png";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCabinets: 0,
    totalMedecins: 0,
    totalSecretaires: 0,
    totalMedicaments: 0,
  });

  const [cabinets, setCabinets] = useState([]);

  // ---------------- LOAD DATA ----------------
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // GET CABINETS
      const resCab = await getCabinets();
      const cabinetsList = resCab.data;

      // GET USERS
      const resUsers = await fetchUsers();
      const users = resUsers.data;

      const medecins = users.filter(u => u.role === "MEDECIN").length;
      const secretaires = users.filter(u => u.role === "SECRETAIRE").length;

      // GET MEDICAMENTS
      const resMed = await getMedicaments();
      const medicaments = resMed.data.length;

      setCabinets(cabinetsList);
      setStats({
        totalCabinets: cabinetsList.length,
        totalMedecins: medecins,
        totalSecretaires: secretaires,
        totalMedicaments: medicaments,
      });

    } catch (err) {
      console.error("Erreur dashboard :", err);
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >

      {/* --------------- TOP STATS CARDS --------------- */}
      <Grid container spacing={3} sx={{ mb: 4 }}>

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

      {/* --------------- CABINETS CARDS --------------- */}
      
      <Box
  sx={{
    background: "rgba(255,255,255,0.85)",
    padding: "12px 20px",
    borderRadius: "12px",
    display: "inline-block",
    boxShadow: "0 4px 12px rgba(0,0,0,0.10)",
    mb: 3
  }}
>
  <Typography
    variant="h5"
    sx={{ fontWeight: 800, color: "#093062", letterSpacing: "1px" }}
  >
    Cabinets enregistrés
  </Typography>
</Box>
      

      <Grid container spacing={3}>
        {cabinets.map((cab) => (
          <Grid item xs={12} md={4} key={cab.id}>
            <Card
              sx={{
                p: 2,
                borderRadius: "16px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.10)",
                transition: "0.25s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
                },
              }}
            >
              <CardContent>

                {/* ICON + STATUS */}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box
                    sx={{
                      background: "#E3EFFF",
                      width: 50,
                      height: 50,
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ApartmentIcon sx={{ color: "#3B82F6", fontSize: 28 }} />
                  </Box>

                  <Chip
                    label={cab.activation ? "Actif" : "Inactif"}
                    sx={{
                      background: cab.activation ? "#DCFCE7" : "#FEE2E2",
                      color: cab.activation ? "#15803D" : "#B91C1C",
                      fontWeight: 600,
                    }}
                  />
                </Box>

                {/* NOM */}
                <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>
                  Cabinet {cab.nom}
                </Typography>

                <Typography sx={{ color: "#3B82F6", fontWeight: 600, mb: 2 }}>
                  {cab.specialite}
                </Typography>

                {/* INFOS */}
                <Box sx={{ mb: 2, color: "#475569" }}>
                  <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                    <PlaceIcon sx={{ fontSize: 20 }} />
                    <Typography>{cab.adresse || "—"}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                    <PhoneIcon sx={{ fontSize: 20 }} />
                    <Typography>{cab.tel || "—"}</Typography>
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
