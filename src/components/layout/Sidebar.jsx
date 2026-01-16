import { useEffect, useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import EventIcon from "@mui/icons-material/Event";
import FolderIcon from "@mui/icons-material/Folder";
import MedicationIcon from "@mui/icons-material/Medication";
import ReceiptIcon from "@mui/icons-material/Receipt";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  // 🔐 Récupération SAFE du user
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const [cabinetNom, setCabinetNom] = useState("Cabinet Médical");
  const [cabinetLogo, setCabinetLogo] = useState(null);

  // ✅ Synchronisation avec localStorage
  useEffect(() => {
    if (user) {
      setCabinetNom(user.cabinetNom || "Cabinet Médical");
      setCabinetLogo(user.cabinetLogo || null);
    }
  }, [user]);

  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { label: "Patients", icon: <PeopleIcon />, path: "/patients" },
    { label: "Rendez-vous", icon: <EventIcon />, path: "/rdv" },
    { label: "Consultations", icon: <MedicationIcon />, path: "/consultations" },
    { label: "Dossiers Médicaux", icon: <FolderIcon />, path: "/dossiers" },
    { label: "Factures", icon: <ReceiptIcon />, path: "/factures" },
  ];

  // ✅ LOGOUT CORRIGÉ
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // 🔥 Redirection correcte vers la page Login
    navigate("/", { replace: true });
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 250,
        "& .MuiDrawer-paper": {
          width: 250,
          backgroundColor: "#083cad",
          color: "white",
          border: "none",
        },
      }}
    >
      {/* ===== CABINET HEADER ===== */}
      <Box
        sx={{
          textAlign: "center",
          p: 3,
          borderBottom: "2px solid rgba(255,255,255,0.15)",
        }}
      >
        {cabinetLogo ? (
          <Avatar
            src={cabinetLogo}
            alt={cabinetNom}
            sx={{
              width: 70,
              height: 70,
              margin: "0 auto 12px",
              border: "3px solid rgba(255,255,255,0.2)",
            }}
          />
        ) : (
          <Avatar
            sx={{
              width: 70,
              height: 70,
              margin: "0 auto 12px",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
            }}
          >
            <LocalHospitalIcon sx={{ fontSize: 36 }} />
          </Avatar>
        )}

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          {cabinetNom}
        </Typography>
      </Box>

      {/* ===== MENU ===== */}
      <List sx={{ px: 1.5, pt: 2, flex: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            component={Link}
            to={item.path}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.15)",
              },
            }}
          >
            <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      {/* ===== LOGOUT ===== */}
      <Box sx={{ p: 1.5 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            backgroundColor: "rgba(255,82,82,0.15)",
          }}
        >
          <ListItemIcon sx={{ color: "#ff5252" }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Se déconnecter" />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}
