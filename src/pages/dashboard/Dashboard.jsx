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

export default function Dashboard() {
  
  const stats = {
    totalPatients: 1250,
    consultationsMois: 320,
    rdvAujourdHui: 18,
    facturesEnAttente: 12
  };

  const rdvData = [
    { name: "Lun", value: 10 },
    { name: "Mar", value: 14 },
    { name: "Mer", value: 9 },
    { name: "Jeu", value: 17 },
    { name: "Ven", value: 12 },
    { name: "Sam", value: 6 },
  ];

  const consultationsData = [
    { name: "Générale", value: 45, color: "#3751FF" },
    { name: "Pédiatrie", value: 20, color: "#FFA500" },
    { name: "Cardiologie", value: 15, color: "#FF4D4D" },
    { name: "Dermatologie", value: 20, color: "#26a69a" },
  ];

  return (
    <Box>

      {/* 4 CARDS HAUTEUR IDENTIQUE */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card sx={{ height: 120 }}>
            <CardContent>
              <Typography variant="h6">Patients</Typography>
              <Typography variant="h4" color="primary">{stats.totalPatients}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card sx={{ height: 120 }}>
            <CardContent>
              <Typography variant="h6">Consultations</Typography>
              <Typography variant="h4" color="success.main">{stats.consultationsMois}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card sx={{ height: 120 }}>
            <CardContent>
              <Typography variant="h6">RDV aujourd’hui</Typography>
              <Typography variant="h4" color="warning.main">{stats.rdvAujourdHui}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card sx={{ height: 120 }}>
            <CardContent>
              <Typography variant="h6">Factures</Typography>
              <Typography variant="h4" color="secondary">{stats.facturesEnAttente}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* GRAPHIQUES */}
      <Grid container spacing={3} mt={3}>

        {/* BAR CHART */}
        <Grid item xs={12} md={8}>
          <Card sx={{ height: 350 }}>
            <CardContent sx={{ height: "100%" }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Rendez-vous par jour
              </Typography>

              <ResponsiveContainer width="100%" height="80%">
                <BarChart data={rdvData}>
                  <XAxis dataKey="name" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3751FF" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* PIE CHART */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: 350 }}>
            <CardContent sx={{ height: "100%" }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Types de consultations
              </Typography>

              <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                  <Pie
                    data={consultationsData}
                    dataKey="value"
                    innerRadius={45}
                    outerRadius={80}
                    label
                  >
                    {consultationsData.map((item, index) => (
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
