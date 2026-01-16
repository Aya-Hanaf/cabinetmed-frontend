import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Paper,
  Avatar,
  IconButton,
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import PeopleIcon from "@mui/icons-material/People";
import EventNoteIcon from "@mui/icons-material/EventNote";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import FolderIcon from "@mui/icons-material/Folder";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import RefreshIcon from "@mui/icons-material/Refresh";

import bgImage from "../../assets/image1.png";

const API_PATIENTS = "http://localhost:8080/api/patients";
const API_CONSULTATIONS = "http://localhost:8080/api/consultations";
const API_DOSSIERS = "http://localhost:8080/api/dossiers";

export default function Dashboard() {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalConsultations: 0,
    consultationsMois: 0,
    totalDossiers: 0,
  });

  const [consultationsParType, setConsultationsParType] = useState([]);
  const [consultationsParJour, setConsultationsParJour] = useState([]);
  const [evolutionMensuelle, setEvolutionMensuelle] = useState([]);

  // ===================== LOAD DATA =====================
  const loadDashboardData = async () => {
    setLoading(true);
    try {
      // Charger tous les patients du cabinet
      const patientsRes = await axios.get(`${API_PATIENTS}/cabinet/${user.cabinetId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const patients = patientsRes.data;

      // Charger toutes les consultations du cabinet
      const consultationsRes = await axios.get(`${API_CONSULTATIONS}/cabinet/${user.cabinetId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const consultations = consultationsRes.data;

      // Calculer les stats
      const today = new Date();
      const currentMonth = today.getMonth();
      const currentYear = today.getFullYear();

      const consultationsMois = consultations.filter((c) => {
        const date = new Date(c.dateConsultation);
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
      }).length;

      // Compter les dossiers médicaux
      let totalDossiers = 0;
      for (const patient of patients) {
        try {
          await axios.get(API_DOSSIERS, {
            params: { patientId: patient.id, cabinetId: user.cabinetId },
            headers: { Authorization: `Bearer ${token}` },
          });
          totalDossiers++;
        } catch (err) {
          // Pas de dossier pour ce patient
        }
      }

      setStats({
        totalPatients: patients.length,
        totalConsultations: consultations.length,
        consultationsMois: consultationsMois,
        totalDossiers: totalDossiers,
      });

      // Consultations par type
      const typeCounts = consultations.reduce((acc, c) => {
        const type = c.type || "NORMALE";
        acc[type] = (acc[type] || 0) + 1;
        return acc;
      }, {});

      const typeColors = {
        NORMALE: "#3B82F6",
        CONTROLE: "#10B981",
        URGENCE: "#EF4444",
      };

      setConsultationsParType(
        Object.entries(typeCounts).map(([name, value]) => ({
          name,
          value,
          color: typeColors[name] || "#9CA3AF",
        }))
      );

      // Consultations par jour (7 derniers jours)
      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dayName = date.toLocaleDateString("fr-FR", { weekday: "short" });
        const dayConsultations = consultations.filter((c) => {
          const cDate = new Date(c.dateConsultation);
          return cDate.toDateString() === date.toDateString();
        }).length;

        last7Days.push({
          name: dayName,
          value: dayConsultations,
        });
      }
      setConsultationsParJour(last7Days);

      // Évolution mensuelle (6 derniers mois)
      const last6Months = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthName = date.toLocaleDateString("fr-FR", { month: "short" });
        const monthConsultations = consultations.filter((c) => {
          const cDate = new Date(c.dateConsultation);
          return (
            cDate.getMonth() === date.getMonth() &&
            cDate.getFullYear() === date.getFullYear()
          );
        }).length;

        last6Months.push({
          mois: monthName,
          consultations: monthConsultations,
        });
      }
      setEvolutionMensuelle(last6Months);

    } catch (err) {
      console.error("Erreur chargement dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, []);

  if (!user) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Utilisateur non connecté</Typography>
      </Box>
    );
  }

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress size={60} sx={{ color: "#ec1c24" }} />
      </Box>
    );
  }

  // ===================== RENDER =====================
  return (
    <Box
      sx={{
        ml: "250px",
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        padding: 0,
        margin: 0,
      }}
    >
      <Box sx={{ width: "100%", minheight: "100%", px: 3, py: 3, boxSizing: "border-box",}}>
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >

          <IconButton
            onClick={loadDashboardData}
            sx={{
              background: "white",
              boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
              "&:hover": { background: "#f5f5f5" },
            }}
          >
            <RefreshIcon />
          </IconButton>
        </Box>

        {/* 4 CARDS STATISTIQUES */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: 140,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body1" fontWeight={600}>
                    Patients
                  </Typography>
                  <Avatar sx={{ bgcolor: "rgba(255,255,255,0.3)" }}>
                    <PeopleIcon />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={800}>
                  {stats.totalPatients}
                </Typography>
                <Typography variant="caption">Total enregistrés</Typography>
              </CardContent>
              <Box
                sx={{
                  position: "absolute",
                  bottom: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                }}
              />
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: 140,
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(245, 87, 108, 0.3)",
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body1" fontWeight={600}>
                    Consultations
                  </Typography>
                  <Avatar sx={{ bgcolor: "rgba(255,255,255,0.3)" }}>
                    <EventNoteIcon />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={800}>
                  {stats.totalConsultations}
                </Typography>
                <Typography variant="caption">Total réalisées</Typography>
              </CardContent>
              <Box
                sx={{
                  position: "absolute",
                  bottom: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                }}
              />
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: 140,
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(79, 172, 254, 0.3)",
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body1" fontWeight={600}>
                    Ce mois
                  </Typography>
                  <Avatar sx={{ bgcolor: "rgba(255,255,255,0.3)" }}>
                    <CalendarTodayIcon />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={800}>
                  {stats.consultationsMois}
                </Typography>
                <Typography variant="caption">Consultations</Typography>
              </CardContent>
              <Box
                sx={{
                  position: "absolute",
                  bottom: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                }}
              />
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: 140,
                background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(250, 112, 154, 0.3)",
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography variant="body1" fontWeight={600}>
                    Dossiers
                  </Typography>
                  <Avatar sx={{ bgcolor: "rgba(255,255,255,0.3)" }}>
                    <FolderIcon />
                  </Avatar>
                </Box>
                <Typography variant="h3" fontWeight={800}>
                  {stats.totalDossiers}
                </Typography>
                <Typography variant="caption">Dossiers médicaux</Typography>
              </CardContent>
              <Box
                sx={{
                  position: "absolute",
                  bottom: -20,
                  right: -20,
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                }}
              />
            </Card>
          </Grid>
        </Grid>

        {/* GRAPHIQUES */}
        <Grid container spacing={3}>
          {/* CONSULTATIONS 7 DERNIERS JOURS */}
          <Grid item xs={12} md={8}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                background: "rgba(255,255,255,0.95)",
              }}
            >
              <Typography variant="h6" fontWeight={700} mb={3} color="#0a1d44">
                📈 Consultations - 7 derniers jours
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={consultationsParJour}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar dataKey="value" fill="#ec1c24" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* CONSULTATIONS PAR TYPE */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                background: "rgba(255,255,255,0.95)",
              }}
            >
              <Typography variant="h6" fontWeight={700} mb={3} color="#0a1d44">
                🎯 Types de consultations
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={consultationsParType}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {consultationsParType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* ÉVOLUTION MENSUELLE */}
          <Grid item xs={12}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                background: "rgba(255,255,255,0.95)",
              }}
            >
              <Typography variant="h6" fontWeight={700} mb={3} color="#0a1d44">
                📊 Évolution - 6 derniers mois
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={evolutionMensuelle}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="mois" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "none",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="consultations"
                    stroke="#ec1c24"
                    strokeWidth={3}
                    dot={{ fill: "#ec1c24", r: 5 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}