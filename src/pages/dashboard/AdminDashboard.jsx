// src/pages/dashboard/AdminDashboard.jsx
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

export default function AdminDashboard() {
  // ---- STATISTIQUES ADMIN ----
  const stats = {
    totalCabinets: 8,
    totalMedecins: 24,
    totalSecretaires: 15,
    totalMedicaments: 320,
  };

  // ---- REPARTITION MEDECINS PAR CABINET ----
  const medecinsParCabinet = [
    { name: "Cabinet A", value: 8 },
    { name: "Cabinet B", value: 4 },
    { name: "Cabinet C", value: 6 },
    { name: "Cabinet D", value: 6 },
  ];

  // ---- STOCK MÉDICAMENTS PAR TYPE ----
  const medicamentsData = [
    { name: "Antibiotiques", value: 120, color: "#3751FF" },
    { name: "Antalgiques", value: 80, color: "#FFA500" },
    { name: "Cardio", value: 50, color: "#FF4D4D" },
    { name: "Dermato", value: 70, color: "#26a69a" },
  ];

  return (
    // 👉 IMPORTANT : width: "100%" et PAS de maxWidth / margin: "0 auto"
    <Box
      sx={{
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* ---- TOP CARDS ---- */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Cabinets</Typography>
              <Typography variant="h4" color="primary">
                {stats.totalCabinets}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Médecins</Typography>
              <Typography variant="h4" color="success.main">
                {stats.totalMedecins}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Secrétaires</Typography>
              <Typography variant="h4" color="warning.main">
                {stats.totalSecretaires}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">Médicaments</Typography>
              <Typography variant="h4" color="secondary">
                {stats.totalMedicaments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ---- GRAPHIQUES ---- */}
      <Grid container spacing={3} mt={3}>
        {/* Médecins par cabinet */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Répartition des médecins par cabinet
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={medecinsParCabinet}>
                  <XAxis dataKey="name" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3751FF" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Médicaments par catégorie */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Stock des médicaments</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={medicamentsData}
                    dataKey="value"
                    innerRadius={45}
                    outerRadius={80}
                    label
                  >
                    {medicamentsData.map((item, index) => (
                      <Cell key={index} fill={item.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
